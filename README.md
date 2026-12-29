# Leather BD — চামড়া গাইড

Offline bilingual (EN/বাংলা) guide to leather in Bangladesh — Muse Project Factory run #779.

**Live:** https://fahad3235.github.io/leather-bd/ · **Repo:** https://github.com/fahad3235/leather-bd

## Problem
Leather is one of Bangladesh's oldest export industries, yet buyers still get caught by
"genuine leather" labels, bonded-leather flakes, and oz/mm thickness confusion — and the
Hazaribagh → Savar story is usually told without dates or sources.

## Features
- **Guide** — 8 source-labelled fact cards: RP Saha's 1940s Narayanganj tannery, Hazaribagh
  (190 of ~220 units on 60 acres), the April 2017 forced move to Savar, the Savar estate's
  Tk 175.75 crore plan vs Tk 1,015.56 crore final cost, FY2025-26 exports of $1.23 billion
  (EPB via bdnews24), record vs later years kept apart, the wet-blue ban and crust share,
  and LWG certification as the premium-market gate (dated count, flagged as such).
- **Grades** — 8 searchable/filterable cards (full-grain, top-grain, corrected, split/suede,
  nubuck, bonded, vegetable-tanned, chrome-tanned) with favourites.
- **Planner** — leather area needed (pieces × size + cutting waste → sq ft/m² and hides at
  your usable-hide figure), thickness converter (1 oz = 1/64 inch = 0.397 mm), and material
  cost at your own price per sq ft. No live prices anywhere.
- **Care** — 6-item persisted checklist (drying, conditioning, suede, storage in Dhaka
  humidity, buyer's edge/grain check, tannery-waste safety).
- **Log** — buy/use/sell/care entries in sq ft, localStorage only, future dates rejected,
  JSON export / strict import / typed-DELETE erase. Ships empty.
- **Quiz** — 8 bilingual questions with explanations and persisted best score.
- EN/বাংলা toggle persisted, Bengali digits, zero network requests, 390px mobile layout.

## Stack
Vanilla HTML/CSS/JS, no dependencies, no build step. `js/core.js` holds data + pure logic
(also loadable in Node for tests); `js/app.js` is the UI.

## Prerequisites
Any modern browser. Node.js only for running the tests.

## Install / run
```bash
git clone https://github.com/fahad3235/leather-bd.git
cd leather-bd
# open index.html directly, or:
python3 -m http.server 8000
```

## Testing
```bash
node tests/run-tests.js   # 47 unit tests
node tests/smoke.mjs      # 54 headless-Chromium checks @1280 + @390 (needs Playwright chromium_headless_shell cache)
```
See `TEST_RESULTS.md` for the recorded run.

## Environment
No environment variables, no secrets, no network calls. All state is in `localStorage`
(keys prefixed `leather-bd-`).

## Deployment
GitHub Pages, `main` branch, root folder. Push to `main` and Pages redeploys.

## Limitations
- Export and cost figures are dated snapshots (labelled in-app), not live data.
- The LWG-certified tannery count comes from a dated report and is flagged for re-verification.
- Planner outputs are estimates from user inputs (waste %, usable hide area, price);
  real hides vary in shape and usable area.
- Thickness "typical use" bands are workshop guidance, not a standard.

## Sources (checked 2026-12-29)
The Daily Star industry history; Banglapedia; Leather International tannery-crisis analysis;
IMED evaluation via The Business Standard; EPB data via bdnews24; SANEM 2026 policy study;
standard leather-grade/tannage references (full/top/corrected/split/bonded, veg vs chrome).

## Status
Run #779 (2026-12-29, 10:00 slot). Built, tested, published — see the factory ledger for
the verified status of this run.
