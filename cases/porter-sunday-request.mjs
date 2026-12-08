// Baby Elias and the Sunday Request: on a Sunday afternoon, the parents of a two-week-old in the
// NICU ask that his ventilator be removed tonight, two days after everyone expected him to die
// and after his breathing has unexpectedly improved.
//
// Scaffolding case for Chapter 2, Arguments and Disagreements. Built from
// "ETHOS Scaffolding Case Draft – Ch02 – Baby Elias and the Sunday Request (0.1)" in the
// instructor's Drive, which restates Macauley and Orr, "Quality of Life – and of Ethics
// Consultation – in the NICU," Bioethics Cases That Haunt Us, vol. 1, ch. 1, with new names and new wording.
// The answer key, debrief, and items to verify stay in that Google Doc.
// Facts beyond the source were decided by Claude on 2026-12-07 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/porter-sunday-request.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "porter-sunday-request",
  version: "0.1-draft",
  title: "Baby Elias and the Sunday Request",
  versionNote: "Draft 0.1. The clinical summary, the Friday note, and the remarks at the nurses' station are still being reviewed.",
  labels: { worksheet: "Steps", section: "Step" },

  start: {
    heading: "Baby Elias and the Sunday Request",
    lead:
      "It is Sunday afternoon in a hospital's newborn intensive care unit. The parents of a two-week-old boy born with serious lung, heart, kidney, and bone problems have asked that his breathing machine be removed this evening. Two days ago almost no one expected him to live. Since then, unexpectedly, his breathing has improved. The weekend doctor has called the on-call ethicist, and the ethicist has called your committee before he gives an answer.",
    sections: [
      {
        heading: "Your role",
        paragraphs: [
          "You are members of the hospital's ethics committee, helping the on-call ethicist think. The decision about the baby belongs to his parents and his doctors. Your job is to lay out the arguments clearly, find where people actually disagree, and say what the ethicist should recommend today.",
        ],
      },
      {
        heading: "What you will produce",
        paragraphs: ["Answers to four short steps, ending in a short note to the on-call ethicist."],
      },
      {
        heading: "Timing",
        paragraphs: ["Read all four case-file items together (about 6 minutes), then work the steps (about 24 minutes)."],
      },
      {
        heading: "Before you begin",
        paragraphs: ["This case involves the death of a baby. If that is hard for you right now, tell your instructor; you don't have to say why."],
      },
    ],
  },

  caseFile: {
    heading: "Case file",
    intro: ["Read all four items before you start. The remarks overheard at the nurses' station are short and are used in Step 3."],
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request for ethics consultation",
      bandLabel: "Consultation request",
      summary: "Dr. Brennan's account of Elias's condition and the parents' request.",
      source: "Dr. Mark Brennan, neonatologist covering the unit this weekend",
      sections: [
        {
          heading: "Details",
          rows: [
            ["To", "Dr. Simon Hart, on-call ethicist"],
            ["Time", "Sunday, 2:10 p.m."],
            ["Patient", "Baby Elias Porter, 14 days old, born at full term"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Elias was born with abnormalities of his skeleton, kidneys, heart, and, worst of all, his lungs. No brain problems have been found. He was put on a ventilator in the delivery room. He then developed high blood pressure in the lungs and needed very high ventilator settings and extra oxygen, and we had to give him medicine to keep him still so the ventilator could work.",
            "His problems don't fit any known syndrome, so no one can say for sure what his future holds. Over the weekend we've been calling it quite bleak. He might never come off the ventilator. He might eventually breathe on his own, though he would still have problems with his limbs and kidneys. The one thing that is certain is that he will need weeks to months on the ventilator to survive.",
            "On Friday the primary team met with the parents. Together they decided to stop the medicine that kept him still and to make him do-not-resuscitate. The ventilator stayed on. Nearly everyone, his parents included, expected him to die within a day or two. Instead, over the last 48 hours his breathing has steadied and even improved.",
          ],
        },
        {
          heading: "Question for the ethicist",
          paragraphs: ["This afternoon his parents asked us to remove the ventilator tonight. Is that ethically acceptable?"],
        },
      ],
      notes: "Facts restate the source. Names, times, and framing are drafted. The clinical summary needs a clinician's check of the plain-language restatement.",
    },

    friday: {
      kind: "record",
      look: "chart",
      title: "Primary team note, Friday",
      bandLabel: "Progress note",
      summary: "What the primary team and the parents agreed on Friday, and when they planned to meet again.",
      source: "Dr. Helen Osei, attending neonatologist (primary team), Friday, 4:30 p.m.",
      sections: [
        {
          paragraphs: [
            "Family meeting held with both parents, nursing, and social work. Agreed: stop the paralyzing medicine; do not resuscitate if his heart stops; continue the ventilator for now. Parents understand that he may die soon.",
            "If he stabilizes, we will meet again with the family at Monday's team meeting to talk about next steps. I am off this weekend; Dr. Brennan is covering.",
          ],
        },
      ],
      limits: ["What Dr. Osei would say about today's request.", "Whether a few more days would make his outlook clearer."],
      notes:
        "Decided by Claude 2026-12-07; review. The source says only that the primary team was off for the weekend and objected on Monday that it had been left out. This note puts that fact where committees can see it on Sunday.",
    },

    overheard: {
      kind: "record",
      look: "document",
      title: "Overheard at the nurses' station",
      bandLabel: "Remarks overheard",
      summary: "Four things people said this afternoon. Used in Step 3.",
      sections: [
        {
          items: [
            "1. A nurse: “Of course they asked on a Sunday. They knew Dr. Osei would never agree.”",
            "2. A resident: “Either we take the tube out tonight or he lies there on a machine for months. Those are the choices.”",
            "3. Another nurse: “Parents always get the final say about babies like this. That's how the NICU works.”",
            "4. A respiratory therapist: “We had a baby last year everyone said was hopeless, and he went home breathing on his own. This one will too.”",
          ],
        },
      ],
      notes: "Invented by Claude 2026-12-07 for Step 3; none of these is in the source. Review.",
    },

    parents: {
      kind: "person",
      title: "Megan and Luke Porter",
      role: "Elias's parents",
      summary: "Why they are asking for the ventilator to be removed tonight.",
      questions: [
        {
          question: "Megan Porter, his mother: why are you asking?",
          answer: [
            "We love him more than anything. That's why we're asking. Everyone told us on Friday that he was dying. A good day or two doesn't change what's wrong with his lungs. We don't want him to spend his whole short life with a tube down his throat.",
          ],
        },
        {
          question: "Luke Porter, his father: what do you want for him?",
          answer: [
            "We're not giving up on him. We're trying to spare him. If the end is coming anyway, we want it to be gentle, with us holding him, not after months of machines.",
          ],
        },
      ],
      notes: "Restates the parents' position in the source, in new words.",
    },
  },

  worksheet: [
    {
      id: "step1",
      title: "Sort the facts, then find the one that matters",
      introduction: [
        "About 6 minutes. Before you weigh anything, sort what you know. An established fact is something the evidence clearly shows. An assumption is something people are treating as true without having checked it. An uncertainty is something nobody yet knows.",
      ],
      blocks: [
        {
          type: "callout",
          label: "Worked example",
          paragraphs: ["“Elias has been on a ventilator since birth.”", "Established fact. It's in the record and no one disputes it."],
        },
        {
          type: "prompts",
          heading: "Sort these",
          intro: "One word each: established fact, assumption, or uncertainty. Add a few words on why for any you found hard.",
          ids: ["fact-1", "fact-2", "fact-3", "fact-4", "fact-5", "fact-6", "fact-7"],
        },
        {
          type: "prompts",
          heading: "Two answers",
          intro:
            "Try the two-answers test on two unknowns. For each, imagine two different answers. Does today's decision flip? Which unknown has to be settled before tonight, and which can wait?",
          ids: ["two-answers-breathe", "two-answers-wait"],
        },
        {
          type: "callout",
          label: "Check",
          paragraphs: ["You're done when you've found at least two assumptions, and you've said which of the two unknowns today's decision actually turns on."],
        },
      ],
    },
    {
      id: "step2",
      title: "Lay out the arguments",
      introduction: [
        "About 7 minutes. An argument has a claim (what someone wants done), grounds (the facts offered for it), and a warrant (the rule that links them, often unsaid). Most practical arguments also come with an “unless”: the condition under which the argument would stop working.",
      ],
      blocks: [
        {
          type: "callout",
          label: "Partly worked example: the parents' argument",
          paragraphs: [
            "Claim: The ventilator should be removed tonight.",
            "Grounds: His lungs are badly damaged; everyone expected him to die on Friday; more ventilation means weeks or months of burdensome treatment for a baby who will probably die anyway.",
            "The warrant and the “unless” are yours to write.",
          ],
        },
        { type: "prompts", ids: ["parents-warrant", "parents-unless"] },
        { type: "prompts", heading: "Your turn: the argument for waiting until Monday", ids: ["wait-argument"] },
        { type: "prompts", heading: "A hidden warrant", ids: ["hidden-warrant"] },
        {
          type: "callout",
          label: "Check",
          paragraphs: ["You're done when the two “unless” clauses point at a fact, and you can say whether they point at the same one."],
        },
      ],
    },
    {
      id: "step3",
      title: "Words and weak arguments",
      introduction: ["About 6 minutes."],
      blocks: [
        { type: "prompts", heading: "Loaded and vague words", ids: ["neutral-words"] },
        {
          type: "prompts",
          heading: "Repair before you answer",
          intro:
            "Take the four remarks overheard at the nurses' station. For each, say what went wrong (a false choice, attacking the person, an appeal to what is usual, or a hasty generalization), then write the strongest real concern behind it in one sentence.",
          ids: ["repair-1", "repair-2", "repair-3", "repair-4"],
        },
        { type: "items", ids: ["overheard"] },
        {
          type: "callout",
          label: "Check",
          paragraphs: ["You're done when each repaired version is a concern a thoughtful person on that side would be glad to have stated for them."],
        },
      ],
    },
    {
      id: "step4",
      title: "Name the disagreement and choose your move",
      introduction: ["About 5 minutes. No model this time."],
      blocks: [
        { type: "prompts", ids: ["fair-question", "kind-of-disagreement", "note-hart"] },
        {
          type: "reveal",
          after: "note-hart",
          heading: "Afterward: what happened",
          locked: "What happened in the real case opens after you write your note to Dr. Hart.",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "In the real case, the on-call ethicist met the parents, found their request within the range of choices parents may make, and supported it. The ventilator was removed that evening, and the baby died in his parents' arms.",
                "On Monday the primary team said it had been left out, and a second ethicist at the same hospital, a close friend and mentor of the first, said he would probably not have supported removing the ventilator then. Writing about it together years later, the two agreed on one thing: the question nobody asked on Sunday was whether the decision had to be made that day.",
              ],
            },
          ],
        },
        { type: "prompts", ids: ["last-question"] },
      ],
    },
  ],

  prompts: {
    "fact-1": { type: "text", label: "1. No brain problems have been found.", shortLabel: "Statement 1 (no brain problems)", required: true },
    "fact-2": { type: "text", label: "2. His death is inevitable.", shortLabel: "Statement 2 (death inevitable)", required: true },
    "fact-3": { type: "text", label: "3. His breathing improved over the last 48 hours.", shortLabel: "Statement 3 (breathing improved)", required: true },
    "fact-4": { type: "text", label: "4. His outlook is “quite bleak.”", shortLabel: "Statement 4 (quite bleak)", required: true },
    "fact-5": { type: "text", label: "5. He will need weeks to months on the ventilator to survive.", shortLabel: "Statement 5 (weeks to months)", required: true },
    "fact-6": { type: "text", label: "6. His parents are acting out of love.", shortLabel: "Statement 6 (out of love)", required: true },
    "fact-7": { type: "text", label: "7. His parents asked on a Sunday to get around the primary team.", shortLabel: "Statement 7 (asked on a Sunday)", required: true },
    "two-answers-breathe": {
      type: "textarea",
      label: "Unknown 1: Will Elias ever breathe on his own?",
      shortLabel: "Two answers: will he breathe on his own?",
      required: true,
      rows: 3,
    },
    "two-answers-wait": {
      type: "textarea",
      label: "Unknown 2: Would anything important be lost by waiting until Monday's meeting to decide?",
      shortLabel: "Two answers: would waiting lose anything?",
      required: true,
      rows: 3,
    },
    "parents-warrant": {
      type: "textarea",
      label: "Warrant: write the rule the parents would have to accept for these grounds to support the claim, in words they would recognize as their own.",
      shortLabel: "Parents' warrant",
      required: true,
      rows: 3,
    },
    "parents-unless": {
      type: "textarea",
      label: "“Unless”: when would their argument stop working?",
      shortLabel: "Parents' “unless”",
      required: true,
      rows: 2,
    },
    "wait-argument": {
      type: "textarea",
      label: "Write the claim, grounds, warrant, and “unless” of the argument for waiting until Monday.",
      shortLabel: "The argument for waiting",
      required: true,
      rows: 6,
    },
    "hidden-warrant": {
      type: "textarea",
      label:
        "The weekend team's working view is that the parents' request is “within parental discretion.” What rule lies behind that phrase? Is it a rule about who decides, about what is best for Elias, or both?",
      shortLabel: "The hidden warrant",
      required: true,
      rows: 3,
    },
    "neutral-words": {
      type: "textarea",
      label:
        "Each phrase below carries a judgment or hides an uncertainty. Rewrite each in neutral words that a person on either side would accept as accurate: “his inevitable death,” “quite bleak,” “postponing his death,” “giving up on him,” “pull the tube.”",
      shortLabel: "Neutral rewrites",
      required: true,
      rows: 6,
    },
    "repair-1": {
      type: "textarea",
      label: "Remark 1: “Of course they asked on a Sunday. They knew Dr. Osei would never agree.”",
      shortLabel: "Remark 1 repaired",
      required: true,
      rows: 2,
    },
    "repair-2": {
      type: "textarea",
      label: "Remark 2: “Either we take the tube out tonight or he lies there on a machine for months. Those are the choices.”",
      shortLabel: "Remark 2 repaired",
      required: true,
      rows: 2,
    },
    "repair-3": {
      type: "textarea",
      label: "Remark 3: “Parents always get the final say about babies like this. That's how the NICU works.”",
      shortLabel: "Remark 3 repaired",
      required: true,
      rows: 2,
    },
    "repair-4": {
      type: "textarea",
      label: "Remark 4: “We had a baby last year everyone said was hopeless, and he went home breathing on his own. This one will too.”",
      shortLabel: "Remark 4 repaired",
      required: true,
      rows: 2,
    },
    "fair-question": {
      type: "textarea",
      label:
        "The fair question: write the question Dr. Hart is answering in one sentence that names the decision, who makes it, and when, in words both the parents and the primary team would accept.",
      shortLabel: "The fair question",
      help: "“Should we let the parents end his life?” and “Should we keep him on the machine?” each hide a verdict.",
      required: true,
      rows: 2,
    },
    "kind-of-disagreement": {
      type: "textarea",
      label:
        "Kind of disagreement: is the disagreement between the parents and those who would wait about a fact, a word, rules or justification, or who decides? If it's about rules, is it about whether a rule applies, or which reason should win? It may be more than one.",
      shortLabel: "Kind of disagreement",
      required: true,
      rows: 4,
    },
    "note-hart": {
      type: "textarea",
      label:
        "Note to Dr. Hart (about 100 words): what should he recommend today, and to whom? Name which of the seven moves (refute, undercut, distinguish, qualify, outweigh, accommodate, concede) your recommendation makes against the parents' argument, and say what it still owes the parents.",
      shortLabel: "Note to Dr. Hart",
      required: true,
      rows: 7,
    },
    "last-question": {
      type: "textarea",
      label: "Looking back: did your committee ask whether the decision had to be made on Sunday? If you did, which step got you there?",
      shortLabel: "Looking back",
      rows: 3,
    },
  },

  optionSets: {},
  perspectives: {},

  report: {
    title: "Scaffolding case report",
    heading: "Scaffolding case report: Baby Elias and the Sunday Request",
    filename: "porter-scaffold-report.html",
    sections: [
      { title: "Note to Dr. Hart", ids: ["note-hart"] },
      { title: "Step 1. The facts sorted", ids: ["fact-1", "fact-2", "fact-3", "fact-4", "fact-5", "fact-6", "fact-7", "two-answers-breathe", "two-answers-wait"] },
      { title: "Step 2. The arguments", ids: ["parents-warrant", "parents-unless", "wait-argument", "hidden-warrant"] },
      { title: "Step 3. Words and weak arguments", ids: ["neutral-words", "repair-1", "repair-2", "repair-3", "repair-4"] },
      { title: "Step 4. The disagreement", ids: ["fair-question", "kind-of-disagreement", "last-question"] },
    ],
  },
};
