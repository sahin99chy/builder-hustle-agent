// Builder Hustle content: the site's real knowledge, as plain data.
// This module has no DOM dependency, so the page, the agent actions and the
// bridge (which other agent sites load) can all use it.
// Every fact below comes from Builder Hustle's own published content. Nothing
// here is invented: no prices, no earnings numbers, no promises.

/**
 * One searchable piece of Builder Hustle content.
 * keywords: the words visitors use to ask about it.
 */
export const CONTENT = [
  {
    id: "about",
    title: "What is Builder Hustle?",
    topic: "About",
    text: "Builder Hustle is a newsletter about building things on the internet: websites, AI tools, and side hustles. It is published on Substack and has more than 9,000 subscribers. The site is builderhustle.com.",
    keywords: ["newsletter", "substack", "builder hustle", "subscribe", "follow", "about", "what is"],
  },
  {
    id: "approach",
    title: "How Builder Hustle works",
    topic: "About",
    text: "Start small. One page, one tool, one article. Ship it, then improve it. Build assets that keep earning, not just hours that get sold once. Use free tiers first. Only pay for something after it has already earned. Content first: a site earns when it answers a real question better than the next result.",
    keywords: ["approach", "how", "start small", "ship", "free tier", "content first", "earn"],
  },
  {
    id: "start-no-money",
    title: "How do I start a website with no money?",
    topic: "Websites",
    text: "Use a free tier host and a free domain to start, or a cheap domain and free hosting. Write useful pages that answer real questions. Add ads or affiliate links only after you have traffic. The Builder Hustle approach is: start small, ship one page, then improve it.",
    keywords: ["start", "no money", "free", "website", "hosting", "domain", "beginner", "how do i start"],
  },
  {
    id: "best-ai-tool",
    title: "What is the best AI tool to build with?",
    topic: "AI tools",
    text: "There is no single best tool. For coding, use an AI coding agent with a free tier. For voice, use Twilio ConversationRelay with a free AI model. For video, use Remotion or FFmpeg. The rule is: use free tiers first, and only pay after something has already earned.",
    keywords: ["best", "ai tool", "coding", "voice", "video", "twilio", "remotion", "ffmpeg", "which tool"],
  },
  {
    id: "hotline",
    title: "How does the Builder Hustle Hotline work?",
    topic: "AI tools",
    text: "You call the number and ask a question about building websites, AI tools, or side hustles. The agent answers from Builder Hustle's knowledge base. At the end of the call, it can email you a summary with links. The email goes to the address you give on the call.",
    keywords: ["hotline", "call", "phone", "voice", "agent", "summary", "email links"],
  },
  {
    id: "email-links",
    title: "Can I get the links from the call by email?",
    topic: "AI tools",
    text: "Yes. Give the agent your email address during the call and it will send a summary with the links mentioned. If you do not want the email, just say so.",
    keywords: ["email", "links", "summary", "call", "send"],
  },
  {
    id: "who-runs",
    title: "Who runs Builder Hustle?",
    topic: "About",
    text: "Sahin, a builder and creator. He runs the Builder Hustle newsletter and eight websites, and posts gaming clips as clipverseog.",
    keywords: ["who", "runs", "sahin", "creator", "owner", "clipverseog"],
  },
  {
    id: "contact",
    title: "How do I contact Builder Hustle?",
    topic: "About",
    text: "Through the newsletter on Substack, or the site builderhustle.com.",
    keywords: ["contact", "reach", "email", "talk to", "get in touch"],
  },
  {
    id: "hustle-rules",
    title: "Side hustle rules",
    topic: "Side hustles",
    text: "No upfront money. No entry fees, no paid API keys, no buying tools before earning. No selling services to businesses through cold outreach. The agent does the work; the human approves the exact email or post first.",
    keywords: ["rules", "side hustle", "no money", "no upfront", "cold outreach", "hustle"],
  },
  {
    id: "hustle-website",
    title: "Build a small content website",
    topic: "Side hustles",
    text: "Pick one topic people search for. Publish useful pages that answer real questions. Earn through display ads and affiliate links once traffic grows. This is slow but it compounds: a page written once can earn for years.",
    keywords: ["content website", "blog", "ads", "affiliate", "traffic", "side hustle", "earn", "make money"],
  },
  {
    id: "hustle-clips",
    title: "Clip and repurpose content",
    topic: "Side hustles",
    text: "Take long videos and cut them into short clips for TikTok, Reels, and Shorts. Platforms pay creators through clipping campaigns and revenue share. Only use content you have the right to clip, and add original commentary or editing so it counts as original.",
    keywords: ["clip", "clipping", "video", "tiktok", "reels", "shorts", "repurpose", "side hustle"],
  },
  {
    id: "hustle-agents",
    title: "Build AI agent tools",
    topic: "Side hustles",
    text: "Use free AI models and free tiers to build small tools: a hotline that answers questions, a dashboard, a small game. Enter hackathons and bounties that pay for working builds, like make.fun bounties paid in USDC.",
    keywords: ["ai agent", "agent tools", "hackathon", "bounty", "make.fun", "usdc", "build", "side hustle"],
  },
  {
    id: "hustle-newsletter",
    title: "Newsletters",
    topic: "Side hustles",
    text: "Write about one topic every week. Grow an audience, then earn through sponsorships. A newsletter with a few thousand engaged readers can charge for a sponsored mention.",
    keywords: ["newsletter", "writing", "audience", "sponsorship", "side hustle", "earn"],
  },
  {
    id: "hustle-not-work",
    title: "What does not work",
    topic: "Side hustles",
    text: "Generic 'make money online' ideas with no skill and no audience. Paying for courses, tools, or API keys before earning a single dollar. Copying someone else's content without adding anything original. Platforms limit the reach of unoriginal content.",
    keywords: ["not work", "avoid", "scam", "mistake", "copy", "course"],
  },
  {
    id: "hustle-pick",
    title: "How to pick a side hustle",
    topic: "Side hustles",
    text: "Pick the hustle that matches a skill you already have or a topic you already care about. Give it 30 days of real effort before judging it. Track one number that matters: traffic, subscribers, or dollars. Ignore the rest.",
    keywords: ["pick", "choose", "which hustle", "decide", "30 days", "side hustle"],
  },
];

