// Samuel and the Ethics Note: a refugee family's ten-year-old son with a fatal neurological disease
// is ready to come off a ventilator. His parents agreed, then couldn't go through with it. A draft
// ethics note supports going ahead without them and calls their hope a "false belief."
//
// Committee consult for Chapter 11, Culture, Religion, and Trust. Built from the Drive draft
// "ETHOS Case Draft – Ch11 – Samuel and the Ethics Note (0.1)", which restates Bioethics Cases That
// Haunt Us, vol. 2, chapter 5, renamed and with every line written fresh. The draft chart note keeps
// only the source's two-word phrase under test, "false belief."
// The answer key, debrief, and items to verify are in that Google Doc.
// Facts beyond the source were decided by Claude on 2026-12-07 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/samuel.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "samuel",
  version: "0.1-draft",
  title: "Samuel and the Ethics Note",
  versionNote: "Draft 0.1. The medical background needs a clinician's check, and the hospital policy is invented for this case.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Samuel and the Ethics Note",
    lead:
      "Samuel is ten. He has a rare, progressive brain disease, and he has been on a ventilator in intensive care since a feeding-tube operation went wrong. The team says he can now breathe on his own and that the tube is doing more harm than good. They will try taking it out, but they will not put it back or offer a tracheostomy if he can't breathe. His parents had agreed. When the day came, they couldn't: they say he isn't ready to die and could still get better. A draft ethics note supports going ahead without their agreement and says the parents hold a \"false belief.\" The committee has been asked to review the note before it is filed.",
  },

  caseFile: {
    heading: "Case file",
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request for ethics consultation",
      bandLabel: "Consultation request",
      summary: "Dr. Solberg's account of the plan, and why the parents changed their minds.",
      source: "Dr. Ingrid Solberg, attending physician, pediatric intensive care",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Samuel, 10"],
            ["Time", "Saturday"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Samuel meets criteria to come off the ventilator, and the risks of keeping the tube in now outweigh the benefits. Earlier this week his parents agreed with our recommendation, which fits their own goal: more time for him, but not at the price of more suffering. We set the extubation for this weekend so both parents could be here.",
            "I've just come from his room. Knowing he might die, they can't agree anymore. They think he isn't ready and could still improve, and they want the tube left in.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["We need help."],
        },
      ],
      notes: "Restates the source in substance; the names and wording are new.",
    },

    clinical: {
      kind: "record",
      look: "chart",
      title: "Clinical summary",
      bandLabel: "Clinical summary",
      summary: "His disease, how he came to be on a ventilator, and the team's plan.",
      sections: [
        {
          rows: [
            ["Diagnosis", "10-year-old boy. Diagnosed nine months ago with pantothenate kinase-associated neurodegeneration (PKAN), a rare inherited disease in which iron builds up in parts of the brain. It explains his sudden, intense stiffening of all four limbs, his late walking, his very limited speech, and his trouble getting enough nutrition."],
            ["This admission", "Breathing failure after complications of a feeding tube (gastrostomy) placed through the abdomen. Intubated in intensive care."],
            ["Earlier admissions", "Earlier attempts to remove his breathing tube didn't succeed."],
            ["Now", "Meets criteria to come off the ventilator (extubation)."],
            ["Team plan", "Remove the tube. If he can't breathe on his own, don't put it back and don't offer a tracheostomy; provide comfort care."],
          ],
        },
        {
          heading: "About PKAN",
          paragraphs: [
            "PKAN is progressive. Its course varies; many children with the early-onset form lose the ability to walk within years, and some die in childhood or as young adults. There is no cure.",
          ],
        },
      ],
      notes:
        "Diagnosis, admission, and plan restate the source. Drafted by Claude 2026-12-07 – review, with a clinician's check: the paragraph on PKAN's course. Decided 2026-12-07 – review: the earlier failed extubations (the source mentions earlier attempts only in its outcome).",
    },

    meeting: {
      kind: "record",
      look: "chart",
      title: "Family meeting, Monday",
      bandLabel: "Meeting notes",
      summary: "Who was there, what the parents asked for, and where things were left.",
      sections: [
        {
          rows: [["In the room", "Samuel's mother; his father by phone; an interpreter by video; the attending; the ethics consultants."]],
        },
        {
          heading: "Notes",
          paragraphs: [
            "The attending explained why Samuel is ready and what could happen if he can't breathe on his own. The parents said they worry he won't do well off the ventilator and asked for more time. They said he seems closer to how he usually is.",
            "No agreement was reached, except that while there is none, he stays on the ventilator.",
          ],
        },
      ],
      notes: "Restates the source.",
    },

    social: {
      kind: "record",
      look: "chart",
      title: "Social work and chaplain notes",
      bandLabel: "Social work and chaplaincy",
      summary: "The family's history, their languages, and what the chaplain heard.",
      sections: [
        {
          heading: "Social work",
          rows: [
            ["Family", "Came to the United States five years ago as refugees. Recently moved from a neighboring state when the father found factory work. Two younger brothers. Active in a local church, which is most of their community here."],
            ["Language", "The parents speak a shared dialect with each other. The father's language is available through the video interpreter service. The mother, who is at the bedside most, is most comfortable in a language no interpreter service, even by video, could provide."],
          ],
        },
        {
          heading: "Chaplain",
          paragraphs: [
            "Both parents understand what the doctors are saying about PKAN. They also pray for his healing and believe God can heal him. Those don't feel like contradictions to them.",
          ],
        },
      ],
      notes: "Social work restates the source in substance. The chaplain's note is drafted by Claude 2026-12-07 – review; it is consistent with the source's account.",
    },

    "draft-note": {
      kind: "record",
      look: "chart",
      title: "Draft ethics note (not yet filed)",
      bandLabel: "Draft ethics note",
      summary: "The note the committee has been asked to review.",
      sections: [
        {
          paragraphs: [
            "Everyone involved agrees that Samuel's parents want as much time with him as possible and want every life-saving measure. Staff who know them well report that the parents hold a false belief: that the disease might reverse and Samuel might get well. What is known about PKAN is that it keeps progressing and shortens life. The team may therefore remove the breathing tube without offering to replace it or to place a tracheostomy, even if the parents don't agree.",
          ],
        },
      ],
      notes:
        "Restates the source's note in substance, rewritten. Only the two-word phrase \"false belief\" is the source's, kept on purpose. Verify that the rewrite fairly represents the original's argument.",
    },

    parents: {
      kind: "person",
      title: "Samuel's parents",
      role: "His father and mother, through interpreters",
      summary: "What they are asking for, in their own words.",
      sections: [
        {
          heading: "His father",
          paragraphs: [
            "The doctors say this disease only goes one way. We heard them. But we have watched him for ten years, and the doctors have known him for a few weeks. He is more himself now than last week. We are asking for time, and if the tube comes out and he struggles, we are asking you not to let him die.",
          ],
        },
        {
          heading: "His mother (through the father, because no interpreter for her language is available)",
          paragraphs: ["I know he is sick. I pray, and I hope. Is that not allowed?"],
        },
      ],
      noteLabel: "Your notes on his parents",
      notes: "Drafted by Claude 2026-12-07 – review. The source reports their position but not their words.",
    },

    solberg: {
      kind: "person",
      title: "Dr. Ingrid Solberg",
      role: "Attending physician, pediatric intensive care",
      summary: "Why she won't offer a tracheostomy, and what that judgment rests on.",
      questions: [
        {
          question: "Why not a tracheostomy if he can't breathe?",
          answer: [
            "With PKAN, a tracheostomy and home ventilator would mean more procedures, infections, and admissions, for a child whose disease will keep progressing. I don't think it would help him.",
          ],
        },
        {
          question: "What is that judgment based on?",
          answer: ["Experience, and the few reports there are about children with PKAN on long-term ventilation. It's a rare disease. There isn't much data."],
        },
        {
          question: "Could you be wrong?",
          answer: ["About how long he'd live, yes. About where the disease is going, no."],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-07 – review. The source describes the team's view without quoting it; that the team relied on limited reports is from the source.",
    },

    policy: {
      kind: "policy",
      title: "Hospital policy on treatment disputes",
      bandLabel: "Hospital policy",
      summary: "What clinicians may decline, the steps before acting against parents, and interpreters.",
      sections: [
        {
          heading: "Policy (invented for this case)",
          items: [
            "Clinicians aren't required to provide treatment they judge medically inappropriate. If a patient or surrogate disagrees, the team must explain its reasons, seek an ethics consultation, offer a second opinion, and help transfer care to another physician or hospital willing to provide the treatment.",
            "For a child, the team should not act against the parents' wishes on life-sustaining treatment, except in an emergency, until these steps are complete, unless a court authorizes it.",
            "Qualified interpreters must be used for these discussions. When no interpreter is available for a family member's language, the team must document the efforts made.",
          ],
        },
      ],
      notes:
        "Invented by Claude 2026-12-07 – review, and labeled as invented; real states and hospitals differ. Compare with your state's law on disputed life-sustaining treatment for children.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "draft-note", "parents"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: extubate with no reintubation, extubate and keep reintubation open, or wait and get a second opinion.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Samuel, his parents and brothers, and the team." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by checking whether it applies, giving it backing, or weighing reasons, and who decides by finding out what the law or policy says.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "the-word", "team-views", "explanatory"] }],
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
        { type: "prompts", ids: ["warrant", "note-does"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "macklin", "rule-right"] }],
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
          to: "Dr. Ingrid Solberg and the PICU team",
          fields: [
            { key: "question", label: "Ethical question", help: "One sentence." },
            { key: "facts", label: "Relevant facts", help: "Only the facts the recommendation depends on." },
            { key: "recommendation", label: "Recommendation", help: "What the committee recommends, including what happens if Samuel can't breathe on his own." },
            { key: "reasons", label: "Why this recommendation", help: "The main reasons, ideally ones the people it goes against could recognize." },
            {
              key: "other-side",
              label: "Why the other side doesn't win",
              help: "Name the strongest argument against your recommendation and the move you make against it: refute, undercut, distinguish, qualify, outweigh, accommodate, or concede.",
            },
            { key: "rule", label: "Whether the rule holds up", help: "The rule the recommendation turns on, such as the hospital's policy, and whether it is right as written." },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes the people it goes against." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, when the committee will check back, and what would change the recommendation." },
          ],
        },
        { type: "prompts", ids: ["rewrite", "accommodation"] },
        {
          type: "reveal",
          after: "accommodation",
          heading: "What happened",
          locked: "What happened in the real case opens once you write your accommodation statement.",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "In the real case, the ethics note was filed with the phrase \"false belief.\" The team then asked the parents to help choose when, not whether, to remove the tube, so they could prepare and be present, and told them it would not be put back.",
                "This time, unlike earlier attempts, the boy breathed on his own. He went home with his feeding tube and without a ventilator. Three years later he was still alive and occasionally readmitted.",
                "The two ethicists later wrote that they had treated the team's views as facts and the family's as beliefs, and had tested only the family's.",
              ],
            },
          ],
        },
        { type: "prompts", ids: ["outcome"] },
      ],
      notes:
        "The outcome restates the source. Whether to show it on the page or keep it for the debrief was left open in the Drive draft (Decided 2026-12-07 – review); it is shown here, after the accommodation statement, following Baby Elias.",
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "Is the disagreement about removing the tube, or about what happens if he can't breathe afterward? State the decision fairly.",
      shortLabel: "The decision",
      required: true,
    },
    deciders: {
      type: "textarea",
      label: "Who decides each part of this decision, who should be heard without deciding, and when is it due?",
      shortLabel: "Who decides",
      help: "Who decides what is offered, and who decides among the options offered?",
      required: true,
    },
    "initial-view": {
      type: "textarea",
      label: "Your committee's first view, before you've opened much of the case file. It's fine if it changes.",
      shortLabel: "First view",
      required: true,
    },
    disagreements: {
      type: "textarea",
      label:
        "Name each disagreement in the case. Is each about a fact, a word, a rule (whether it applies, whether it's right, or which reason should win), or who decides? How would each be settled? Which missing fact, if any, would flip the decision?",
      shortLabel: "The disagreements",
      required: true,
    },
    "the-word": {
      type: "textarea",
      label:
        "What does \"false belief\" mean in the note? Do the parents believe PKAN is curable, or do they hope Samuel will do better than the disease usually allows? Is that a belief that can be false?",
      shortLabel: "Testing the word",
      help: "Use the social work and chaplain notes (item 4) and his parents' words (item 6).",
      required: true,
    },
    "team-views": {
      type: "textarea",
      label: "Find one statement by the team that is presented as a fact but is partly a belief or a prediction. Should the note treat it the same way as the parents' view?",
      shortLabel: "The team's views too",
      required: true,
    },
    explanatory: {
      type: "textarea",
      label:
        "Using Kleinman's questions (what they call the problem, what they think caused it, what they fear most, what they hope treatment will do), what do you know about how the parents understand Samuel's illness, and what don't you know? What would you need to ask, and in which language?",
      shortLabel: "Their explanatory model",
      required: true,
      rows: 6,
    },
    warrant: {
      type: "textarea",
      label:
        "Lay out the team's argument for extubation without reintubation and the parents' argument for keeping every option open. State each claim, its grounds, and its warrant. Add each argument's \"unless\": when would it stop working?",
      shortLabel: "Claim, grounds, and warrant",
      required: true,
    },
    "note-does": {
      type: "textarea",
      label: "The note gives a reason to proceed without the parents. Which part of its argument does the phrase \"false belief\" carry? If you remove it, does the argument still stand?",
      shortLabel: "What the note does",
      required: true,
    },
    strongest: {
      type: "textarea",
      label: "State the strongest case for the position your committee is leaning against.",
      shortLabel: "Strongest case for the other side",
      required: true,
    },
    breaks: {
      type: "textarea",
      label:
        "Where could each argument break: in its grounds (is a fact wrong?), in whether its rule fits this case (compare a clear case), or in similar cases (would the same reasoning hold up there)? Say what the case file shows.",
      shortLabel: "Where each argument breaks",
      help: "Is the team's argument weakest at its grounds (the data on PKAN and tracheostomy) or its warrant (what doctors may decline to offer)?",
      required: true,
    },
    macklin: {
      type: "textarea",
      label:
        "Is respecting this family's faith and hope a matter of cultural deference that has limits, or is it simply respecting parents? Would the note have been written the same way about a family who spoke English and shared the team's religion?",
      shortLabel: "Macklin's question",
      help: "Macklin separates how care is given, which can often bend, from protections owed to every patient, which shouldn't. Which is at stake here?",
      required: true,
      rows: 6,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? The policy lets clinicians decline treatment they judge inappropriate, subject to a process. Should that rule apply the same way to a child's life-sustaining treatment as to an adult's? Would you change it, and how?",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
    rewrite: {
      type: "textarea",
      label: "Rewrite the \"false belief\" sentence of the draft note (item 5) so that it describes the parents' view in words they would accept as accurate.",
      shortLabel: "The rewritten sentence",
      required: true,
    },
    accommodation: {
      type: "textarea",
      label:
        "In one sentence, write what the hospital will and won't accommodate for Samuel's family, in the form \"We accommodate X but not Y, because...\" Then test it: would the same reason hold for a family of a different faith or background?",
      shortLabel: "Accommodation statement",
      help: "Before deciding it's all or nothing, look for a third option.",
      required: true,
    },
    outcome: {
      type: "textarea",
      label: "Does this outcome show the parents were right? Does it show the team was wrong to plan for not reintubating?",
      shortLabel: "After the outcome",
      help: "This follows \"What happened,\" which opens once you write your accommodation statement.",
      required: false,
    },
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Samuel and the Ethics Note",
    filename: "samuel-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "the-word", "team-views", "explanatory"] },
      { title: "3. Reasons and warrants", ids: ["warrant", "note-does"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "macklin", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice", "rewrite", "accommodation", "outcome"] },
    ],
  },
};
