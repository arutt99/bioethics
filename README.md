# ETHOS Bioethics Activities

A static course website for interactive ETHOS bioethics activities, hosted free on GitHub Pages.

- Students browse the activity list without an account.
- Each activity is an open HTML page built from a case file. Students don't need a code.
- You (the instructor) control what's listed by editing one file: `docs/data/activities.json`.

The full requirements are in [`planning/ETHOS_GitHub_Pages_Build_Brief.md`](planning/ETHOS_GitHub_Pages_Build_Brief.md). The case-design guide is [`planning/ETHOS_Bioethics_Simulator_Design_and_Iteration_Manual.docx`](planning/ETHOS_Bioethics_Simulator_Design_and_Iteration_Manual.docx).

## Repository layout

```text
docs/                      ← published by GitHub Pages
  index.html               homepage
  .nojekyll                serve files as-is
  assets/
    styles.css
    validate.js            settings rules (used by the homepage and the local check)
    app.js                 builds the activity list
  data/
    activities.json        the activity list you edit
  activities/
    *.html                 pages built by tools/build-activity.mjs
cases/                     case files (.mjs), one per case, in the engine's format
engine/                    reusable case-file consultation engine (no case content)
planning/                  design manual and build brief (not published to the site)
.githooks/pre-commit       runs npm run check before each commit
tools/
  build-activity.mjs       builds activity pages from a case file
  migrate-case.mjs         converts an old guided-format case to the case-file format
  check.mjs                pre-publish check (npm run check)
package.json               npm scripts (no dependencies)
```

## The one rule

**This repository is public, and anything committed stays in its history even after you delete it.** Case files live in `cases/`, so anyone can read them, including their `notes` keys (the build strips notes only from the published page). Keep teaching notes, debriefs, and answer keys in your Google Docs, and keep your source documents out of the repository.

## One-time setup

### On GitHub

1. Merge the setup branch into `main`.
2. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/docs**, and save.
3. Wait for the deployment to finish (up to about 10 minutes). Check progress under the **Actions** tab. Your course link will be `https://arutt99.github.io/bioethics/`.
4. On the same Pages screen, tick **Enforce HTTPS** once it becomes available.
5. Only you should have write access. Check **Settings → Collaborators**.
6. Turn on two-factor authentication for your GitHub account (**your profile picture → Settings → Password and authentication**). Anyone who gets into your account could change what students see on this site, so this is the most important protection.
7. Under **Settings → Code security**, turn on **Dependabot alerts**.

### On your computer

