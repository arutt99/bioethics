# ETHOS consultation engine

The engine turns a **case file** into self-contained activity pages. The engine (this folder) contains no case content. Case files live in `cases/`, and the pages built from them are published open, with no access code.

```text
cases/<case>.mjs ──build──▶ docs/activities/<case>.html
```

## Build a case

```bash
node tools/build-activity.mjs cases/mary-thompson.mjs docs/activities
```

Preview it with `npm run serve` before you push.

Inside this repository, the build writes only to `docs/activities`. It removes every key named `notes` (instructor notes) and fails if a part would contain text from a later part.

### Cases in the old guided format

Cases written before the case-file redesign (`schemaVersion: 1`) must be converted once:

```bash
node tools/migrate-case.mjs old-case.mjs cases/new-case.mjs
```

The converter turns stakeholders into people in the case file, evidence cards into records, and stages into worksheet sections. It prints a list of things to review by hand, including adding medical background items.

## The five questions

Cases follow the five questions students use in *Bedside Judgment* to work through a hard case:

1. What's being decided, and who decides?
2. What are we actually disagreeing about?
3. What reasons are being given, and what rule connects them to the conclusion?
4. What's the strongest case for the other side, and where could each argument break?
5. What should be done, what is still owed, and what would change my mind?

Use this wording exactly; it matches the book.

Write one worksheet section per question, and set `labels: { worksheet: "The five questions", section: "Question" }`. The navigation column then lists Question 1 to Question 5, with the case file above them. The case file is not a numbered step: students open it whenever a question sends them looking, most often in question 2 (is this a disagreement about a fact?) and question 4 (what fact would break this argument?). A skeleton is at the end of this file.

Earlier cases used a six-step method with the case file as step 2 (`caseFile.step: 2`). The engine still builds them, but new cases should follow the five questions. A case can use `labels` or `caseFile.step`, not both.

### The toolkit

Every case page has a **Toolkit** in the navigation column: the tools from the book's reasoning chapters (the four topics, kinds of disagreement, claim/grounds/warrant, the clear-case check, the seven moves, and so on), grouped by the five questions. It is written once, in `engine/toolkit.mjs`, and built into every page, so no case defines these tools itself. Change the instructor's "ETHOS Toolkit – Tools for the Five Questions" doc first, then the file.

- Each worksheet section shows a **Tools for this question** (or step) button that opens the matching group in a popup over the page. In a five-question case, question N opens group N. Any other section can list groups with `tools: ["q2", "q4"]`; a section with none opens the whole toolkit.
- Each tool has a level. A case shows tools up to its `toolkit` level: `1` (Miss Whitfield), `2` (Baby Elias), or `3`, the default, for every other case. `toolkit: false` leaves it out.
- The toolkit has no prompts, so it never appears in the report, the Word export, or the section counts. It is always a popup, never a page of its own (decided 2026-12-30): closing it with **Close**, Esc, or a click outside leaves students where they were, answers and all. The **Toolkit** entry in the navigation column opens the same popup with every group.

### Standard hooks for committee consults

The toolkit is a reference; these required prompts send committees into it. Every committee consult uses them, in the case's own words where the case needs to name people, and keeps its case-specific prompts beside them.

