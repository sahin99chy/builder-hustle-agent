// Registers this website's operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
//
// Operations return {ok: false, reason, field} when they refuse input, before changing
// anything, and throw only on unexpected failures. A throw is reported as "unknown".
// Import the page script by the same URL the page uses (no ?v= query), or the actions
// get a second, separate copy of the page state.
import { App } from "./script.js";

/**
 * Describes the site's operations as actions the agents can call.
 *
 * Each action wraps a function the page already uses, so the assistant and the manual
 * UI share one set of rules. The runtime validates arguments against inputSchema before
 * execute runs, and asks the visitor to confirm "irreversible" actions first.
 */
class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.searchContentAction());
    actions.register(SiteActions.getWebsiteInfoAction());
    actions.register(SiteActions.selectWebsiteAction());
    actions.register(SiteActions.captureLeadAction());
  }

  /** Read the page's facts, the eight websites, the current selection and the latest lead. */
  static readStateAction() {
    return {
      name: "get_site_state",
      description: "Read Builder Hustle's page facts, the eight websites, the selected website, the latest search from the page's own form, the latest lead receipt and the page version. Call it before answering about the site, the websites, or what the visitor already did on the page, and again in each turn that needs it: the visitor can also use the page.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.readState,
    };
  }

  static readState() {
    return App.page.getState();
  }

  /** Search the knowledge base. A pure read: it changes nothing on the page. */
  static searchContentAction() {
    return {
      name: "search_content",
      description: "Search Builder Hustle's own content: the newsletter's approach, the FAQ, and the side hustles. Call it when the visitor asks a question the content may answer, with the words they used. Returns up to three matching entries with title, topic and snippet. Changes nothing on the page. When it returns no matches, say the content does not cover that, instead of guessing.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["query"],
        properties: {
          query: {
            type: "string",
            minLength: 1,
            maxLength: 120,
            description: "The visitor's question, in their own words.",
          },
        },
      },
      execute: SiteActions.searchContent,
    };
  }

  static searchContent(args) {
    return App.page.search(args.query);
  }

  /** Details of one of the eight websites. */
  static getWebsiteInfoAction() {
    return {
      name: "get_website_info",
      description: "Read the details of one of Builder Hustle's eight websites: its name, domain, topic and what it covers, with its link. Call it when the visitor asks about a website, with its id from website_get_site_state. The site's live pages are not fetched: say what the summary covers and send the visitor to the site for the latest.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["website"],
        properties: {
          website: {
            type: "string",
            enum: App.page.websiteIds(),
            description: "The website id from website_get_site_state.",
          },
        },
      },
      execute: SiteActions.getWebsiteInfo,
    };
  }

  static getWebsiteInfo(args) {
    return App.page.getWebsiteInfo(args.website);
  }

  /** Highlight one website's card on the page. Undoable by picking another. */
  static selectWebsiteAction() {
    return {
      name: "select_website",
      description: "Highlight one of the eight websites on the page and show its details, with an id from website_get_site_state. Call it only when the visitor asks to see a website. The visitor can undo it by picking another card. Returns the updated page state.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["website"],
        properties: {
          website: {
            type: "string",
            enum: App.page.websiteIds(),
            description: "The website id from website_get_site_state.",
          },
        },
      },
      execute: SiteActions.selectWebsite,
    };
  }

  static selectWebsite(args) {
    return App.page.selectWebsite(args.website);
  }

  /** Save a lead for Builder Hustle. Irreversible: the visitor confirms first. */
  static captureLeadAction() {
    return {
      name: "capture_lead",
      description: "Save a lead for Builder Hustle: the visitor's name, email and what they are interested in. First ask for any of the three that are missing. Call it only when the visitor asks to leave their details. The browser asks the visitor to confirm. The lead is saved in the visitor's browser only: this static site has no server, so say so when you take one. Returns the receipt with its reference.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["name", "email", "interest"],
        properties: {
          name: {
            type: "string",
            maxLength: 100,
            description: "The name the visitor gave. The site itself keeps names under 80 characters.",
          },
          email: {
            type: "string",
            maxLength: 200,
            description: "The email address the visitor gave. The site itself keeps emails under 120 characters.",
          },
          interest: {
            type: "string",
            enum: App.INTERESTS,
            description: "What the lead is interested in, as the visitor said it.",
          },
        },
      },
      execute: SiteActions.captureLead,
    };
  }

  static captureLead(args) {
    return App.page.captureLead(args);
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
