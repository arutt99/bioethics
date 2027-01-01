# ETHOS course website

Static GitHub Pages site (published from `main` → `/docs`) that lists ETHOS bioethics activities. Each activity is an open HTML page built by the engine from a case file in `cases/`; students don't need a code. Instructor workflow: `README.md`. Case-file format: `engine/README.md`. (`planning/ETHOS_GitHub_Pages_Build_Brief.md` is the original brief, written for encrypted pages; access codes were dropped and the private repository `arutt99/ethos-private` retired on 2026-12-05.)

## Hard rules

- This repository is public, and its history is permanent. Case files live in `cases/`, and their `notes` keys are public there too (the build strips them only from the published page). Keep teaching notes, debriefs, and answer keys in the instructor's Google Docs, not in a case file. Never commit the instructor's source documents.
- Don't invent clinical facts, policies, or stakeholder testimony. Restate the instructor's source. When a case needs more (medical background, law, codes), draft it and say so in the item's `notes` so the instructor can review it.
- After changing a case file, rebuild its page (`node tools/build-activity.mjs cases/<case>.mjs docs/activities`) and commit the case file and the page together.
- Everything in `docs/activities/*.html` must be an engine-built case with its Content-Security-Policy. `npm run check` enforces this.
- Keep the homepage buildless: plain HTML, CSS, and JavaScript. No framework.
- Use relative links only; the site is served under `/bioethics/`.
- Insert settings text with `textContent`, never `innerHTML`.
- Keep the Content-Security-Policy `<meta>` tags in `docs/index.html` and `engine/template.html`. Don't loosen them (no external hosts, no `connect-src`) without the instructor's say-so.
- Student pages carry no timings, word counts, start-screen "Your role / What you will produce / Timing" sections, "read all items first" or "split the items" lines, "What this can't tell you" boxes, "Options others have considered" comparisons, homepage tagline, or any language saying a case is a draft, unfinished, or still needs checking (decided 2027-01-01). See "Text that stays off student pages" in `engine/README.md` (decided 2026-12-08).
- Out of scope for v1: accounts, dashboards, analytics, grading, central submissions, paid services.

## Commands

- `npm run check`: validate settings and the published activity pages
- `npm run serve`: preview at http://localhost:8000/
- `node tools/build-activity.mjs cases/<case>.mjs docs/activities`: build and publish a case