| Question | Prompt id | Standard wording |
| --- | --- | --- |
| 1 | `deciders` | Who decides each part of this decision, who should be heard without deciding, and when is it due? |
| 2 | `disagreements` | Name each disagreement in the case. Is each about a fact, a word, a rule (whether it applies, whether it's right, or which reason should win), or who decides? How would each be settled? Which missing fact, if any, would flip the decision? |
| 3 | `warrant` | Lay out [the arguments]. State each claim, its grounds, and its warrant. Add each argument's "unless": when would it stop working? |
| 4 | `breaks` | Where could each argument break: in its grounds (is a fact wrong?), in whether its rule fits this case (compare a clear case), or in similar cases (would the same reasoning hold up there)? Say what the case file shows. |
| 5 | `note.other-side` | Consult-note field "Why the other side doesn't win": name the strongest argument against your recommendation and the move you make against it. The default consult note includes it. |

The question 2 introduction is: "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by checking whether it applies, giving it backing, or weighing reasons, and who decides by finding out what the law or policy says."

### Fitting a case into 50 to 60 minutes

A consult day gives a case 50 to 60 minutes of a 75-minute session. Keep the case file to about 8 to 10 items, so a committee of four or five can split them two each and report back in about 15 minutes. Mark as required only the answers the debrief depends on. These timings are for planning only: they never appear on a student page (see below).

### Text that stays off student pages (decided 2026-12-08)

The instructor cleaned up ETHOS on 2026-12-08. Every new or edited case follows these rules:

- **No start-screen boilerplate.** The opening screen has the title and the `lead` paragraph, plus a content note under "Before you begin" where the case needs one. Don't add "Your role", "What you will produce", or "Timing" sections.
- **No reading instructions in the case file.** No "Read all three items before you start. They are short." and no "Split the items among the committee, read them, and report back." Leave `caseFile.intro` out; the engine no longer shows a default line there.
- **No timings and no lengths.** No "About 7 minutes" in a section introduction, no "(about 20 minutes)" anywhere, no "about 100 words" in a prompt label, and no `durationMinutes` on the homepage (leave it `null`). The consult note has no word count. If a section introduction held only a timing, use `introduction: []`.
- **No "what opens when" lines in an introduction.** Not "Question 2 opens once you have written your first answer." (A `reveal` block's own locked note is fine.)
- **No "Options others have considered."** The `perspectives` block, `perspectives` data, and the case's own `optionSets` for comparison are gone from the engine; the build rejects a `perspectives` block. Keep the case's options in the instructor notes for the debrief.
- **No "What this can't tell you" boxes.** Removed from every case, and the engine no longer draws them; the build rejects an item with `limits`. If a law or policy is invented for the case, say so in the instructor notes.
- **No draft or unfinished language (decided 2027-01-01).** Nothing students see may say that a case is a draft, unfinished, under review, or still needs checking: no banner, no "-draft" in `version`, no such line in an item, a prompt, or the homepage list. The build rejects `versionNote` and a version containing "draft". Open checks go in an item's `notes` or the instructor notes. Two things are fine: a document that is a draft inside the story (a draft referral, a draft consent form), and the label "(invented for this case)" on a made-up law or policy.
- Medical background items no longer carry the fixed "Plain-language background…" line; the engine dropped it.
- The homepage has no tagline under the title.

## What students see

The pages look like the working papers of a hospital ethics committee. Records are drawn as clinical charts, with label/value `rows` set out as chart fields. People are interview transcripts, medical background is a plain-language reference sheet, and policies are formal documents. The case file is a drawer of numbered manila folders, and item notes sit on a notepad page. Body text stays in a plain sans-serif. Every colour pair meets WCAG AA, and status is always written out, never shown by colour alone. The design also adapts to Windows high-contrast mode, to reduced-motion settings, and to phone screens.

A page has two areas, and students move between them freely:

- **Case file.** Numbered tiles grouped into *Records and documents*, *People involved*, *Medical background*, and *Policies, codes and law*. Students open any tile in any order; nothing is required. Each tile shows whether it has been opened. People have expandable interview questions. Every item has an optional notes box, and any notes appear at the end of the report.
- **Worksheet.** The written sections. Students can answer them in any order. The navigation column shows each section as Not started, In progress, or Complete.
- **Their own options.** In question 1, students list the real options (two to start, with Add and Remove) and write the likely consequences of each. Question 3 shows each named option again for the reasons for and against it. In question 5 they choose from their own list.

The **Report** page lists any missing required answers (each one links to its field), then shows a preview with Download and Print or save as PDF. Students can download an incomplete report; it says how many answers were missing.

Other behavior:

- **Export to Word** sits in the header, which stays at the top of the screen on every page. At any point it saves everything entered so far as a `.docx` file for uploading to the LMS. The file is named after the report (`report.filename` with `.docx`) and has a letterhead, case details, and every report section as a real Word heading. If required answers are still missing, it is marked as work in progress. The file is built in the browser, with no library or network, so the page's security policy is unchanged. The export time and case are also written to the file's custom document properties (`ETHOS exported`, `ETHOS exported (UTC)`, `ETHOS case`), which don't show on the page.
- The report and the Word export never leave work out. Any answer a case's report outline doesn't list appears at the end under "Also recorded", by section.
- Students can open the case file from any question, through the navigation column or the Back to the case file button. When they came from a question, the case file and every item offer **Return to Question N** (**Return to Step N** in a six-step case), which takes them back to the box they were last writing in. Answers are kept throughout.
- Item numbers follow release order and never change between parts, so you can say "Ana takes items 1 to 3" at a roundtable.
- In a later part, the case file keeps every earlier item and adds the new ones at the top under **New in Part 2**, with a New tag.
- Answers autosave to `localStorage` on this device, under one key per case. Parts of the same case share that key, so Part 2 picks up Part 1 answers in the same browser. If they are missing, Part 2 asks students to restate them, and the report says the answers were restated.
- **Clear my saved answers** in the footer, with a confirmation that explains what is cleared.

Not included: accounts, submission, analytics, scoring, paste blocking.

## Case file format

A case file is an ES module (`export default { ... }`) or JSON.

| Key | Contents |
| --- | --- |
| `schemaVersion` | `2` |
| `id`, `version`, `title` | Stable lowercase id; plain version number such as `"0.1"`, shown in reports (never "draft") |
| `start` | Opening screen: `heading`, `lead`, `startLabel` (default "Open the case file"), `sections[]`. Can be set per part instead |
| `labels` | Optional `{ worksheet, section }`: the worksheet's name in the navigation column and the name of one section. For the five questions: `{ worksheet: "The five questions", section: "Question" }` |
| `caseFile` | Optional `{ heading, step, navLabel }`. `heading` appears above the tiles. `step` makes the case file a numbered step (six-step cases only); `navLabel` is its name in the navigation column. Can be set per part |
| `items` | The case file: `{ id: item }`. See below |
| `worksheet` | Written sections: `[{ id, title, introduction[], blocks[], step }]`. Sections are numbered in order; `step` repeats an earlier number, for a follow-up such as a second Question 5 in a later part. Use it only on the last sections |
| `prompts` | `{ id: { type: textarea\|text\|choice\|listChoice, label, shortLabel, help, required, requiredIf: { prompt, equals }, options, restateLabel, rows } }`. `team.name` and `team.members` are added if missing. A `requiredIf` prompt appears only when its condition holds. If a student changes the choice after writing, the text stays on screen, labelled as left out of the report |
| `optionSets` | `{ name: [{ id, title, description }] }`, for `choice` prompts only |
| `report` | For a single-file case: `{ title, heading, intro[], filename, downloadLabel, sections[{ title, ids[], lists[], earlier? }] }`. `lists` names `options` blocks; each named option appears with everything written for it |
| `parts[]` | Optional. `{ id, label, file, items[], worksheet[], start, caseFile, end, report }`. Each item and each worksheet section belongs to exactly one part. `end` (`heading`, `paragraphs`, `reportHeading`, `reportIntro`, `downloadLabel`) heads the record page of a non-final part |

### Items

Every item has `kind`, `title`, and optionally `look` (how its page is drawn: `chart`, `interview`, `reference`, `document`, or `letter`; the default follows the kind), `bandLabel` (the label in the band across the top of its page), `summary` (one line on the tile), `source`, `introduction[]`, `sections[]`, `noteLabel`, `noteField: false` to remove its notes box, and `revealAfter` (see Staged reveals).

Each entry in `sections` can have `heading`, `paragraphs[]`, `items[]` (a bulleted list), `rows` (`[label, value]` pairs, shown as a table), `quote[]`, and `quoteSource`.

| `kind` | Use for | Extra fields |
| --- | --- | --- |
| `record` | The referral, charts, notes, letters, advance directives | |
| `person` | Anyone students can hear from | `role`, `questions[{ question, answer[] }]`, `questionsHeading` |
| `background` | Plain-language explanation of a condition or treatment | |
| `policy` | Professional codes, hospital policy, law | |

### Writing medical background items

Write for a student with no clinical training. Use short sentences and everyday words, and explain any term you have to use the first time it appears. Suggested sections:

1. **What it is**: one or two sentences.
2. **What it's like day to day**: for the person and for the people caring for them.
3. **What treatment can and can't do**: including the treatment at issue in the case.
4. **What usually happens over time**: the typical course and how certain anyone can be.
5. **Common misunderstandings**: the beliefs students are likely to bring with them.

Give only the medical facts students need to follow the case. Don't use a background item to settle an ethical question, for example by saying what a good decision would be. Have a clinician check every background item before release, and record who checked it and when in a `notes` key (it's removed from the built page).

```js
dementia: {
  kind: "background",
  title: "Advanced dementia",
  summary: "What the late stage looks like, and what tube feeding can and can't do.",
  sections: [
    { heading: "What it is", paragraphs: ["..."] },
    { heading: "Common misunderstandings", items: ["...", "..."] },
  ],
  notes: "Checked by [name], [date].",
},
```

### Worksheet blocks

`text`, `callout`, `list`, `quote`, `record` (label/value rows), `items` (tiles linking to case-file items, for example "New in the case file"), `concepts` (expandable explanations), `prompts`, `carryForward` (earlier-part answers, with a restate field if missing), `trajectory` (earlier answers side by side), and:

| Block | Contents |
| --- | --- |
| `options` | Students list their own options. `{ id, heading, intro[], fields[{ key, label, help }], min (default 2), max (default 6), required, addLabel, reportLabel, nameLabel, nameHelp }`. An option is a course of action someone in the case could take, such as "tell the truth" or "shade the truth". Each one has a name plus these fields. The name's help text defaults to "A course of action someone in the case could take, in a few words." Set `nameHelp` to give a case-specific example |
| `optionFields` | More fields for each named option from an `options` block, in a later section. `{ list, heading, intro[], fields[{ key, label }], required }` |
| `dissent` | The committee vote. Write just `{ type: "dissent" }`, usually in question 5. Students choose Unanimous or Not unanimous. Not unanimous opens a required **Minority view**: the dissenting position, its strongest reason, and what would change the majority's mind. Optional `heading`, `intro`, `required` |
| `consultNote` | The note the committee leaves in the chart for the clinician who asked, usually in question 5. `{ to, from, re, heading, intro, fields, required }`. `to` is the requesting clinician (for example "Dr. A. Rivera, attending"); `from` defaults to "Clinical Ethics Committee" plus the team name; `re` defaults to the case title. The default fields follow the complete recommendation: ethical question, relevant facts, recommendation, why this recommendation, why the other side doesn't win, what it still owes, and next steps and follow-up (including what would change the recommendation). A case that sets its own `fields` keeps an `other-side` field. |
| `reveal` | A staged reveal inside a section. `{ after, heading, locked, blocks[] }`. Its `blocks` (only `text`, `callout`, `list`, `quote`, `record`, or `items`) stay hidden until the prompt named by `after` has an answer; until then a note says what opens it (`locked` replaces that note) |

A `listChoice` prompt (`{ type: "listChoice", list: "<options block id>" }`) offers the student's own named options as radio buttons. A case can have one `dissent` and one `consultNote`. Both always reach the report without being listed: the consult note opens the report of its part and the final report, and the committee vote closes them. List their ids in a report section yourself (`committee.vote`, `committee.dissent`, `note.question`, and so on) to place them elsewhere.

An `options` block, its `optionFields`, and any `listChoice` from it must be in the same part, and a `listChoice` can't be carried forward. Carry forward the written defense instead. Because the option list is made in question 1 and chosen from in question 5, split a case into parts only after question 5. A two-part case runs all five questions to a provisional recommendation in Part 1. Part 2 adds the new information, asks question 4 again (does the new information break any argument?), and asks for a final recommendation in writing, with the provisional one carried forward.

Use stable prompt ids. Answers are saved by id, so renaming a label is safe but reusing an id for a different question attaches old answers to it.

#### Staged reveals

A single-file case can hold a fact back until committees have committed to a view. Give the item `revealAfter: "<prompt id>"`: it stays out of the case file (and out of the count in the navigation column) until that prompt has an answer, then appears at the top of the case file under **New in the case file** with a New tag, and screen readers hear that it has arrived. Revealed items are numbered after all the others. To show it in the worksheet at the same moment, add a `reveal` block after the prompt with an `items` block inside. Answers written after the reveal go in ordinary prompts below it; say in their help text that they follow the new item.

The material is hidden on the page, not kept secret: anyone who reads the page source can find it. For a two-part case, use `parts` instead.

### Scaffolding cases

Scaffolding cases (the reasoning chapters) are short single-file cases of three or four steps, each practicing one move. Set `labels: { worksheet: "Steps", section: "Step" }`, a `toolkit` level (1 or 2, or leave it out for the full toolkit), `tools` on each step, keep the case file to two to five items that everyone reads, and put the worked example above its prompt as a `callout` with `label: "Worked example"`. They use no `options` block, vote, or consult note; the last step asks for a short piece of writing instead.

### Case-text-only cases (trial, 2026-12-20)

A case can be just the case as its source tells it, followed by the five questions and the toolkit, with no case file to dig through. Set `items: {}`, give `caseFile` a `heading` and `navLabel` (for example "The case"), and put the source's text in `caseFile.intro`, one string per paragraph. The navigation column then shows "The case" with no item count, and the page shows the text with a button to the questions. Don't add interviews, policies, or facts beyond the source; prompts shouldn't refer to a case file. Mr. Evans and Dr. Collins (draft 0.2) is the first.

## New information

A later part adds items to the case file. It doesn't have to change anyone's mind: most of the time it's simply more to weigh, such as a new person to hear from, a document, or a changed constraint. Write the prompt so that keeping a view is as acceptable as changing it, for example: "Does the new information change your recommendation, or how you would carry it out? It's fine if it doesn't. Explain why."

## Skeleton for the five questions

```js
export default {
  schemaVersion: 2,
  id: "my-case",
  version: "0.1",
  title: "My Case",
  labels: { worksheet: "The five questions", section: "Question" },
  caseFile: { heading: "Case file" },
  items: { /* about 8 to 10: records, people, medical background, policies */ },
  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: stop dialysis, change the schedule, or try dialysis at home.",
          fields: [{ key: "consequences", label: "Likely consequences" }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: ["Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by checking whether it applies, giving it backing, or weighing reasons, and who decides by finding out what the law or policy says."],
      blocks: [{ type: "prompts", ids: ["disagreements"] }],
    },
    {
      id: "q3",
      title: "What reasons are being given, and what rule connects them to the conclusion?",
      blocks: [
        {
          type: "optionFields",
          list: "opts",
          intro: ["For each option, give the grounds (the facts offered) and the warrant (the rule that connects them to the option)."],
          fields: [{ key: "for", label: "Reasons for" }, { key: "against", label: "Reasons against" }],
        },
        { type: "prompts", ids: ["warrant"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks"] }],
    },
    {
      id: "q5",
      title: "What should be done, what is still owed, and what would change my mind?",
      introduction: ["Choose from your own options, then write the consult note. Its last four parts are the rest of question 5: why the recommendation wins, why the other side doesn't, what it still owes, and what would change it."],
      blocks: [
        { type: "prompts", ids: ["choice"] },
        { type: "dissent" },
        { type: "consultNote", to: "Dr. A. Rivera, attending physician, 4 West" },
      ],
    },
  ],
  prompts: {
    decision: { type: "textarea", label: "What exactly has to be decided, and by when?", shortLabel: "The decision", required: true },
    deciders: { type: "textarea", label: "Who decides each part of this decision, who should be heard without deciding, and when is it due?", shortLabel: "Who decides", required: true },
    "initial-view": { type: "textarea", label: "Your committee's first view, before you've opened much of the case file. It's fine if it changes.", shortLabel: "First view", required: true },
    disagreements: {
      type: "textarea",
      label: "Name each disagreement in the case. Is each about a fact, a word, a rule (whether it applies, whether it's right, or which reason should win), or who decides? How would each be settled? Which missing fact, if any, would flip the decision?",
      shortLabel: "The disagreements",
      required: true,
    },
    warrant: {
      type: "textarea",
      label: "Lay out the argument for each side. State each claim, its grounds, and its warrant. If a warrant is unstated, put it in words its holder would recognize as their own. Add each argument's \"unless\": when would it stop working?",
      shortLabel: "Claim, grounds, and warrant",
      required: true,
    },
    strongest: { type: "textarea", label: "State the strongest case for the position your committee is leaning against.", shortLabel: "Strongest case for the other side", required: true },
    breaks: {
      type: "textarea",
      label: "Where could each argument break: in its grounds (is a fact wrong?), in whether its rule fits this case (compare a clear case), or in similar cases (would the same reasoning hold up there)? Say what the case file shows.",
      shortLabel: "Where each argument breaks",
      required: true,
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
  },
  report: {
    title: "Consultation report",
    filename: "my-case-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements"] },
      { title: "3. Reasons and warrants", ids: ["warrant"] },
      { title: "4. The other side", ids: ["strongest", "breaks"] },
      { title: "5. Recommendation", ids: ["choice"] },
    ],
  },
};
```

For a two-part case, Part 1 holds all five sections and ends with the provisional recommendation. Part 2 adds the new items, then a section with `step: 4` that asks whether the new information breaks any argument, and a section with `step: 5` that carries the provisional recommendation forward (`carryForward`) and asks for the final one in writing. Ask in a way that makes keeping a view as acceptable as changing it.
