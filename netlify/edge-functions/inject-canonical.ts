import type { Context } from "@netlify/edge-functions";

import { serveDicebound } from './lib/dicebound.ts';
import { serveLocalDemos } from './lib/local-demos.ts';

import { SITE_DOMAIN } from '../../shared/site.mjs';

export default async function handler(request: Request, context: Context) {
    const localDemo = await serveLocalDemos(request, context);
    if (localDemo) return localDemo;
    const dicebound = await serveDicebound(request, context);
    if (dicebound) return dicebound;

    const url = new URL(request.url);
    // Static marketing pages already contain their canonical URL and language.
    // Keep demo routes and their subdomains out of search results.
    const response = await context.next();
    const isDemo = ['tryon', 'vto'].some(slug => url.hostname === `${slug}.${SITE_DOMAIN}`)
        || /^\/(en\/)?demos\//.test(url.pathname);
    if (!isDemo) return response;

    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(response.body, { status: response.status, headers });
}