You need [Node.js](https://nodejs.org/) (version 18 or newer) and Git. Clone the repository, then turn on the pre-commit check:

```bash
npm ci
```

This sets up `.githooks/pre-commit`, which runs `npm run check` before each commit.

## Add an activity

1. Write or update the case file in `cases/` (see [`engine/README.md`](engine/README.md) for the format). Name it with lowercase letters, numbers, and hyphens, such as `mary-thompson.mjs`. Its `id` becomes the page's web address.
2. Build it straight into the site:

   ```bash
   node tools/build-activity.mjs cases/mary-thompson.mjs docs/activities
   ```

   Preview it with `npm run serve` before you push. A built page goes live when it reaches `main`.
3. Add an entry to `docs/data/activities.json` (see below).
4. Run the check, then preview the site locally:

   ```bash
   npm run check
   ```

   ```bash
   npm run serve
   ```

   Open <http://localhost:8000/> and open the activity.
5. Commit and push to `main`. Wait for the Pages deployment to finish, then open the live activity.

**Supporting files.** Prefer self-contained activities. `npm run check` lists any supporting files you publish.

### Cases released in parts

A case split into parts produces one file per part. Each part's case file keeps the earlier items and adds its own, marked New. List each part in `activities.json`. To hold a later part back, set its `status` to `coming-soon` (or `hidden`) and change it to `available` when you want the new information to arrive. Remember that a status changes only the homepage: anyone who guesses the page's address can open it, so don't publish a later part's file until you're ready for students to see it.

Students can save their work at any point with **Export to Word** in the case header. It downloads a `.docx` file of everything entered so far, ready to upload to the LMS.

Each exported file records when it was exported, in its document properties rather than on the page. In Word, open File > Info > Properties > Advanced Properties > Custom to see **ETHOS exported** (local date, time, and time zone), **ETHOS exported (UTC)**, and **ETHOS case**. Re-saving in Word keeps these. They come from the student's computer clock and can be edited by someone who knows where to look, so treat them as a check, not proof. Converting the file to a Google Doc drops them.

Answers carry from Part 1 to Part 2 only in the same browser on the same device. Otherwise, students restate their provisional recommendation from their downloaded Part 1 record. Ask students to submit both the Part 1 record and the final report.

## Edit the activity list

Each entry in `docs/data/activities.json` looks like this:

```json
{
  "id": "consultation-01",
  "title": "Bioethics Consultation",
  "topic": "Ethical Reasoning",
  "week": 1,
  "description": "Work through a consultation and explain your recommendation.",
  "durationMinutes": null,
  "status": "available",
  "order": 1,
  "path": "activities/consultation-01.html"
}
```

| Field | Rules |
| --- | --- |
| `id` | Unique; lowercase letters, numbers, hyphens. |
| `title` | Required. |
| `topic`, `description` | Text, or `null`. |
| `week` | Whole number or `null`. Activities are grouped by week when set, otherwise by topic. |
| `durationMinutes` | Leave `null`. Timings aren't shown to students (decided 2026-12-08), and the homepage no longer displays this field. |
| `order` | Number; lower appears first. |
| `path` | `activities/<name>.html`, or `null` if nothing is published yet. |
| `status` | See below. |

| `status` | On the homepage | What it means |
| --- | --- | --- |
| `available` | Folder with **Open case** | Students can open it. |
| `coming-soon` | Folder with a **Coming soon** stamp, no link | Display only. |
| `hidden` | Not shown | Display only. |

`coming-soon` and `hidden` only change the homepage. A file in `docs/activities/` can still be opened by anyone who knows its address.

The list currently holds one case, *Mary and Dr. Thompson* (version 0.2). The older locked pages (the Nurse case and the demonstration activity) were removed on 2026-12-05.

## Replace an activity

Edit the case file, build it again into `docs/activities` (the same `id` keeps links working), check, commit, and push. Test the live page.

## What the site does and doesn't do

Cases are open: anyone with the site's address can read every published case. Nothing is collected centrally. Student work stays in the browser and leaves it only through the case's own Export to Word or report download.

### Security settings built into the site

- **Content Security Policy.** Every page carries a policy in a `<meta>` tag, because GitHub Pages can't send security headers. The homepage may load only this site's own files. Activity pages may run only their own inline code, so an activity can't fetch anything or send student answers anywhere. As a result, activities must be self-contained: images must be embedded (`data:` URLs) or placed next to the page, and nothing can load from other websites. `npm run check` fails if a page loses its policy.
- **No referrer.** Pages tell the browser not to pass their address to other sites.
- **Pre-publish checks** run on your computer before each commit and on GitHub on every push. They fail if a page in `docs/activities/` wasn't built by the engine or lacks its policy, or if any page other than the homepage is published.
- **Pinned actions.** The GitHub Actions in the check workflow are pinned to exact commits. Dependabot proposes updates to them as pull requests for you to review.

### Opening student reports

A downloaded report is an ordinary HTML file, and a student can edit it before submitting. Treat submitted `.html` files like any web page from an unknown source: open them in a web browser, and don't trust links inside them. If you'd rather avoid this, ask students to submit the **Print or save as PDF** version instead.

## Automated check

`.github/workflows/check.yml` runs `npm run check` on every push and pull request. It fails if `activities.json` is broken, a listed activity file is missing, any page in `docs/activities/` isn't an engine-built case with its security policy, or any other page is published. The same check runs before each commit on your computer.
