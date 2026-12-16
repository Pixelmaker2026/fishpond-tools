<p align="center"><img src="assets/fishpond-header.png" alt="Fishpond: clean data tools for AI agents" width="100%"></p>

# Fishpond Web Reader: give your AI agent a clean, cheap web reader

Web pages in, clean LLM-ready Markdown out. Your agent gets the article text, title, author, date and a token estimate, without menus, cookie banners or footers.

On real pages that's **about 90% fewer tokens** than raw HTML:

| Page | Raw HTML | Clean Markdown |
|---|---|---|
| Wikipedia article | ~38,200 tokens | ~4,400 tokens |
| Docs page | ~12,200 tokens | ~900 tokens |
| Blog post | ~19,900 tokens | ~2,000 tokens |

**Price:** $0.50 per 1,000 pages (`$0.0005` a page, launch price until Jan 15, 2027). Pages that fail are free. Runs on [Apify](https://apify.com/agent-ready/url-to-markdown); new Apify accounts get free monthly credits.

**Listed in the official MCP Registry** as `io.github.Pixelmaker2026/fishpond-web-reader`.

---

## Connect it in 1 minute

The MCP server URL (hosted by Apify, with only this tool turned on):

```
https://mcp.apify.com/?tools=agent-ready/url-to-markdown
```

### Claude (web or desktop)
Settings → Connectors → **Add custom connector** → paste the URL above → sign in with your Apify account.

### Claude Code
```bash
claude mcp add --transport http fishpond-web-reader \
  "https://mcp.apify.com/?tools=agent-ready/url-to-markdown" \
  --header "Authorization: Bearer $APIFY_TOKEN"
```

### Cursor
Copy [`configs/cursor-mcp.json`](configs/cursor-mcp.json) into `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global), and put your Apify token in place of `YOUR_APIFY_TOKEN`.

### VS Code (Copilot agent mode)
Copy [`configs/vscode-mcp.json`](configs/vscode-mcp.json) into `.vscode/mcp.json`. VS Code asks for your Apify token the first time and stores it securely.

### Any other MCP client
Use the URL above as a remote (streamable HTTP) server with the header `Authorization: Bearer <your Apify token>`. Get a token at Apify Console → Settings → API & Integrations.

---

## Claude Code skill: company research (free)

One file that teaches Claude Code (or any agent that reads skills) to vet a company with our tools: registry status, website profile, contact channels and open jobs.

```bash
mkdir -p ~/.claude/skills/company-research && curl -sL \
  https://raw.githubusercontent.com/Pixelmaker2026/fishpond-tools/main/skills/company-research/SKILL.md \
  -o ~/.claude/skills/company-research/SKILL.md
```

Then ask: *"Is Acme Inc in New York a real, active company? Who should I contact?"* See [`skills/company-research/SKILL.md`](skills/company-research/SKILL.md).

---

## Then just ask

> "Read https://en.wikipedia.org/wiki/Retrieval-augmented_generation and summarize it."

> "Compare the pricing pages of these three sites: …"

The agent calls the tool and gets back one row per URL:

```json
{
  "url": "https://en.wikipedia.org/wiki/Markdown",
  "title": "Markdown - Wikipedia",
  "author": null,
  "publishedAt": null,
  "language": "en",
  "markdown": "# Markdown - Wikipedia\n\nFrom Wikipedia, the free encyclopedia ...",
  "wordCount": 1461,
  "tokenEstimate": 4443
}
```

## No agent? Call it from code

- [`examples/curl.sh`](examples/curl.sh): one HTTP call, results back in the response
- [`examples/python.py`](examples/python.py): with the official `apify-client`
- [`examples/node.mjs`](examples/node.mjs): with the official `apify-client` for JavaScript

## Options

| Field | Default | What it does |
|---|---|---|
| `urls` | (required) | Page URLs, one row back per URL |
| `onlyMainContent` | `true` | Keep the article body; drop menus, sidebars, footers |
| `includeLinks` | `true` | Keep links as absolute URLs; turn off for fewer tokens |
| `includeImages` | `false` | Keep image links |
| `maxUrls` | `1000` | Safety cap per call (max 10,000) |

## Good to know

- Obeys each site's robots.txt. Pages behind logins or paywalls aren't fetched.
- Reads the HTML the server sends; pages that only render with JavaScript come back with a clear error (and aren't charged).
- Converts the pages you list; it doesn't crawl whole sites.

## Also from Fishpond: Company Intel (MCP server)

Company research for agents in one connector: a structured company profile from any website, every open job from its Greenhouse, Lever or Ashby careers page, and its public company contacts.

```
https://mcp.apify.com/?tools=agent-ready/website-company-profile,agent-ready/company-jobs,agent-ready/website-contact-details
```

Same setup as above (header `Authorization: Bearer <your Apify token>`). Listed in the official MCP Registry as `io.github.Pixelmaker2026/fishpond-company-intel`.

| Tool | What you get | Price |
|---|---|---|
| [Website to Company Profile](https://apify.com/agent-ready/website-company-profile) | Name, description, logo, founding year, location, company phone and role emails, social links, tech stack | $1.50 per 1,000 profiles |
| [Company Jobs API](https://apify.com/agent-ready/company-jobs) | Every open job: title, team, location, remote, salary when published, posting date, apply link | $0.50 per 1,000 jobs |
| [Contact Details from Websites](https://apify.com/agent-ready/website-contact-details) | Company role emails with a mail-server check, phones in international format, social links, contact page and form | $0.50 per 1,000 sites with contacts |

Failed sites and companies are free. Company data only; no personal data.

## About

Built by **Fishpond**, small, reliable data tools for AI builders, made in Hawai‘i.
[fishpondtools.com](https://fishpondtools.com) · [X @fishpondtools](https://x.com/fishpondtools) · [Blog](https://fishpond.hashnode.dev) · [DEV](https://dev.to/fishpondtools) · fishpond@fishpondtools.com

Found a page that converts badly? [Open an issue](../../issues) with the URL.
