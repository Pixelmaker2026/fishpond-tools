# pip install apify-client
# Convert pages to clean Markdown. $0.001 per page; failed pages are free.
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("agent-ready/url-to-markdown").call(
    run_input={"urls": ["https://en.wikipedia.org/wiki/Web_scraping"]}
)
for page in client.dataset(run["defaultDatasetId"]).iterate_items():
    if page.get("error"):
        print("skipped:", page["url"], page["error"])
    else:
        print(page["title"], page["tokenEstimate"], "tokens")
        print(page["markdown"][:500])
