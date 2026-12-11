// npm install apify-client
// Convert pages to clean Markdown. $0.001 per page; failed pages are free.
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('agent-ready/url-to-markdown').call({
    urls: ['https://en.wikipedia.org/wiki/Web_scraping'],
});
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const page of items) {
    if (page.error) console.log('skipped:', page.url, page.error);
    else console.log(page.title, page.tokenEstimate, 'tokens\n', page.markdown.slice(0, 500));
}
