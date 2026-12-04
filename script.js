// Builder Hustle's page: the eight websites, the content search, and the lead form.
// The page's own buttons and forms, and the assistant (site-actions.js and site.js),
// call the same methods on App.page, so both follow one set of rules.
//
// State that the assistant reads: the selected website, the latest search from the
// page's own form, the latest lead receipt, and a version counter that rises on
// every change the page shows.

import { CONTENT, WEBSITES, websiteIds, getWebsite, searchContent, PAGE_FACTS } from "./content.js";

/**
 * Runs the Builder Hustle page and keeps its state in page memory.
 *
 * One instance, App.page, exists per page. Its operations check their whole input
 * first, refuse by returning {ok: false, reason, field} and change nothing then.
 * Focus moves and form resets stay in the page's own handlers, so the assistant
 * never moves focus or erases what the visitor typed.
 */
export class App {
  /** The eight websites, in the order the page shows them. */
  static WEBSITES = WEBSITES;

  /** The interest choices the lead form offers. */
  static INTERESTS = ["Building a website", "AI tools", "Side hustles", "The newsletter"];

  /** Email shape the site accepts. Checked in the site's own function. */
  static EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /** The page object that the page, site-actions.js and site.js share. */
  static page = null;

  /** A fixed clock for tests, as a date-time string, or null for the real clock. */
  static fixedNow = null;

  constructor() {
    this.version = 0;
    this.selectedWebsite = null;
    this.latestSearch = null;
    this.latestLead = null;
    this.websiteList = document.querySelector("#website-list");
    this.websiteDetail = document.querySelector("#website-detail");
    this.searchForm = document.querySelector("#search-form");
    this.searchInput = document.querySelector("#search-input");
    this.searchResults = document.querySelector("#search-results");
    this.searchMessage = document.querySelector("#search-message");
    this.leadForm = document.querySelector("#lead-form");
    this.leadName = document.querySelector("#lead-name");
    this.leadEmail = document.querySelector("#lead-email");
    this.leadInterest = document.querySelector("#lead-interest");
    this.leadMessage = document.querySelector("#lead-message");
    this.leadReceipt = document.querySelector("#lead-receipt");
    this.leadCount = document.querySelector("#lead-count");
  }

  /** Build the website cards and bind the page's own forms. */
  start() {
    for (const site of WEBSITES) {
      const card = document.createElement("button");
      card.setAttribute("type", "button");
      card.setAttribute("class", "site-card");
      card.setAttribute("data-website", site.id);
      card.setAttribute("aria-pressed", "false");
      const name = document.createElement("span");
      name.setAttribute("class", "site-card-name");
      name.textContent = site.name;
      const domain = document.createElement("span");
      domain.setAttribute("class", "site-card-domain");
      domain.textContent = site.domain;
      const topic = document.createElement("span");
      topic.setAttribute("class", "site-card-topic");
      topic.textContent = site.topic;
      card.append(name, domain, topic);
      card.addEventListener("click", () => {
        this.selectWebsite(site.id);
        card.focus();
      });
      this.websiteList.appendChild(card);
    }
    this.searchForm.addEventListener("submit", this.onSearch.bind(this));
    this.leadForm.addEventListener("submit", this.onLeadSubmit.bind(this));
    this.leadForm.addEventListener("input", this.clearMessage.bind(this));
    this.renderLeadCount();
  }

  /** Today, in the form the agent uses, with its weekday. */
  today() {
    const now = App.fixedNow ? new Date(App.fixedNow) : new Date();
    const iso = now.toISOString().slice(0, 10);
    const weekday = now.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
    const long = now.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
    return { iso, weekday, long };
  }

  /**
   * The page's data and current state as plain JSON. Copies, never live objects.
   * Leaves out other visitors' leads: only the latest receipt from this page.
   */
  getState() {
    const today = this.today();
    return {
      today: today.iso,
      weekday: today.weekday,
      todayLong: today.long,
      about: "Builder Hustle is a newsletter about building things on the internet: websites, AI tools, and side hustles. It is published on Substack and has more than 9,000 subscribers.",
      pageFacts: { ...PAGE_FACTS },
      websites: WEBSITES.map((site) => ({
        id: site.id,
        name: site.name,
        domain: site.domain,
        topic: site.topic,
      })),
      selectedWebsite: this.selectedWebsite,
      latestSearch: this.latestSearch
        ? { query: this.latestSearch.query, results: this.latestSearch.results.map((r) => ({ id: r.id, title: r.title, topic: r.topic })) }
        : null,
      latestLead: this.latestLead ? { ...this.latestLead } : null,
      version: this.version,
    };
  }

