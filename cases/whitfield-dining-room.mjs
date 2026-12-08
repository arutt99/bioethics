// Miss Whitfield and the Dining Room: a care-home supervisor must decide whether to keep
// holding a grieving, thinning resident to the rule that residents who can walk eat in the dining room.
//
// Scaffolding case for Chapter 1, What Ethics Is and How Moral Reasons Work. Built from
// "ETHOS Scaffolding Case Draft – Ch01 – Miss Whitfield and the Dining Room (0.1)" in the
// instructor's Drive, which restates Fry, Veatch, and Taylor, Case Studies in Nursing Ethics,
// 4th ed., Case 7-3, with new names and new wording.
// The answer key, debrief, and items to verify stay in that Google Doc.
// Facts beyond the source were decided by Claude on 2026-12-07 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/whitfield-dining-room.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "whitfield-dining-room",
  version: "0.1-draft",
  title: "Miss Whitfield and the Dining Room",
  versionNote: "Draft 0.1. Some facts and the four cards in Step 3 are still being reviewed.",
  labels: { worksheet: "Steps", section: "Step" },

  start: {
    heading: "Miss Whitfield and the Dining Room",
    lead:
      "A 78-year-old woman in a small residential care home has been wrapping her lunch in a napkin and carrying it to her room, against the home's rules. She says she can't eat while watching the other residents eat. She is also losing weight. The nursing supervisor has to decide, today, whether to keep enforcing the rule that residents who can walk eat in the dining room.",
    startLabel: "Open the case file",
    sections: [
      {
        heading: "Your role",
        paragraphs: [
          "You are members of the home's ethics committee, which the supervisor has asked for advice. You won't settle the case in one go. You'll take it apart one move at a time: what kinds of question it raises, what reasons are in play, and which facts give those reasons their weight.",
        ],
      },
      {
        heading: "What you will produce",
        paragraphs: ["Answers to four short steps, ending in two or three sentences the supervisor could actually say to the resident."],
      },
      {
        heading: "Timing",
        paragraphs: ["Read all three case-file items together (about 5 minutes), then work the steps (about 25 minutes)."],
      },
    ],
  },

  caseFile: {
    heading: "Case file",
    intro: ["Read all three items before you start. They are short."],
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request from the nursing supervisor",
      bandLabel: "Request for advice",
      summary: "Ms. Petrakis's account of the problem, and the question she wants answered.",
      source: "Joan Petrakis, RN, nursing supervisor, Linden Court",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Home", "Linden Court, a residential care home for about 30 older adults, most of whom need little nursing help"],
            ["Resident", "Miss Eleanor Whitfield, 78, a resident for about ten weeks"],
          ],
        },
        {
          heading: "Her request",
          paragraphs: [
            "Miss Whitfield is a quiet, gracious woman. She had a mild stroke about twelve years ago that left some weakness on her left side, but until recently she seemed alert and well. Over the last few weeks she has pulled back from everyone, picks at her food in the dining room, and is visibly thinner. Twice the aides have caught her wrapping her lunch in a napkin and taking it to her room. They told her off, and one of them said she should count her blessings that she can walk to the dining room at all.",
            "We run Linden Court on a partnership model: residents, staff, and neighborhood volunteers do things together, and lunch is the main social event of the day. I believe in it. I've seen lonely people come back to life at those tables. We also had real trouble with food kept in rooms (mice, and a resident who got sick from something spoiled), so food is allowed in rooms only for residents too ill to come to the dining room, and only with staff supervision.",
            "I sat down with her yesterday. Should I keep holding her to the dining-room rule, or make an exception for her? I'd like your advice by this afternoon.",
          ],
        },
      ],
      notes:
        "Facts restate the source. The home's name, size, and the wording are drafted. The mice and the sick resident were decided by Claude 2026-12-07 (the source says only that food in rooms caused serious maintenance and sanitation problems); review.",
    },

    weight: {
      kind: "record",
      look: "chart",
      title: "Nursing note on weight",
      bandLabel: "Nursing note",
      summary: "Her weight since she arrived, how much she eats at the table, and what hasn't been checked.",
      sections: [
        {
          rows: [
            ["Weight on admission", "128 lb"],
            ["Weight this week", "119 lb"],
            ["Meals in the dining room", "Eats about a quarter of each lunch and dinner."],
            ["Complaints", "No dental, swallowing, or stomach complaints recorded."],
            ["Not done", "No screen for depression since admission. Dietitian review requested, not yet done."],
          ],
        },
      ],
      limits: ["Whether she eats what she takes to her room.", "Whether the weight loss comes from the dining room, from grief, or from something medical."],
      notes: "Drafted by Claude 2026-12-07; the source says only that she is noticeably thinner. The weights were decided by Claude; review.",
    },

    whitfield: {
      kind: "person",
      title: "Eleanor Whitfield",
      role: "Resident",
      summary: "Why she won't eat in the dining room, and how she came to live here.",
      questions: [
        {
          question: "How do you find the dining room?",
          answer: [
            "I know it isn't anyone's fault. Half of them had strokes, same as I did. But when I sit there and watch food slide down someone's chin, my stomach just closes. I can't eat. I'd rather eat by myself. Why is that such a crime?",
          ],
        },
        {
          question: "How did you come to live here?",
          answer: [
            "I was a decorator for forty years, back home. Two years ago I came up here to live with my sister, the only family I had left. Then she died, very suddenly. The ladies from her church found this place for me. They meant well.",
          ],
        },
        {
          question: "What do you do with your days?",
          answer: ["I read. I crochet. I have two programs I watch. I was never one for crowds."],
        },
        {
          question: "When you take food to your room, do you eat it?",
          answer: ["Most of it. Not always. Some days I'm not very hungry anywhere."],
        },
      ],
      notes:
        "The first three answers restate the source in new words. The fourth was decided by Claude 2026-12-07 and is left unclear on purpose; review.",
    },
  },

  worksheet: [
    {
      id: "step1",
      title: "Sort the questions",
      introduction: [
        "About 6 minutes. Hard cases tangle different kinds of question together. Pull them apart before you try to answer anything. Each kind is answered a different way: a factual question with evidence, a legal question by checking the law, a question of preference with no reasons needed, and a moral question with reasons others can examine.",
      ],
      blocks: [
        {
          type: "callout",
          label: "Worked example",
          paragraphs: [
            "“Is Miss Whitfield losing weight because she skips meals in the dining room?”",
            "Factual. You answer it with evidence: weigh her, track what she eats in the dining room and in her room, and check for medical causes.",
          ],
        },
        {
          type: "prompts",
          heading: "Sort these",
          intro: "For each question, write the kind of question it is and how you would answer it. One line each.",
          ids: ["sort-1", "sort-2", "sort-3", "sort-4", "sort-5"],
        },
        { type: "prompts", ids: ["who-decides"] },
        {
          type: "callout",
          label: "Check",
          paragraphs: ["You're done when every question has a kind and a way to answer it, and you've found at least one decision that isn't Ms. Petrakis's to make."],
        },
      ],
    },
    {
      id: "step2",
      title: "Find the reasons",
      introduction: [
        "About 7 minutes. A moral reason joins a fact in the case to something worth caring about. Reasons hide in a few familiar places. Ask whether anyone could be harmed or helped, whether someone's choices are being respected, whether anyone is treated unfairly, whether someone has a duty, and whether trust could be strengthened or damaged.",
      ],
      blocks: [
        {
          type: "callout",
          label: "Worked example",
          paragraphs: [
            "Harm or help. Fact: she has lost 9 pounds in about ten weeks and eats little at the table. Reason: keeping the rule as it stands may be harming her health, which counts against enforcing it.",
          ],
        },
        {
          type: "prompts",
          heading: "Your turn",
          intro: "Find one reason under each of the other four prompts. For each, name the fact it comes from and say which way it points: toward keeping the rule for her, or toward an exception.",
          ids: ["reason-choice", "reason-fairness", "reason-duty", "reason-trust"],
        },
        { type: "prompts", heading: "Intuition or reason?", ids: ["intuition-aide", "intuition-whitfield"] },
        {
          type: "callout",
          label: "Check",
          paragraphs: ["You're done when you have at least one reason pointing each way. If all your reasons point one way, look again at the home's side."],
        },
      ],
    },
    {
      id: "step3",
      title: "One fact at a time",
      introduction: [
        "About 8 minutes. The principle behind a reason stays the same, but the circumstances set how much it weighs. Below are four facts that Ms. Petrakis might learn this afternoon. Take them one at a time, each on its own, against the case as it stands.",
      ],
      blocks: [
        {
          type: "prompts",
          heading: "Four facts she might learn",
          intro:
            "For each card, finish the sentence: “This makes the reason to ___ stronger (or weaker) because ___.” Then say in one line what, if anything, Ms. Petrakis should do differently once she knows it.",
          ids: ["card-1", "card-2", "card-3", "card-4"],
        },
        { type: "prompts", ids: ["matters-most"] },
        {
          type: "callout",
          label: "Check",
          paragraphs: ["You're done when each card names a reason and the fact that changed its weight, not just a value. “Autonomy” alone doesn't count."],
        },
      ],
    },
    {
      id: "step4",
      title: "Say it to her",
      introduction: ["About 5 minutes. No model this time. Take the case as it stands, without the cards."],
      blocks: [{ type: "prompts", ids: ["petrakis-words", "losing-reason"] }],
    },
  ],

  prompts: {
    "sort-1": {
      type: "text",
      label: "1. Does the state's rule for residential care homes let a home require residents to eat in the dining room?",
      shortLabel: "Question 1 (state rule)",
      required: true,
    },
    "sort-2": {
      type: "text",
      label: "2. Would Miss Whitfield rather eat at a small table by the window with one or two quiet residents?",
      shortLabel: "Question 2 (small table)",
      required: true,
    },
    "sort-3": {
      type: "text",
      label: "3. Should Ms. Petrakis keep enforcing the dining-room rule for Miss Whitfield?",
      shortLabel: "Question 3 (enforce the rule)",
      required: true,
    },
    "sort-4": {
      type: "text",
      label: "4. Did the food kept in rooms really cause the home's pest problem?",
      shortLabel: "Question 4 (pests)",
      required: true,
    },
    "sort-5": {
      type: "text",
      label: "5. Was it wrong for the aide to tell her to count her blessings?",
      shortLabel: "Question 5 (the aide)",
      required: true,
    },
    "who-decides": {
      type: "textarea",
      label: "Who decides? Name three decisions in this case and who makes each one.",
      shortLabel: "Who decides",
      help: "Think about where and how Miss Whitfield eats, what the home's rules say, and what Ms. Petrakis recommends.",
      required: true,
    },
    "reason-choice": { type: "textarea", label: "Choice: whose choices are being respected, or not?", shortLabel: "Reason: choice", required: true, rows: 3 },
    "reason-fairness": { type: "textarea", label: "Fairness: is anyone treated unfairly?", shortLabel: "Reason: fairness", required: true, rows: 3 },
    "reason-duty": { type: "textarea", label: "Duty: does someone have a duty here?", shortLabel: "Reason: duty", required: true, rows: 3 },
    "reason-trust": { type: "textarea", label: "Trust: could trust be strengthened or damaged?", shortLabel: "Reason: trust", required: true, rows: 3 },
    "intuition-aide": {
      type: "textarea",
      label: "The aide's “count your blessings”: what reason, if any, lies behind the feeling, and does that reason hold up once you look at the facts?",
      shortLabel: "The aide's reaction",
      required: true,
      rows: 3,
    },
    "intuition-whitfield": {
      type: "textarea",
      label: "Miss Whitfield's “my stomach just closes”: what reason, if any, lies behind the feeling, and does that reason hold up once you look at the facts?",
      shortLabel: "Miss Whitfield's reaction",
      required: true,
      rows: 3,
    },
    "card-1": {
      type: "textarea",
      label: "Card 1. The dietitian finds that Miss Whitfield eats almost everything she carries to her room, and nearly nothing at the table.",
      shortLabel: "Card 1 (the dietitian)",
      required: true,
      rows: 3,
    },
    "card-2": {
      type: "textarea",
      label: "Card 2. A doctor's visit finds that she has been grieving hard since her sister died and screens positive for depression; she has little appetite anywhere.",
      shortLabel: "Card 2 (grief and depression)",
      required: true,
      rows: 3,
    },
    "card-3": {
      type: "textarea",
      label: "Card 3. Food she took to her room last week was found spoiled under her bed, and another resident's room next door has mice again.",
      shortLabel: "Card 3 (spoiled food)",
      required: true,
      rows: 3,
    },
    "card-4": {
      type: "textarea",
      label: "Card 4. The home has a small sitting room off the dining room where a resident can eat with a staff member or one other resident, in sight of the main room.",
      shortLabel: "Card 4 (the sitting room)",
      required: true,
      rows: 3,
    },
    "matters-most": {
      type: "textarea",
      label: "Which of the four cards changes your answer the most, and why that one?",
      shortLabel: "The fact that matters most",
      required: true,
      rows: 3,
    },
    "petrakis-words": {
      type: "textarea",
      label: "Write what Ms. Petrakis should say to Miss Whitfield this afternoon, in two or three sentences.",
      shortLabel: "Ms. Petrakis's words",
      help: "Make clear what she is offering, which choices are Miss Whitfield's, and what Ms. Petrakis needs to find out.",
      required: true,
      rows: 4,
    },
    "losing-reason": {
      type: "textarea",
      label: "Whatever you recommend, one reason lost ground. What does it still ask of Ms. Petrakis or the home? One or two sentences.",
      shortLabel: "What the losing reason still asks",
      required: true,
      rows: 3,
    },
  },

  optionSets: {},
  perspectives: {},

  report: {
    title: "Scaffolding case report",
    heading: "Scaffolding case report: Miss Whitfield and the Dining Room",
    filename: "whitfield-scaffold-report.html",
    sections: [
      { title: "What Ms. Petrakis should say", ids: ["petrakis-words"] },
      { title: "Step 1. The questions sorted", ids: ["sort-1", "sort-2", "sort-3", "sort-4", "sort-5", "who-decides"] },
      { title: "Step 2. The reasons", ids: ["reason-choice", "reason-fairness", "reason-duty", "reason-trust", "intuition-aide", "intuition-whitfield"] },
      { title: "Step 3. One fact at a time", ids: ["card-1", "card-2", "card-3", "card-4", "matters-most"] },
      { title: "Step 4. What the losing reason still asks", ids: ["losing-reason"] },
    ],
  },
};
