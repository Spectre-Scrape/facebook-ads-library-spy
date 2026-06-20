# Winning Ads Finder 

[![Run on Apify](https://img.shields.io/badge/Run_data_layer_on-Apify-97CA00?style=for-the-badge&logo=apify)](https://apify.com/spectre_scrape/facebook-ads-library-scraper)

Find the longest-running, highest-converting ads in any niche by scraping the Facebook Ad Library in real time.

![Winning Ads Finder Preview](./preview-grid.jpg)

Powered by the [Facebook Ad Library Scraper on Apify](https://apify.com/spectre_scrape/facebook-ads-library-scraper).

## How It Works

This tool is a transparent, open-source alternative to paid "ad spy" tools. It takes your search keyword and fetches live data directly from the Facebook Ad Library. **The ad data is fetched via Apify's managed scraping infrastructure**, ensuring reliable data extraction, proxy rotation, and automated retries. 

The core insight is simple: **Longevity = Signal**. Advertisers pause losing ads quickly and keep winners live. By calculating the "days running" for each ad and sorting them descending, the app surfaces the highest-converting creatives for any niche instantly.

## Quickstart

This app is stateless and free, but it requires your own Apify API token to run the data extraction.

```bash
git clone https://github.com/spectre-scrape/winning-ads-finder.git
cd winning-ads-finder

# Install dependencies
npm install

# Add your Apify API Token
echo "APIFY_API_TOKEN=your_token_here" > .env.local

# Run the dev server
npm run dev
```

## Data Scope & Limits
The search relies on the public Meta Ad Library. Coverage can vary slightly by region, and active vs. inactive ad retention policies differ depending on whether the ads are for housing, social issues, or general commercial products. 

The app limits the initial fetch to the top 100 recent results to keep performance snappy, then sorts them locally by longevity. **Approximate cost per search: ~$0.10–$0.20** (based on the Apify Actor pricing of $1.00 per 1,000 results).

## Development & Deployment
Built with Next.js (App Router), Tailwind CSS, and Framer Motion. It's ready to be deployed instantly on Vercel. There's no database to manage—search in, results out.

## Contributing
Found a bug, have an idea, or want to improve the visualization? Open an issue or submit a pull request! Contributions are always welcome.

## License
MIT License
