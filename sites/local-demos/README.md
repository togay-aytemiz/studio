# Agens Local demo hosting

The existing Netlify site serves the selected Pilates demos at `https://demo.agensstudio.com/pilates/<slug>/` and the list at `/`. This adds no new hosting project. Only that hostname is routed to the imported static package; agency, Dicebound, TryOn and `/validate` keep their existing owners. Unknown demo paths return 404, never the agency SPA. Every demo response is `noindex`.

## Refresh the selected package

In the Agens Local repository, build with `DEMO_ORIGIN=https://demo.agensstudio.com npm run build:demos:pilates`. Then, in this repository:

```sh
node scripts/import-local-demos.mjs /absolute/path/to/agens-local/dist/demos
node scripts/check-local-demos.mjs
npm run build
node scripts/check-dicebound.mjs
```

The import accepts only the generated public index/metadata/robots and the selected studio folders, requires the production origin/root base, and writes a hash/size allowlist. Hidden files and `aistudio` authoring history are excluded. Source Excel, Google Sheets tracking data, private source metadata and non-selected studios are not imported. Existing approved Pilates layouts and business footers are preserved as standalone pages, following the existing static product hosting pattern. The agency React layout is not injected into customer previews.

Vite copies `public/_sites/local-demos/` unchanged into `dist`. The existing `inject-canonical` edge entry calls `serveLocalDemos` before agency metadata handling. Nested scripts/images/favicon/OG/KVKK paths retain their public `/pilates/<slug>/` URLs. Known Pretty URL rewrites of relative links are restored to public routes. The manifest owns the exact set of public files; update it only by importing a successfully built package.

## Domain activation

Add `demo.agensstudio.com` as an alias on the existing `agensstudio` Netlify site, preserving the primary domain and other aliases. Cloudflare DNS: DNS-only CNAME `demo` → `agensstudio.netlify.app` (automatic TTL). Wait for DNS and HTTPS, then verify the root list, all selected studios, static assets, OG, KVKK, unknown404, and unchanged agency/Dicebound pages. Mark tracking rows as published only after public HTTPS verification. Deployment/URL generation never marks a WhatsApp message as sent.

The Google Sheets canonical source/tracking protocol is maintained by the coordinating task. No WhatsApp messages are sent by these scripts.