  /** The ids of the eight websites, so the agent cannot invent one. */
  websiteIds() {
    return websiteIds();
  }

  /**
   * Search the knowledge base. Pure: it changes nothing on the page. The page's
   * own form calls it and then renders the results itself.
   */
  search(query) {
    const results = searchContent(query);
    return { ok: true, query: String(query || ""), results };
  }

  /** Details of one of the eight websites, or a refusal for an unknown id. */
  getWebsiteInfo(id) {
    const site = getWebsite(id);
    if (!site) {
      return { ok: false, reason: `There is no Builder Hustle website with id "${id}". The eight are: ${websiteIds().join(", ")}.`, field: "website" };
    }
    return {
      ok: true,
      id: site.id,
      name: site.name,
      domain: site.domain,
      url: `https://${site.domain}`,
      topic: site.topic,
      description: site.description,
    };
  }

  /**
   * Highlight one website's card and show its details on the page. The visitor
   * can undo it by picking another card.
   */
  selectWebsite(id) {
    const site = getWebsite(id);
    if (!site) {
      return { ok: false, reason: `There is no Builder Hustle website with id "${id}". The eight are: ${websiteIds().join(", ")}.`, field: "website" };
    }
    this.selectedWebsite = id;
    this.version += 1;
    this.renderWebsiteDetail(site);
    for (const card of this.websiteList.querySelectorAll("button")) {
      const pressed = card.getAttribute("data-website") === id;
      card.setAttribute("aria-pressed", pressed ? "true" : "false");
      card.setAttribute("class", pressed ? "site-card site-card-selected" : "site-card");
    }
    return this.getState();
  }

  /** Show one website's details in the panel under the cards. */
  renderWebsiteDetail(site) {
    this.websiteDetail.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = site.name;
    const domain = document.createElement("p");
    domain.setAttribute("class", "site-detail-domain");
    domain.textContent = site.domain;
    const description = document.createElement("p");
    description.textContent = site.description;
    const link = document.createElement("a");
    link.setAttribute("href", `https://${site.domain}`);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener");
    link.textContent = `Visit ${site.domain}`;
    this.websiteDetail.append(heading, domain, description, link);
  }

  /** Render search results in the panel under the search form. */
  renderSearchResults(found) {
    this.searchResults.replaceChildren();
    if (found.results.length === 0) {
      const none = document.createElement("p");
      none.textContent = "Nothing in Builder Hustle's content matches that. Try 'website', 'side hustle', 'AI tool' or 'newsletter'.";
      this.searchResults.appendChild(none);
      return;
    }
    const list = document.createElement("ul");
    list.setAttribute("class", "search-list");
    for (const result of found.results) {
      const item = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = result.title;
      const topic = document.createElement("span");
      topic.setAttribute("class", "search-topic");
      topic.textContent = ` (${result.topic})`;
      const snippet = document.createElement("p");
      snippet.textContent = result.snippet;
      item.append(title, topic, snippet);
      list.appendChild(item);
    }
    this.searchResults.appendChild(list);
  }

  /**
   * Check a lead without saving anything. The confirmation dialog and the page's
   * own form both call this first.
   */
  checkLead(args) {
    const name = String(args?.name || "").trim();
    const email = String(args?.email || "").trim();
    const interest = String(args?.interest || "").trim();
    if (!name) {
      return { ok: false, reason: "Give a name so Builder Hustle knows who the lead is from.", field: "name" };
    }
    if (name.length > 80) {
      return { ok: false, reason: "The name is too long: keep it under 80 characters.", field: "name" };
    }
    if (!email) {
      return { ok: false, reason: "Give an email address so Builder Hustle can reply.", field: "email" };
    }
    if (!App.EMAIL.test(email)) {
      return { ok: false, reason: "That email address does not look right. Check it and try again.", field: "email" };
    }
    if (email.length > 120) {
      return { ok: false, reason: "The email address is too long: keep it under 120 characters.", field: "email" };
    }
    if (!interest) {
      return { ok: false, reason: "Say what the lead is interested in: a website, AI tools, side hustles, or the newsletter.", field: "interest" };
    }
    if (!App.INTERESTS.includes(interest)) {
      return { ok: false, reason: `Interest must be one of: ${App.INTERESTS.join(", ")}.`, field: "interest" };
    }
    return { ok: true, name, email, interest };
  }

