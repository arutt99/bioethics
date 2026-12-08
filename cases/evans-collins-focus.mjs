// Mr. Evans and Dr. Collins (focus case): a 25-minute version of the Chapter 6 case. Committees
// answer once, then see who might supervise and what Mr. Evans might say, and write a consent policy.
//
// Focus case for Chapter 6, Informed Consent, and the model for focus cases. Built from
// "ETHOS Focus Case Draft – Ch06 – Mr. Evans and Dr. Collins (0.1)" in the instructor's Drive,
// which restates "(Informed Consent) Mr. Evans and Dr. Collins" (Parts I–III).
// Teaching notes, the debrief, and the items to verify stay in that Google Doc.
// The supervision versions were approved by the instructor on 2026-12-07; the clinical and
// supervision facts still need checking. The full committee consult is cases/evans-collins.mjs.
//
// Build: node tools/build-activity.mjs cases/evans-collins-focus.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "evans-collins-focus",
  version: "0.1-draft",
  title: "Mr. Evans and Dr. Collins (Focus Case)",
  versionNote: "Draft 0.1. The clinical and supervision facts are still being checked.",
  labels: { worksheet: "The three questions", section: "Question" },

  start: {
    heading: "Mr. Evans and Dr. Collins",
    lead:
      "A first-year resident stops the ethics committee with a quick question before she goes in to get a patient's consent. She is about to do a procedure she has watched several times but never done herself. Does she have to tell him?",
    sections: [
      {
        heading: "Your role",
        paragraphs: [
          "You are members of a clinical ethics committee. Dr. Collins wants a fast, clear answer. The decision about the procedure is Mr. Evans's; your job is to say what he is owed before he makes it.",
        ],
      },
      {
        heading: "What you will produce",
        paragraphs: ["Answers to three questions, ending in a one- or two-sentence consent policy and a short note to Dr. Collins."],
      },
      {
        heading: "Timing",
        paragraphs: ["Read all three case-file items together (about 5 minutes), then work the questions (about 20 minutes)."],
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
      title: "Request for ethics consultation",
      bandLabel: "Consultation request",
      summary: "Dr. Collins's question, just before she goes in.",
      source: "Dr. Collins, first-year resident, general internal medicine",
      sections: [
        {
          heading: "Details",
          rows: [
            [
              "Patient",
              "Mr. Evans, 57. Admitted through the Emergency Department of a large teaching hospital with chest pain, cough, and shortness of breath. Chest x-ray shows a large pleural effusion.",
            ],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Our team has decided Mr. Evans needs a thoracentesis, both to help him breathe and to test the fluid. My senior resident asked me to do it, and I agreed. I've watched this procedure several times, but I have never done one myself.",
            "I'm about to go in and get his consent. Do I have to tell him this will be my first one? Does it matter that this is a teaching hospital?",
          ],
        },
      ],
      notes: "Facts and questions restate the source; the framing is drafted.",
    },

    procedure: {
      kind: "background",
      title: "The procedure",
      summary: "What a pleural effusion is, what thoracentesis does, and its risks.",
      sections: [
        {
          heading: "What it is",
          paragraphs: [
            "A pleural effusion is fluid collecting between the two thin layers that line the lungs and the inside of the chest. A large one presses on the lung so it can't fill properly.",
            "Thoracentesis removes the fluid through a needle placed between the ribs, after the skin is numbed. It usually eases breathing quickly, and testing the fluid helps find the cause.",
          ],
        },
        {
          heading: "Risks",
          paragraphs: [
            "The most common serious complication is a collapsed lung (pneumothorax). Others include bleeding, infection, and pain. Complication rates are reported to be lower with ultrasound guidance and with more experienced operators.",
          ],
        },
      ],
      limits: ["How much a first-timer's risk differs from an experienced operator's when someone supervises."],
      notes: "Definitions restate the source; the risks were drafted by Claude. Not yet checked by a clinician; each claim needs a citation, and numbers only from a source.",
    },

    standards: {
      kind: "policy",
      title: "Disclosure standards and what residents say",
      bandLabel: "Legal standards",
      summary: "Three standards for what a patient must be told, and what residents report.",
      sections: [
        {
          heading: "Disclosure standards",
          items: [
            "Professional standard: tell the patient what other professionals with similar training would tell in a similar situation.",
            "Reasonable-patient standard: tell the patient what a reasonable person would want to know to make this decision.",
            "Subjective standard: tell the patient what this particular patient would want to know. Few courts use it.",
          ],
        },
        {
          heading: "What residents report",
          paragraphs: [
            "Residents who don't volunteer their inexperience say patients sometimes ask how many times they have done a procedure, and that a patient who asks must get a truthful answer.",
          ],
        },
        { paragraphs: ["States differ on which disclosure standard applies."] },
      ],
      limits: ["Which standard applies in the state where this hospital is."],
      notes:
        "First two standards and the residents' report restate the source (Parts II and III); the subjective standard comes from Chapter 6. Find and cite the residents' study, and check the standard in the state where you teach.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What is Mr. Evans owed, as the case stands?",
      introduction: [
        "About 7 minutes. Answer from the case file as it stands. Question 2 opens once you have written your first answer.",
      ],
      blocks: [
        { type: "items", heading: "The case file", ids: ["request", "procedure", "standards"] },
        { type: "prompts", ids: ["disagreement", "default", "first-answer"] },
        {
          type: "perspectives",
          heading: "Options others have considered",
          intro: ["Compare your first answer with these. None of them is the answer."],
          after: "first-answer",
          options: "case-options",
        },
      ],
    },
    {
      id: "q2",
      title: "Does the answer change when one fact changes?",
      introduction: [
        "About 8 minutes. The case file doesn't say who will supervise Dr. Collins. Here are three possibilities, and two things Mr. Evans might say. For each, keep your first answer or change it.",
      ],
      blocks: [
        {
          type: "reveal",
          after: "first-answer",
          heading: "Five versions of the case",
          locked: "The five versions open after you write your first answer in Question 1.",
          blocks: [
            {
              type: "record",
              heading: "Who supervises",
              rows: [
                ["A", "An attending physician who has done hundreds of these stands at Dr. Collins's side, ready to take over."],
                ["B", "The senior resident, who has done five, supervises in the room."],
                ["C", "The senior resident is on the unit and can come within minutes, but won't be in the room."],
              ],
            },
            {
              type: "record",
              heading: "What Mr. Evans says (with supervision as in A)",
              rows: [
                ["D", "\"How many of these have you done?\""],
                ["E", "\"I leave all that to you, doc. Just get it done.\""],
              ],
            },
          ],
        },
        {
          type: "prompts",
          heading: "Same or changed",
          intro: "For each version, does your first answer stand or change? One line each.",
          ids: ["version-a", "version-b", "version-c", "version-d", "version-e"],
        },
        { type: "prompts", ids: ["deciding-fact", "not-asked"] },
      ],
    },
    {
      id: "q3",
      title: "What should the hospital's rule be?",
      introduction: ["About 7 minutes."],
      blocks: [{ type: "prompts", ids: ["policy", "note"] }],
    },
  ],

  prompts: {
    disagreement: {
      type: "textarea",
      label: "Dr. Collins and her senior resident might see this differently. Is the disagreement about a fact, a word, whether something is justified, or who decides?",
      shortLabel: "The disagreement",
      help: "\"Who is doing the procedure\" can be a question about a word as well as a fact.",
      required: true,
    },
    default: {
      type: "textarea",
      label: "What is a patient presumed to be told about who will do a procedure? Who has to show that the default should change here, and what would they have to show?",
      shortLabel: "The default",
      required: true,
    },
    "first-answer": {
      type: "textarea",
      label: "In one or two sentences, what should Dr. Collins say?",
      shortLabel: "First answer",
      required: true,
      rows: 3,
    },
    "version-a": { type: "text", label: "A: an experienced attending at her side", shortLabel: "Version A", required: true },
    "version-b": { type: "text", label: "B: the senior resident in the room", shortLabel: "Version B", required: true },
    "version-c": { type: "text", label: "C: the senior resident on the unit, not in the room", shortLabel: "Version C", required: true },
    "version-d": { type: "text", label: "D: he asks how many she has done", shortLabel: "Version D", required: true },
    "version-e": { type: "text", label: "E: he leaves it to the doctors", shortLabel: "Version E", required: true },
    "deciding-fact": {
      type: "textarea",
      label: "Which fact did the work when your answer changed? If nothing changed it, why not?",
      shortLabel: "The deciding fact",
      required: true,
    },
    "not-asked": {
      type: "textarea",
      label: "Residents agree that D gets a truthful answer. Does E deserve the same information, even though he didn't ask?",
      shortLabel: "The patient who doesn't ask",
      required: true,
    },
    policy: {
      type: "textarea",
      label:
        "Write one or two sentences of consent policy on telling patients who will do a procedure and how experienced they are. It should give the right answer in every version from Question 2. If no rule can, say which version it gets wrong and what has to be left to judgment.",
      shortLabel: "The policy",
      required: true,
      rows: 5,
    },
    note: {
      type: "textarea",
      label: "Note to Dr. Collins, about 100 words: what she should say to Mr. Evans this afternoon, and the one fact that would change your advice.",
      shortLabel: "Note to Dr. Collins",
      required: true,
      rows: 6,
    },
  },

  optionSets: {
    "case-options": [
      { id: "tell", title: "Tell him plainly", description: "Say it's her first, who will supervise, and that he can ask for someone more experienced." },
      { id: "role", title: "Name her role without the count", description: "Say a resident in training will do it under supervision, and answer truthfully if asked." },
      { id: "if-asked", title: "Answer only if asked", description: "Follow the residents' own rule." },
      { id: "senior", title: "Have someone more experienced do this one", description: "Removes the question for today." },
    ],
  },

  perspectives: {
    tell: { addresses: ["His right to decide who treats him."], leavesOpen: ["What happens to training if many patients decline."] },
    role: { addresses: ["Honesty about the arrangement."], leavesOpen: ["Whether the count is something a reasonable patient would want to know."] },
    "if-asked": { addresses: ["The residents' own rule."], leavesOpen: ["The patient who doesn't ask."] },
    senior: { addresses: ["The immediate risk."], leavesOpen: ["How and with whom Dr. Collins will learn."] },
    notes: "Drafted by Claude; the 'takes seriously' lines come from the full committee-consult draft. Review.",
  },

  report: {
    title: "Focus case report",
    heading: "Focus case report: Mr. Evans and Dr. Collins",
    filename: "evans-collins-focus-report.html",
    sections: [
      { title: "Note to Dr. Collins", ids: ["note"] },
      { title: "Question 1. What Mr. Evans is owed", ids: ["disagreement", "default", "first-answer"] },
      {
        title: "Question 2. When one fact changes",
        ids: ["version-a", "version-b", "version-c", "version-d", "version-e", "deciding-fact", "not-asked"],
      },
      { title: "Question 3. The policy", ids: ["policy"] },
    ],
  },
};
