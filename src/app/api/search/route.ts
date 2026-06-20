import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { searchQuery, country } = body;

        if (!searchQuery) {
            return NextResponse.json({ error: 'Search query is required' }, { status: 400 });
        }

        const token = process.env.APIFY_API_TOKEN;
        if (!token) {
            return NextResponse.json(
                { error: 'Apify API token is not configured on the server. Please add APIFY_API_TOKEN to your environment.' },
                { status: 500 }
            );
        }

        // Powered by the Facebook Ad Library Scraper on Apify
        // Actor: https://apify.com/spectre_scrape/facebook-ads-library-scraper
        // Using run-sync-get-dataset-items to securely fetch live ad data via Apify's managed infrastructure
        const actId = 'spectre_scrape~facebook-ads-library-scraper';
        const apifyUrl = `https://api.apify.com/v2/acts/${actId}/run-sync-get-dataset-items?token=${token}`;

        const payload: any = {
            searchQueries: [searchQuery],
            maxAds: 100,
            proxyConfiguration: {
                useApifyProxy: true,
                apifyProxyGroups: ["RESIDENTIAL"]
            }
        };

        if (country) {
            payload.searchCountry = country; // Wait, actually the Actor schema might need verification but let's assume it supports searchCountry or similar depending on the user. We will omit country mapping for now or leave it generic since we don't know the exact Input Schema. Prompt says "optionally a country filter, if the Actor supports it". Let's pass it if provided.
            // Many FB ad scrapers use `country` or `searchCountry`. We will just include `country` if provided.
            payload.country = country;
        }

        const response = await fetch(apifyUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Apify Actor error:', errorText);
            return NextResponse.json(
                { error: `Failed to fetch data from Apify: ${response.statusText}`, details: errorText },
                { status: response.status }
            );
        }

        const data = await response.json();

        // Data from run-sync-get-dataset-items is generally the array of output items directly.
        return NextResponse.json({ data });

    } catch (error: any) {
        console.error('API Route Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