  /**
   * Save a lead. The visitor cannot undo it on the page: it is a record for
   * Builder Hustle, so the assistant must confirm it first. Saved in this
   * browser only: this is a static site with no server.
   */
  captureLead(args) {
    const check = this.checkLead(args);
    if (!check.ok) {
      return check;
    }
    const now = App.fixedNow ? new Date(App.fixedNow) : new Date();
    const lead = {
      id: `BH-${now.getTime().toString(36).toUpperCase()}`,
      name: check.name,
      email: check.email,
      interest: check.interest,
      savedAt: now.toISOString(),
      savedWhere: "this browser only (static demo site, no server)",
    };
    const stored = App.readStoredLeads();
    stored.push(lead);
    App.writeStoredLeads(stored);
    this.latestLead = { ...lead };
    this.version += 1;
    this.renderLeadReceipt(lead);
    this.renderLeadCount();
    return { ok: true, lead: { ...lead } };
  }

  /** Show the saved lead's receipt where the lead form is. */
  renderLeadReceipt(lead) {
    this.leadReceipt.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = "Lead saved";
    const line = document.createElement("p");
    line.textContent = `Thanks, ${lead.name}. Builder Hustle has your details for "${lead.interest}". Your reference is ${lead.id}.`;
    const note = document.createElement("p");
    note.setAttribute("class", "fine-print");
    note.textContent = "Saved in this browser only. This is a static demo site with no server, so nothing was sent anywhere.";
    this.leadReceipt.append(heading, line, note);
  }

  /** How many leads this browser has saved. */
  renderLeadCount() {
    const count = App.readStoredLeads().length;
    this.leadCount.textContent = count === 0
      ? "No leads saved in this browser yet."
      : `${count} lead${count === 1 ? "" : "s"} saved in this browser.`;
  }

  /** Leads saved in this browser, or an empty list. */
  static readStoredLeads() {
    try {
      const raw = App.storage().getItem("builder-hustle-leads");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  /** Replace the leads saved in this browser. */
  static writeStoredLeads(leads) {
    try {
      App.storage().setItem("builder-hustle-leads", JSON.stringify(leads));
    } catch {
      // A browser that blocks storage still shows the receipt on the page.
    }
  }

  /**
   * The browser's storage, or an in-memory stand-in when there is no window
   * (Node tests). Both paths share one store per page load.
   */
  static storage() {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage;
    }
    if (!App.memoryStorage) {
      const store = new Map();
      App.memoryStorage = {
        getItem: (key) => (store.has(key) ? store.get(key) : null),
        setItem: (key, value) => store.set(key, value),
      };
    }
    return App.memoryStorage;
  }

  /** Handle the page's own search form: search and show the results. */
  onSearch(event) {
    event.preventDefault();
    const query = this.searchInput.value;
    const found = this.search(query);
    this.latestSearch = found;
    this.searchMessage.textContent = "";
    this.renderSearchResults(found);
  }

  /**
   * Handle the page's own lead form: save the lead with the same function the
   * assistant uses, or show the site's message on the field it is about.
   * Then reset the form and focus the receipt.
   */
  onLeadSubmit(event) {
    event.preventDefault();
    const result = this.captureLead({
      name: this.leadName.value,
      email: this.leadEmail.value,
      interest: this.leadInterest.value,
    });
    if (!result.ok) {
      const field = this.leadField(result.field);
      if (field !== null) {
        field.setCustomValidity(result.reason);
        this.leadForm.reportValidity();
      } else {
        this.leadMessage.textContent = result.reason;
      }
      return;
    }
    this.leadForm.reset();
    this.leadMessage.textContent = "";
    const heading = this.leadReceipt.querySelector("h3");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus();
    }
  }

  /** The form field for a lead refusal, or null when the form cannot cause it. */
  leadField(field) {
    if (field === "name") return this.leadName;
    if (field === "email") return this.leadEmail;
    if (field === "interest") return this.leadInterest;
    return null;
  }

  /** Clear a field's message as soon as the visitor edits it. */
  clearMessage(event) {
    event.target.setCustomValidity("");
  }
}

// Start only on the site's page. The action bridge (bridge/bridge-actions.js)
// imports the content module directly, in a frame that has none of the page's
// elements, so it never boots the page.
if (typeof document !== "undefined" && document.querySelector("#website-list")) {
  App.page = new App();
  App.page.start();
}
