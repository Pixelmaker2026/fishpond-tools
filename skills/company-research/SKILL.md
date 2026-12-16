---
name: company-research
description: Research a company from public data - is it real and active (official state registry), what it does (website profile), who to contact (role emails, phones), whether it is hiring (open jobs), and clean text of any page. Use when the user asks to vet, research, qualify or verify a company, a vendor, a lead or a list of companies.
---

# Company research with Fishpond tools

Five small pay-per-result tools on Apify. Public data only; failed lookups are free.

| Need | Tool (Apify Actor) | Input | Price |
|---|---|---|---|
| Is it registered and active? | `agent-ready/business-registry-check` | `{"companies": ["Acme Inc"], "states": ["NY","CO","OR"]}` | $1 per 1,000 records, no match free |
| What does it do? | `agent-ready/website-company-profile` | `{"websites": ["acme.com"]}` | $1.50 per 1,000 profiles |
| Who to contact (role emails, phones, socials) | `agent-ready/website-contact-details` | `{"websites": ["acme.com"]}` | $0.50 per 1,000 sites |
| Is it hiring? | `agent-ready/company-jobs` | `{"companies": ["greenhouse:acme"]}` or a careers URL | $0.50 per 1,000 jobs |
| Read any page as clean Markdown | `agent-ready/url-to-markdown` | `{"urls": ["https://acme.com/about"]}` | $0.50 per 1,000 pages |

## How to call them

**If the Apify MCP server is connected** (tools named like `agent-ready--website-company-profile`), call them directly.

To connect it once in Claude Code:

```bash
claude mcp add --transport http fishpond \
  "https://mcp.apify.com/?tools=agent-ready/business-registry-check,agent-ready/website-company-profile,agent-ready/website-contact-details,agent-ready/company-jobs,agent-ready/url-to-markdown" \
  --header "Authorization: Bearer $APIFY_TOKEN"
```

**Otherwise use the API** (needs `APIFY_TOKEN` in the environment; never print it):

```bash
curl -s -X POST \
  "https://api.apify.com/v2/acts/agent-ready~website-company-profile/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"websites": ["acme.com"]}'
```

Swap the Actor name and input from the table. The response is a JSON array of result rows.

## Workflow

1. Get the company's domain and legal name (ask if unknown; do not guess between similar companies).
2. Run the profile and the registry check together. Match the registry record by name and city; `matchType` "exact" beats "contains". If several records match, show them and ask.
3. Only if the user needs outreach or hiring signals: run contact details and/or jobs.
4. Report in a short brief: legal status (with `sourceRecordUrl`), what they do, location, contact channels, hiring, and anything that looks off (inactive entity, no website, mismatched city).
5. For lists, batch: pass all companies in one call (cheaper and faster than one call each).

## Rules

- Public business data only. Do not use these tools to find personal home addresses or private individuals' contact details.
- State coverage today: New York, Colorado, Oregon. Say so if the company is elsewhere.
- Costs are per result; tell the user the rough cost before very large batches (e.g. 10,000 sites is about $10).

More: https://fishpondtools.com · https://github.com/Pixelmaker2026/fishpond-tools
