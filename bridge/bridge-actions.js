// The actions this site shares with other agent sites, through its action bridge.
// The build names this file in bridge/agent-manifest.json. When another site's assistant
// calls this site, the bridge loads it in a hidden frame on this site's origin, which has
// no page. Only the names in the manifest's "actions.agentTools" reach a partner's agents.
//
// The two reads shared here return only facts the public page already shows: Builder
// Hustle's content and the eight websites. That is why their callerOrigins is "*".
// get_site_state is NOT shared: it carries this visitor's page state (selection,
// searches, lead receipt). select_website and capture_lead are NOT shared: writes
// stay on this site's own page, where the visitor confirms them.
import { getWebsite, searchContent, websiteIds } from "../content.js";

/**
 * Shares this site's public reads with the agent sites that call its network.
 *
 * A partner's agent calls them from the partner's page. Each read runs here, in a hidden
 * frame on this site's origin, with this site's own code. Nothing here can see the page
 * or what one visitor did on it.
 */
class BridgeActions {
  /**
   * Every site on the web, for reads that return only what the public page shows.
   * Both reads below return Builder Hustle's published content and nothing else.
   */
  static EVERY_SITE = ["*"];

  /**
   * Register the shared reads.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(BridgeActions.searchContentAction());
    actions.register(BridgeActions.getWebsiteInfoAction());
  }

  /** Search Builder Hustle's content, as the page's own search does. */
  static searchContentAction() {
    return {
      // The page's own action has the same name and input, so the network's
      // instructions fit both.
      name: "search_content",
      description: "Search Builder Hustle's own content: the newsletter's approach, the FAQ, and the side hustles. Call it when the visitor asks a question the content may answer, with the words they used. Returns up to three matching entries with title, topic and snippet. Changes nothing on the page. When it returns no matches, say the content does not cover that, instead of guessing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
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
      execute: BridgeActions.searchContent,
    };
  }

  static searchContent(args) {
    return { ok: true, query: String(args.query || ""), results: searchContent(args.query) };
  }

  /** Details of one of the eight websites. */
  static getWebsiteInfoAction() {
    return {
      name: "get_website_info",
      description: "Read the details of one of Builder Hustle's eight websites: its name, domain, topic and what it covers, with its link. Call it when the visitor asks about a website, with its id from the site's published list. The site's live pages are not fetched: say what the summary covers and send the visitor to the site for the latest.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["website"],
        properties: {
          website: {
            type: "string",
            enum: websiteIds(),
            description: "The website id.",
          },
        },
      },
      execute: BridgeActions.getWebsiteInfo,
    };
  }

  static getWebsiteInfo(args) {
    const site = getWebsite(args.website);
    if (!site) {
      return { ok: false, reason: `There is no Builder Hustle website with id "${args.website}".`, field: "website" };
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
}

// The bridge calls the module's registerActions export.
export const registerActions = BridgeActions.registerActions;
