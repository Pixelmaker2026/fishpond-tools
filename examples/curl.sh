#!/usr/bin/env bash
# Convert pages to clean Markdown with one HTTP call.
# Set APIFY_TOKEN first: export APIFY_TOKEN=...   ($0.001 per page; failed pages are free)
curl -s -X POST \
  "https://api.apify.com/v2/acts/agent-ready~url-to-markdown/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://en.wikipedia.org/wiki/Web_scraping"]}'
