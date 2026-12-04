# Builder Hustle Agent

An open agentic website for the [Cognizant Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com) (deadline Jan 11, 2027, 9:30 pm IST).

It agentifies [builderhustle.com](https://builderhustle.com): a public agent network
that runs entirely in the visitor's browser and helps people build websites, use
AI tools, and start side hustles, answering from Sahin Choudhury's real Builder
Hustle content and his eight websites. No server, no tracking, no key leaves the
visitor's browser. Other agentic websites can discover and call this network.

Live site: https://sahin99chy.github.io/builder-hustle-agent/

## What it is

- **Network:** `builder_hustle` — front agent `builder_hustle_assistant`,
  specialist `site_guide`. Default model `google/gemma-4-31b-it:free` on
  OpenRouter (free tier); visitors can use any OpenAI-compatible provider and
  their own key, or try **demo mode** with no key at all.
- **Content:** 15 real entries from Builder Hustle's approach, FAQ, and side
  hustle rules, plus the eight websites (Builder Hustle, Holiday Explore, VRHow,
  New Car Offer, LovHQ, UltraMythos, SkyrocketRobotics, Teranautics). Public
  content only; nothing invented.
- **Tools (5):** `website_get_site_state` (read), `website_search_content`
  (read), `website_get_website_info` (read), `website_select_website` (write),
  `website_capture_lead` (irreversible, confirmed in a dialog, stored in the
  browser only and labelled demo-only — nothing is sent to a server).
- **Callable by other sites:** the bridge shares only the two public reads
  (`website_search_content`, `website_get_website_info`) with any caller
  origin. The network description, manifest, and bridge files are public and
  CORS-open.

## Layout (this repo is the site)

```text
index.html          The page: about, the eight websites, search, lead form, assistant
content.js          The 15 content entries + the eight websites
script.js           Page behaviour (cards, search, lead form)
site-actions.js     The five agent tools + the lead check
site.js             Assistant mount, confirmation dialog, demo mode wiring
demo.js             No-key demo answers from the same content and tools
builder_hustle.hocon        The network (Neuro SAN HOCON)
builder_hustle.network.json Generated network description
agent-manifest.json         Manifest (networks, router, peer policy, actions)
agent-mcp.json              MCP view of the network
links.json                  Peer-link map (empty: this site calls no partner)
.well-known/nsdeploy.json / nsdeploy-agent.json   Discovery files
bridge/             Bridge page + bridge actions + bridge manifest
runtime/            The agent runtime (from the agentify-website skill)
tests/              23 Node tests (node --test)
screenshots/         Submission screenshots
favicon.svg  favicon.ico  LICENSE (MIT)  _headers (Netlify CORS)
```

## Run it locally

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080/
```

No build step. The site works with no key (demo mode answers from the local
content). To try the real LLM loop, add your own key in "AI model settings":
pick a provider (Google AI Studio, Groq, OpenAI, Anthropic), paste the key,
and Save and start. Your key is stored in your browser only.

## Verify it

```bash
node --test "tests/*.test.mjs"   # 23 tests
```

## License

MIT. See LICENSE.
