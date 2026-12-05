# ETHOS course website

Static GitHub Pages site (published from `main` → `/docs`) that lists ETHOS bioethics activities. Each activity is an open HTML page built by the engine from a case file; students don't need a code. Case files stay in the private repository `arutt99/ethos-private`. Instructor workflow: `README.md`. (`planning/ETHOS_GitHub_Pages_Build_Brief.md` is the original brief, written for encrypted pages; the access codes were dropped on 2026-12-05.)

## Hard rules

- Publish only pages built with `tools/build-activity.mjs`, which strips instructor notes. Never commit case files (`.mjs`), instructor notes, or source documents here. History is public and permanent.
- Everything in `docs/activities/*.html` must be an engine-built case with its Content-Security-Policy. `npm run check` enforces this.
- Keep the homepage buildless: plain HTML, CSS, and JavaScript. No framework.
- Use relative links only; the site is served under `/bioethics/`.
- Insert settings text with `textContent`, never `innerHTML`.
- Keep the Content-Security-Policy `<meta>` tags in `docs/index.html` and `engine/template.html`. Don't loosen them (no external hosts, no `connect-src`) without the instructor's say-so.
- Out of scope for v1: accounts, dashboards, analytics, grading, central submissions, paid services.

## Commands

- `npm run check`: validate settings and the published activity pages
- `npm run serve`: preview at http://localhost:8000/
- `node tools/build-activity.mjs ../ethos-private/cases/<case>.mjs docs/activities`: publish a case
