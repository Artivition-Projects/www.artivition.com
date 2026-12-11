# Artivition V0.5 — content architecture candidate

Run `npm install`, `npm audit`, `npm run build`, `npm run preview`. Keep the generated package-lock.json.

Edit src/data/projects.json and events.json to change listing text, images, links and order. Use an existing templateIndex for new records. Set published false to omit a record from generated pages (not a privacy mechanism: never commit confidential drafts). Dates/times are display strings; event hidden legacy date markup is unchanged. Project displayTags intentionally preserve the approved visual labels, independently of filter categories. Categories, roles and contributor records are reference data only; no contributor emails or draft exports included. Reviews use trusted editorial HTML in reviews.json and a dynamic slug route; do not accept untrusted HTML. Homepage teasers remain curated markup. No browser CMS/editor or authentication yet. No masterfile changes.

Astro remains pinned to 7.5.1; four moderate audit findings were reported on V0.4.1. Fonts and newsletter remain unresolved. This candidate requires local build and visual verification.
