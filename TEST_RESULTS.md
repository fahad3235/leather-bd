# Test results — leather-bd (run #779)

Date: 2026-12-29 (Asia/Dhaka)

## Unit tests
`node tests/run-tests.js` — **47/47 passed**, first run.
Covers: data shape (8 facts / 8 grades / 6 care / 8 quiz, all bilingual), quiz scoring,
area planner (10×30×20 cm + 20% waste = 7.75 sq ft, hides ceiling), thickness
(8 oz = 3.175 mm both ways), cost (7 sq ft × Tk 300 = Tk 2,100, Tk 210/piece),
log validation (future/impossible dates, bad kind, note truncation), strict import,
Bengali digits/formatting, and rejection paths for every calculator.

## Headless-Chromium smoke
`node tests/smoke.mjs` — **54/54 passed** (27 checks @1280px + 27 @390px, raw CDP,
Playwright `chromium_headless_shell`, `file://`).
Covers: title, 6 tabs, 8 fact cards, export stat, no horizontal overflow (EN + বাংলা),
grades filter/search (incl. বাংলা "বন্ডেড" → 1) and empty state, favourite persistence,
planner outputs (7.75 sq ft, 3.18 mm, Tk 2,100) and invalid-input rejection,
care persistence, log add/future-reject/export, quiz 8/8, বাংলা UI toggle,
zero http(s) network requests, zero page errors.

## Repairs
1 test-side fix: the "bangla visible" check looked for চামড়া in body text, but in EN mode
that word is only in the document title; the check now looks for the বাংলা language button.
0 app-logic bugs.
