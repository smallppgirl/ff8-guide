# FFVIII Guide V2 QA

Environment checked on 2026-11-28 with Node.js 24 and system Chromium 156.0.8078.79.

| Check | Result |
| --- | --- |
| `npm run build` | Passed. TypeScript, Vite and the versioned offline cache manifest built successfully. |
| `npm test` | 3 passed. Legacy migration and JSON validation, Elnoyle refinement batches. |
| `FF8_CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e -- --project=chromium` | 17 passed. Navigation and back, keyboard checkboxes, resume, explicit and live system themes, legacy migration, card and GF tracking, Lion Heart materials, junction stock cap, JSON and reset, offline reload, and 14 visual checks. |
| WebKit Playwright smoke | Browser launch blocked. Both official download hosts returned proxy HTTP 403, so the WebKit executable was unavailable. No WebKit application assertions ran. |
| Vercel Preview | Unverified. API connection denied by the environment proxy. |
| Production | Existing project and domain preserved. No production deployment made. |

## Visual review

Chromium generated 90 screenshots in light and dark at 320×568, 375×812, 390×844, 430×932, 768×1024, 1024×768, and 1440×900. At 390×844 the run captured all 18 chapters, home, progress, and card catalog in both themes. Checks covered page-width overflow, 22 px checkbox width, vertical alignment, and failed requested images. Inspected chapter and overview contact sheets in both themes and desktop beach examples. The first pass showed tall, repetitive image placeholders and text crowded by collapsed paragraphs. The revision reduced placeholder height, separated prose and tables, improved mixed Chinese/English spacing, and passed the full rerun. The first offline reload also exposed a cache lookup mismatch involving Vite's `Vary: Origin` response. The rerun passed with canonical URL matching for the public precache.

- Home at 390 px — [light](screenshots/390-light-home.png) / [dark](screenshots/390-dark-home.png)
- Beach at 390 px — [light](screenshots/390-light-beach.png) / [dark](screenshots/390-dark-beach.png)
- Beach at 1440 px — [light](screenshots/1440-light-beach.png) / [dark](screenshots/1440-dark-beach.png)
- Chapters 1–9 — [light](screenshots/390-light-chapters-1-9.jpg) / [dark](screenshots/390-dark-chapters-1-9.jpg)
- Chapters 10–18 — [light](screenshots/390-light-chapters-10-18.jpg) / [dark](screenshots/390-dark-chapters-10-18.jpg)
- Home, progress and catalog — [light](screenshots/390-light-overview.jpg) / [dark](screenshots/390-dark-overview.jpg)

## Open verification

- Complete source verification and licensed online FFVIII imagery. See [asset and data status](ASSET-AND-DATA-STATUS.md).
- Run the full WebKit suite and review its screenshots. The QA workflow installs both engines and uploads screenshots and failure traces.
- Verify interactive touch behavior on physical iOS hardware and service-worker update across two published builds. Local Chromium verified offline reload and progress retention.
- Confirm the intended Vercel project and test the deployment marked Preview before considering production promotion.
