# Agens Local demo hosting

The existing Netlify site serves two public routes on `https://demo.agensstudio.com`. A studio with no `section` field keeps its original `/pilates/<slug>/` route. A business with `"section": "ankara"` uses `/ankara/<slug>/`. Other section values are rejected. Each slug is unique across both lists.

The root `/` and its index aliases redirect to the agency homepage. Google Sheets owns the business list and tracking. Agency, Dicebound, TryOn and `/validate` keep their existing owners. Unknown demo paths return 404. Every demo response carries `noindex`.

## Locked template

Use the original [FitPit](https://demo.agensstudio.com/pilates/fitpit-pilates-training-studio-yenimahalle-114eb6c32e/) application for every Agens Local demo across Pilates, yoga, fitness, health, sport and future verticals. Keep the React layout, theme selector, 05 mark, hero, mobile contact bar and OG template. Adapt the verified business data, sector copy and relevant photography. Only the user can explicitly authorize a different template. A new city, batch, route or sector keeps this rule in force.

Read `docs/protocols/locked-template.md` in the Agens Local source repository before building. Run both the import and [hosting check](../../scripts/check-local-demos.mjs). Reject alternate layouts, including the former static Ankara renderer. The first 217 published pages predate the marker. Verify their existing hashes. For each updated page verify the live HTTPS response, original template, canonical URL, correct business and contacts, noindex, OG and KVKK. For every first-contact screenshot, follow the [WhatsApp image checks](../../docs/protocols/whatsapp-sales.md#ilk-temas-görselinde-şablon-kontrolü). Capture the first viewport of the business’s own live HTTPS page at **480 × 704 CSS pixels, DPR 3**. Preserve the raw **1440 × 2112 PNG** without cropping or resizing. Check the name and logo in the simulated center square. Report only what you observe on each device. Only explicit user approval changes these dimensions. Sending any message requires separate authorization.

## Refresh the selected package

In the Agens Local repository, use Node.js 24 and the explicit expanded Pilates selection. The default pilot selects only 10 businesses. Rebuilding the Pilates package recreates the output directory, so keep the verified Ankara input outside it and include all Ankara pages that should stay live.

```sh
DEMO_MANIFEST=demos/expanded-217.json DEMO_ORIGIN=https://demo.agensstudio.com DEMO_BASE_PATH=/ npm run build:demos:pilates
node verticals/local-showcase/build.mjs <targets.json> dist/demos
node verticals/local-showcase/merge.mjs <targets.json> dist/demos
```

The first command builds all 217 approved Pilates pages. For an existing verified package, run only the last two commands with the new, unlisted targets. The merge verifies the original selection, page metadata, phone numbers and unique slugs and titles before updating the index and `demos.json`. It rejects a second merge of the same selection. The root `robots.txt` is unchanged. Check the final business count and both route groups before import.

Run the following commands in the Studio hosting worktree.

```sh
node scripts/import-local-demos.mjs /absolute/path/to/agens-local/dist/demos
node scripts/check-local-demos.mjs
npm run build
node scripts/check-dicebound.mjs
```

The import accepts only the public index, metadata, robots file and selected business folders. It requires the production origin and root base path and writes a hash and size allowlist. Hidden files and `aistudio` authoring history are excluded. Keep source Excel, Google Sheets tracking, verification records and other private files outside the package.

Vite copies `public/_sites/local-demos/` to `dist`. The existing `inject-canonical` edge entry calls `serveLocalDemos` before agency metadata handling. Both routes preserve their canonical URL, nested assets, KVKK page and relative links after Pretty URL rewriting. All verticals use the original FitPit Pilates Vite application and `brand/pilates/og-<hash>.jpg` under their own route. The import requires the approved CSS and 05 wordmark, a Vite entry point and the `pilates-original-v1` marker on the Ankara cohort. Keep the original 217 pages intact. Only explicit user approval can change the template. Update the manifest only by importing a verified package.

## Domain activation

Add `demo.agensstudio.com` as an alias on the existing `agensstudio` Netlify site, preserving the primary domain and other aliases. Use the Cloudflare DNS-only CNAME `demo` → `agensstudio.netlify.app` (automatic TTL). Wait for DNS and HTTPS, then verify the root redirect, all selected business pages, static assets, OG, KVKK, unknown404, and unchanged agency/Dicebound pages. Mark tracking rows as published only after public HTTPS verification. Deployment/URL generation never marks a WhatsApp message as sent.

The Google Sheets canonical source/tracking protocol is maintained by the coordinating task. No WhatsApp messages are sent by these scripts.

## Canonical business data and tracking

For every business-data edit, demo refresh or outreach task, first read the [Google Sheets protocol](https://github.com/togay-aytemiz/agens-local/blob/main/docs/protocols/google-sheets.md). The single online master is [Agens Local Veri Tablosu](https://docs.google.com/spreadsheets/d/1nuvJrOzQVd4KyjTJOU4bILFsGvwC2hVkFAcAZ8kt6oM/edit). Its İşletmeler tab owns business facts and demo/send states; Takip calculates statistics from that table. The configuration and snapshot importer remain in Agens Local; hosting and deployment changes are tracked here.

Read fresh online rows before work, preserve stable IDs/slugs and human notes, and update only the matching demo fields after successful public HTTPS verification. The initial workbook import is a one-time bootstrap, never a way to replace the populated tracker. Keep landline/missing-phone records in the master but skip them for WhatsApp selection. Number availability is separate from confirmed permission. Sending requires a separate explicit user instruction; a build, deploy or opened WhatsApp tab is not a sent message. This setup sent no messages.
