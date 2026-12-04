// Demo mode: the no-key fallback for the assistant.
// When the visitor has no LLM key, the chat still works: this module answers
// from Builder Hustle's real content with a local keyword search, and drives
// the page through the same App.page functions the agent tools wrap.
//
// This is NOT the network's demo_mode flag (the build forbids that): it is a
// transparent local fallback in the site's own code, clearly labelled in the
// chat, and it never pretends an LLM answered. It cannot do anything the
// agent tools cannot do, and it never invents facts.

import { App } from "./script.js";
import { WEBSITES } from "./content.js";

const LEAD_WORDS = /\b(leads?|contact|get in touch|reach out|email me|call me|talk to (sahin|you|someone))\b/i;
const SUBSCRIBE_WORDS = /\b(subscri|sign ?me up|join the newsletter)/i;

/**
 * Answer one message locally.
 *
 * :param query: The visitor's message.
 * :return: {text, toolsUsed, scrollTo} — the answer, the site actions it used,
 *   and an optional page anchor to scroll to.
 */
export function answerDemo(query) {
  const text = String(query || "").trim();
  const lower = text.toLowerCase();

  // A lead: point at the form. The form itself saves the lead.
  if (LEAD_WORDS.test(lower) && !SUBSCRIBE_WORDS.test(lower)) {
    return {
      text: "I can take your details as a lead: your name, email, and what you are interested in (a website, AI tools, side hustles, or the newsletter). Use the lead form on this page, or tell me the three things here and I will point you to it.\n\nLeads are saved in your browser only. This is a static demo site with no server, so nothing is sent anywhere.",
      toolsUsed: [],
      scrollTo: "#lead",
    };
  }

  // Subscribing: this site cannot do it. Say so and give the real way.
  if (SUBSCRIBE_WORDS.test(lower)) {
    return {
      text: "I cannot subscribe you from here: the newsletter lives on Substack, and this site has no subscribe button. Search \"Builder Hustle\" on Substack to read and subscribe. It has more than 9,000 subscribers.",
      toolsUsed: [],
      scrollTo: null,
    };
  }

  // A website by name, domain or topic: show it on the page and answer from it.
  const site = findWebsite(lower);
  if (site) {
    const info = App.page.getWebsiteInfo(site.id);
    App.page.selectWebsite(site.id);
    return {
      text: `${info.name} (${info.domain}) — ${info.description}\n\nVisit it at https://${info.domain} for the latest.`,
      toolsUsed: ["website_get_website_info", "website_select_website"],
      scrollTo: "#websites",
    };
  }

  // Everything else: search the knowledge base.
  const found = App.page.search(text);
  if (found.results.length > 0) {
    const lines = found.results.map((r) => `${r.title} (${r.topic})\n${r.text}`);
    return {
      text: lines.join("\n\n"),
      toolsUsed: ["website_search_content"],
      scrollTo: null,
    };
  }

  return {
    text: "Builder Hustle's content does not cover that. It covers building websites, AI tools, and side hustles: how to start a website with no money, which AI tool to build with, the eight websites, and which side hustle to pick. Try one of those.",
    toolsUsed: ["website_search_content"],
    scrollTo: null,
  };
}

/** Find a website the message names, by name, domain or topic words. */
function findWebsite(lower) {
  let best = null;
  let bestScore = 0;
  for (const site of WEBSITES) {
    let score = 0;
    if (lower.includes(site.name.toLowerCase())) score += 5;
    if (lower.includes(site.domain.toLowerCase())) score += 5;
    const topicWords = site.topic.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 3);
    for (const word of topicWords) {
      if (lower.includes(word)) score += 1;
    }
    if (lower.includes("vr") && site.id === "vrhow") score += 4;
    if ((lower.includes("car") || lower.includes("cars")) && site.id === "newcaroffer") score += 4;
    if ((lower.includes("gift") || lower.includes("date night")) && site.id === "lovhq") score += 4;
    if ((lower.includes("myth") || lower.includes("mythology")) && site.id === "ultramythos") score += 4;
    if ((lower.includes("robot") || lower.includes("robotics")) && site.id === "skyrocketrobotics") score += 4;
    if ((lower.includes("space") || lower.includes("aviation")) && site.id === "teranautics") score += 4;
    if ((lower.includes("travel") || lower.includes("holiday") || lower.includes("trip")) && site.id === "holidayexplore") score += 4;
    if (score > bestScore) {
      bestScore = score;
      best = site;
    }
  }
  return bestScore >= 4 ? best : null;
}