/**
 * Builder Hustle's eight websites. The description is the site's own summary
 * of what each one covers. Links go out to the live sites.
 */
export const WEBSITES = [
  {
    id: "builderhustle",
    name: "Builder Hustle",
    domain: "builderhustle.com",
    topic: "Building websites, AI tools, and side hustles",
    description: "The newsletter home. Building websites, AI tools, and side hustles.",
  },
  {
    id: "holidayexplore",
    name: "Holiday Explore",
    domain: "holidayexplore.com",
    topic: "Travel guides and country hubs",
    description: "Travel guides and country hubs. Helps travellers plan holidays, with destination guides for dozens of countries.",
  },
  {
    id: "vrhow",
    name: "VRHow",
    domain: "vrhow.com",
    topic: "Virtual reality guides",
    description: "Virtual reality guides. Covers Meta Quest 3 and Quest 3S, PlayStation VR2, and Steam Frame: setup, best games, and buying advice. An honest note on the site: there is no VR mode for GTA 6, no PC version, and no VR mod, only the flat game on a virtual screen.",
  },
  {
    id: "newcaroffer",
    name: "New Car Offer",
    domain: "newcaroffer.com",
    topic: "Car offers and deals",
    description: "Car offers and deals, with pages for the UK and Canada. Helps buyers compare new car offers.",
  },
  {
    id: "lovhq",
    name: "LovHQ",
    domain: "lovhq.com",
    topic: "Gift ideas and relationship content",
    description: "Gift ideas and relationship content. Gift guides for occasions like date night.",
  },
  {
    id: "ultramythos",
    name: "UltraMythos",
    domain: "ultramythos.com",
    topic: "Mythology and stories",
    description: "Mythology and stories. Deep dives into myths and legends.",
  },
  {
    id: "skyrocketrobotics",
    name: "SkyrocketRobotics",
    domain: "skyrocketrobotics.com",
    topic: "Robotics content",
    description: "Robotics content. Guides and explainers about robots and automation.",
  },
  {
    id: "teranautics",
    name: "Teranautics",
    domain: "teranautics.com",
    topic: "Space and aviation content",
    description: "Space and aviation content. Guides and explainers about space, flight, and exploration.",
  },
];

/** The ids of the eight websites, in the order the page shows them. */
export function websiteIds() {
  return WEBSITES.map((site) => site.id);
}

/** One website by id, or null when the id is not one of the eight. */
export function getWebsite(id) {
  return WEBSITES.find((site) => site.id === id) || null;
}

/** Split a query into lowercase words, dropping short filler words. */
export function queryWords(query) {
  return String(query || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !["what", "whats", "how", "does", "the", "and", "for", "with", "about", "your", "you", "can", "tell", "give", "show", "are", "there"].includes(word));
}

/**
 * Score one content entry against the query words. A word in the title counts
 * most, a keyword next, and a word in the text counts a little.
 */
function scoreEntry(entry, words) {
  const title = entry.title.toLowerCase();
  const keywords = entry.keywords.join(" ").toLowerCase();
  const text = entry.text.toLowerCase();
  let score = 0;
  for (const word of words) {
    if (title.includes(word)) score += 3;
    if (keywords.includes(word)) score += 2;
    if (text.includes(word)) score += 1;
  }
  return score;
}

/**
 * Search the knowledge base. Returns the matching entries, best first, each
 * with a short snippet. An empty query returns no matches.
 */
export function searchContent(query, limit = 3) {
  const words = queryWords(query);
  if (words.length === 0) return [];
  return CONTENT
    .map((entry) => ({ entry, score: scoreEntry(entry, words) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry, score }) => ({
      id: entry.id,
      title: entry.title,
      topic: entry.topic,
      snippet: entry.text.length > 220 ? entry.text.slice(0, 217) + "..." : entry.text,
      text: entry.text,
      score,
    }));
}

/** Page facts the read action returns: what the page itself says. */
export const PAGE_FACTS = {
  newsletter: "Builder Hustle is published on Substack and has more than 9,000 subscribers. Search 'Builder Hustle' on Substack to read it.",
  contact: "Contact Builder Hustle through the newsletter on Substack, or the site builderhustle.com.",
  leadNote: "Leads left here are saved in this visitor's browser only. This is a static demo site with no server, so nothing is sent anywhere.",
  siteCount: "Builder Hustle runs eight websites.",
};
