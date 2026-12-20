// Mr. Evans and Dr. Collins: a first-year resident is about to get consent for a procedure
// she has never done. Should she tell him it will be her first?
//
// Chapter 6, Informed Consent. Draft 0.2 (2026-12-20) is a trial of a simpler format, at the
// instructor's request: the case exactly as the source gives it, then the five questions with
// the toolkit. No case-file items, interviews, policies, or facts beyond the source. The text is
// Part I of "(Informed Consent) Mr. Evans and Dr. Collins"; Parts II and III (the disclosure
// standards and the residents' report) stay in the book.
//
// Draft 0.1 had a ten-item case file, drafted interviews, an invented consent policy, and a
// separate focus case (cases/evans-collins-focus.mjs, now removed). Both are in Git history and
// in the instructor's Drive drafts ("ETHOS Case Draft – Ch06" and "ETHOS Focus Case Draft – Ch06"),
// where the supervision versions and other drafted facts stay available for class discussion.
//
// Build: node tools/build-activity.mjs cases/evans-collins.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "evans-collins",
  version: "0.2-draft",
  title: "Mr. Evans and Dr. Collins",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Mr. Evans and Dr. Collins",
    lead: "A first-year resident is about to get a patient's consent for a procedure she has watched several times but never performed.",
    startLabel: "Read the case",
  },

  caseFile: {
    heading: "The case",
    navLabel: "The case",
    intro: [
      "Fifty-seven-year-old Mr. Evans arrives at the Emergency Department of a large teaching hospital complaining of chest pain, cough, and shortness of breath. Chest x-rays are obtained, and they reveal a large pleural effusion (a buildup of fluid between the layers of tissue that line the lungs and the chest cavity). Mr. Evans is admitted to the hospital and is assigned to a general internal medicine inpatient team. The team concludes that a thoracentesis (removal of accumulated pleural fluid with a needle inserted between the ribs) should be done to allow Mr. Evans's lungs to expand more freely, making breathing easier, and to obtain a fluid sample for testing. The senior resident asks Dr. Collins, the first-year resident on the team, to perform the thoracentesis, and she agrees. Dr. Collins has observed this procedure on multiple occasions, but she has never performed a thoracentesis before.",
      "In obtaining Mr. Evans's consent, do you think she should inform him that this will be the first time she has performed this procedure? Does the fact that it's a teaching hospital matter? (Note: You may need to look up the difference between a teaching hospital and a community hospital to provide an informed answer to this question.)",
    ],
  },

  items: {},

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the first two that come to mind."],
      blocks: [
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          fields: [{ key: "consequences", label: "Likely consequences", help: "For everyone affected." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by checking whether it applies, giving it backing, or weighing reasons, and who decides by finding out what the law or policy says.",
      ],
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
          fields: [
            { key: "for", label: "Reasons for" },
            { key: "against", label: "Reasons against" },
          ],
        },
        { type: "prompts", ids: ["warrant"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "rule-right"] }],
    },
    {
      id: "q5",
      title: "What should be done, what is still owed, and what would change my mind?",
      introduction: [
        "Choose from your own options, then write the consult note. Its last parts are the rest of question 5: why the recommendation wins, why the other side doesn't, whether the rule it turns on holds up, what it still owes, and what would change it.",
      ],
      blocks: [
        { type: "prompts", ids: ["choice"] },
        { type: "dissent" },
        {
          type: "consultNote",
          to: "Dr. Collins, first-year resident, general internal medicine",
          fields: [
            { key: "question", label: "Ethical question", help: "One sentence." },
            { key: "facts", label: "Relevant facts", help: "Only the facts the recommendation depends on." },
            { key: "recommendation", label: "Recommendation", help: "What the committee recommends, in plain words." },
            {
              key: "reasons",
              label: "Why this recommendation",
              help: "The main reasons, ideally ones the people it goes against could recognize.",
            },
            {
              key: "other-side",
              label: "Why the other side doesn't win",
              help: "Name the strongest argument against your recommendation and the move you make against it: refute, undercut, distinguish, qualify, outweigh, accommodate, or concede.",
            },
            {
              key: "rule",
              label: "Whether the rule holds up",
              help: "The rule the recommendation turns on, such as a disclosure standard, and whether it is right as written.",
            },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes the people it goes against." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, and what would change the recommendation." },
          ],
        },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "What exactly has to be decided, and by when?",
      shortLabel: "The decision",
      required: true,
    },
    deciders: { type: "textarea", label: "Who decides each part of this decision, who should be heard without deciding, and when is it due?", shortLabel: "Who decides", required: true },
    "initial-view": {
      type: "textarea",
      label: "Your committee's first view. It's fine if it changes.",
      shortLabel: "First view",
      required: true,
    },
    disagreements: {
      type: "textarea",
      label: "Name each disagreement in the case. Is each about a fact, a word, a rule (whether it applies, whether it's right, or which reason should win), or who decides? How would each be settled? Which missing fact, if any, would flip the decision?",
      shortLabel: "The disagreements",
      required: true,
    },
    warrant: {
      type: "textarea",
      label:
        "Lay out the strongest argument for telling Mr. Evans it will be her first and the strongest argument against. State each claim, its grounds, and its warrant. If a warrant is unstated, put it in words its holder would recognize as their own. Add each argument's \"unless\": when would it stop working?",
      shortLabel: "Claim, grounds, and warrant",
      required: true,
      rows: 7,
    },
    strongest: {
      type: "textarea",
      label: "State the strongest case for the position your committee is leaning against.",
      shortLabel: "Strongest case for the other side",
      required: true,
    },
    breaks: {
      type: "textarea",
      label: "Where could each argument break: in its grounds (is a fact wrong?), in whether its rule fits this case (compare a clear case), or in similar cases (would the same reasoning hold up there)? Say what the case shows.",
      shortLabel: "Where each argument breaks",
      required: true,
    },
    "rule-right": {
      type: "textarea",
      label: "Is the rule right? Which disclosure standard should apply here, and why? Would your recommendation change under a different standard?",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
      notes: "Kept from draft 0.1 at medium depth (Writing Guide, Questioning the Rules), shortened so it names no standard; students bring the standards from the chapter. Review.",
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Mr. Evans and Dr. Collins",
    filename: "evans-collins-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements"] },
      { title: "3. Reasons and warrants", ids: ["warrant"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice"] },
    ],
  },
};
