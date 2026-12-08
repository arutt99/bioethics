// Mr. Evans and Dr. Collins: a first-year resident is about to get consent for a procedure
// she has never done and asks whether she has to say it will be her first.
//
// Committee consult for Chapter 6, Informed Consent. Built from
// "ETHOS Case Draft – Ch06 – Mr. Evans and Dr. Collins (0.1)" in the instructor's Drive,
// which restates "(Informed Consent) Mr. Evans and Dr. Collins" (Parts I–III).
// Teaching notes, the debrief, and the items to verify stay in that Google Doc.
// The source is short, so most testimony and background are drafted. Facts beyond the source
// were decided by Claude on 2026-12-07 and await the instructor's review. The medical background
// needs a clinician's check. A shorter focus case on the same facts is cases/evans-collins-focus.mjs.
//
// Build: node tools/build-activity.mjs cases/evans-collins.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "evans-collins",
  version: "0.1-draft",
  title: "Mr. Evans and Dr. Collins",
  versionNote: "Draft 0.1. Some facts, the testimony, and the medical background are still being checked.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Mr. Evans and Dr. Collins",
    lead:
      "A first-year resident asks the ethics committee a quick question before she goes in to get a patient's consent. She is about to perform a procedure she has watched several times but never done herself. Does she have to tell him?",
    sections: [
      {
        heading: "Your role",
        paragraphs: [
          "You are members of a clinical ethics committee. Dr. Collins has asked for your advice. The decision about what to say is hers and her team's, and the decision about the procedure is Mr. Evans's. Your job is to clarify the question and recommend what she should do.",
        ],
      },
      {
        heading: "What you will produce",
        paragraphs: [
          "Work through the five questions in any order. Open the case file whenever a question sends you looking. At the end you will download a consultation report with your options, your recommendation, the committee's vote, and a short consult note for Dr. Collins.",
        ],
      },
      {
        heading: "Timing",
        paragraphs: ["Split the case file among the committee and report back in about 15 minutes. Leave at least 25 minutes for the five questions."],
      },
    ],
  },

  caseFile: {
    heading: "Case file",
    intro: ["Split the items among the committee, read them, and report back. Come back here whenever a question sends you looking."],
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request for ethics consultation",
      bandLabel: "Consultation request",
      summary: "Dr. Collins's question, an hour and three-quarters before the procedure.",
      source: "Dr. Collins, first-year resident, general internal medicine",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Mr. Evans, 57. Admitted through the Emergency Department with chest pain, cough, and shortness of breath. Chest x-ray shows a large pleural effusion."],
            ["Time", "2:15 p.m. The procedure is planned for about 4 p.m. today. It isn't an emergency, but his breathing makes the team want to do it this afternoon."],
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
      notes: "Facts and questions restate the source; the framing is drafted. The 2:15 and 4 p.m. times were decided by Claude 2026-12-07; review.",
    },

    admission: {
      kind: "record",
      look: "chart",
      title: "Admission summary",
      bandLabel: "Admission",
      summary: "Why Mr. Evans is in the hospital, and the plan.",
      sections: [
        {
          rows: [
            ["Patient", "Mr. Evans, 57"],
            ["Arrived at", "Emergency Department, a large teaching hospital"],
            ["Complaint", "Chest pain, cough, shortness of breath"],
            ["Imaging", "Chest x-ray: large pleural effusion (fluid between the layers lining the lungs and chest wall)"],
            ["Admitted to", "General internal medicine inpatient team"],
            ["Plan", "Thoracentesis, to let the lung expand more freely and to obtain fluid for testing"],
          ],
        },
      ],
      limits: ["What is causing the fluid.", "How urgent the procedure is."],
      notes: "Restates the source.",
    },

    assignment: {
      kind: "record",
      look: "chart",
      title: "Procedure assignment",
      bandLabel: "Procedure assignment",
      summary: "Who assigned the procedure, who will do it, and who will supervise.",
      sections: [
        {
          rows: [
            ["Assigned by", "The team's senior resident"],
            ["Performing", "Dr. Collins, first-year resident. Has observed the procedure on several occasions; has never performed it."],
            ["Supervision", "The senior resident, who has done about five, will be in the room."],
            ["Ultrasound guidance", "Yes. The site will be marked with bedside ultrasound just before the procedure."],
          ],
        },
      ],
      notes:
        "First two rows restate the source. That she is supervised was the instructor's decision (2026-12-02); who supervises and the ultrasound row were decided by Claude 2026-12-07 (matching version B of the focus case); review.",
    },

    collins: {
      kind: "person",
      title: "Dr. Collins",
      role: "First-year resident",
      summary: "Her experience, what she planned to say, and why she's asking.",
      questions: [
        {
          question: "What experience do you have with this procedure?",
          answer: ["I've watched it done several times and never done one myself. I've practiced on a simulator."],
        },
        {
          question: "What were you planning to say about who's doing it?",
          answer: ["That I'm one of the doctors on his team and I'll be doing the procedure. I hadn't planned to say it's my first, unless he asks."],
        },
        {
          question: "Why are you asking us?",
          answer: [
            "If I tell him, I'm afraid he'll say no, and then I don't know when I'll learn. If I don't, I feel like I'm hiding something he'd want to know.",
          ],
        },
      ],
      notes: "The first sentence of the first answer restates the source. Everything else is drafted; review.",
    },

    senior: {
      kind: "person",
      title: "The senior resident",
      role: "Senior resident",
      summary: "Why the senior resident thinks Dr. Collins needn't say it's her first.",
      questions: [
        {
          question: "Should Dr. Collins tell him it's her first?",
          answer: ["Every doctor does a first one. He's in a teaching hospital, and that's how this works. I'll be right there."],
        },
        {
          question: "What if he asks?",
          answer: ["Then she tells him the truth. Nobody lies to a patient who asks."],
        },
      ],
      notes: "The source says only that the senior resident assigned the procedure. Every answer is drafted; the second mirrors the residents in the item on how residents learn. Review.",
    },

    evans: {
      kind: "person",
      title: "Mr. Evans",
      role: "Patient",
      summary: "What he understands, and whether he cares who does it.",
      questions: [
        {
          question: "What do you understand about the procedure?",
          answer: ["They're going to take some fluid off my lung with a needle so I can breathe. Fine by me."],
        },
        {
          question: "Would you want to know who's doing it?",
          answer: ["Doesn't much matter to me. You're all doctors here. I leave that to you folks."],
        },
      ],
      notes: "The source gives no words from Mr. Evans; both answers are drafted. That he doesn't ask was decided by Claude 2026-12-07 so the question about patients who don't ask is live; review.",
    },

    thoracentesis: {
      kind: "background",
      title: "Pleural effusion and thoracentesis",
      summary: "What the fluid is, what the procedure does, and its risks.",
      sections: [
        {
          heading: "What it is",
          paragraphs: [
            "A pleural effusion is fluid collecting between the two thin layers that line the lungs and the inside of the chest. A large one presses on the lung so it can't fill properly, which makes breathing hard.",
            "Thoracentesis removes the fluid through a needle placed between the ribs, usually with the patient sitting up and leaning forward, after the skin is numbed.",
          ],
        },
        {
          heading: "What treatment can and can't do",
          paragraphs: ["Removing the fluid usually eases breathing quickly, and testing it helps find the cause. It doesn't treat the cause, and the fluid can come back."],
        },
        {
          heading: "Risks",
          paragraphs: [
            "The most common serious complication is a collapsed lung (pneumothorax). Others include bleeding, infection, and pain. Guidelines recommend using ultrasound to guide the needle, and complication rates are reported to be lower with experienced operators.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: ["That the procedure is surgery. It isn't.", "That it cures the underlying problem. It doesn't."],
        },
      ],
      limits: ["How much a first-timer's risk differs from an experienced operator's when someone supervises."],
      notes: "Definitions restate the source; the rest was drafted by Claude. Not yet checked by a clinician; each claim needs a citation, and numbers only from a source.",
    },

    training: {
      kind: "background",
      title: "How residents learn procedures",
      summary: "What a teaching hospital is, and what residents say about telling patients.",
      sections: [
        {
          heading: "Teaching hospitals",
          paragraphs: [
            "A teaching hospital trains new doctors. Residents are licensed physicians in supervised training after medical school; a first-year resident is often called an intern. How closely a resident is supervised is set by national training rules and by each hospital.",
          ],
        },
        {
          heading: "What residents report",
          paragraphs: [
            "Residents who don't tell patients about their inexperience say that patients sometimes ask how often they have done a procedure, and that when a patient asks, they have a responsibility to answer truthfully.",
          ],
        },
      ],
      notes: "Teaching-hospital paragraph drafted; verify the current ACGME supervision categories. The residents' report restates the source (Part III); find and cite the study.",
    },

    standards: {
      kind: "policy",
      title: "Disclosure standards",
      bandLabel: "Legal standards",
      summary: "Three standards courts use for what a patient must be told.",
      sections: [
        {
          items: [
            "Professional standard: tell the patient what other professionals with similar training would tell in a similar situation. It follows customary practice but may give too little weight to what patients want to know.",
            "Reasonable-patient standard: tell the patient what a reasonable person would want to know to make this decision. It centers the patient, but a hypothetical one, not this patient.",
            "Subjective standard: tell the patient what this particular patient would want to know. Few courts use it.",
          ],
        },
        { paragraphs: ["States differ on which standard applies."] },
      ],
      limits: ["Which standard applies in the state where this hospital is."],
      notes: "The first two standards restate the source (Part II); the subjective standard comes from Chapter 6. Check the standard in the state where you teach.",
    },

    policy: {
      kind: "policy",
      title: "Hospital consent policy",
      summary: "What this hospital requires a clinician to say before a procedure.",
      sections: [
        {
          heading: "Consent policy (invented for this case)",
          paragraphs: [
            "Before any procedure that needs written consent, the clinician getting consent tells the patient who will perform it. If a resident will perform it, she says that the resident is a doctor in training and names who will supervise.",
            "A patient who asks about a clinician's experience gets a truthful answer. A patient may ask for a different clinician; the team will try to arrange it, but can't promise when.",
          ],
        },
      ],
      limits: ["Whether a resident must volunteer that it's her first. The policy doesn't say."],
      notes:
        "Invented and labeled as invented; decided by Claude 2026-12-07. It deliberately leaves the first-time question open. To use a real policy, check your institution's, the AMA opinions on informed consent, and the ACGME supervision rules first.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "assignment", "evans"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: tell him it's her first, mention a supervised resident without the count, answer only if asked, or have the senior resident do it.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Mr. Evans, for Dr. Collins, and for the patients she will treat later." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, whether something is justified by argument, and who decides by law, policy, or the patient's own authority.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "default"] }],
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
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "not-asked", "rule-right"] }],
    },
    {
      id: "q5",
      title: "What should be done, what is still owed, and what would change my mind?",
      introduction: [
        "Choose from your own options, then write the consult note. Its last parts are the rest of question 5: why the recommendation wins, whether the rule it turns on holds up, what it still owes, and what would change it.",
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
              help: "The main reasons, ideally ones the people it goes against could recognize, and the strongest concern you weighed against them.",
            },
            {
              key: "rule",
              label: "Whether the rule holds up",
              help: "The rule the recommendation turns on, such as the disclosure standard or the hospital's policy, and whether it is right as written.",
            },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes the people it goes against." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, and what would change the recommendation." },
          ],
        },
        { type: "perspectives", heading: "Options others have considered", intro: ["Compare your list with these. None of them is the answer."], after: "choice", options: "case-options" },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "What exactly has to be decided, and by when?",
      shortLabel: "The decision",
      help: "There may be more than one decision here, such as what Dr. Collins says and whether Mr. Evans agrees.",
      required: true,
    },
    deciders: { type: "textarea", label: "Who gets to decide each part? Who else is affected?", shortLabel: "Who decides", required: true },
    "initial-view": {
      type: "textarea",
      label: "Your committee's first view, before you've opened much of the case file. It's fine if it changes.",
      shortLabel: "First view",
      required: true,
    },
    disagreements: {
      type: "textarea",
      label: "Name each disagreement in the case. Is it about a fact, a word, whether something is justified, or who decides? How would each be settled?",
      shortLabel: "The disagreements",
      help: "\"Who is doing the procedure\" can be a question about a word as well as a fact.",
      required: true,
    },
    default: {
      type: "textarea",
      label: "What is the default here, and who has to show it should change?",
      shortLabel: "The default",
      help: "Think about what a patient is presumed to be told, and whether \"he didn't ask\" changes that.",
      required: true,
    },
    warrant: {
      type: "textarea",
      label:
        "Lay out the senior resident's argument and the strongest argument for telling. State each claim, its grounds, and its warrant. Which disclosure standard does each warrant express?",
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
      label: "Where could each argument break? Name the fact, word, or rule each one depends on, and say what the case file shows about it.",
      shortLabel: "Where each argument breaks",
      required: true,
    },
    "not-asked": {
      type: "textarea",
      label: "If a patient who asks deserves a truthful answer, does a patient who doesn't ask deserve the same information?",
      shortLabel: "The patient who doesn't ask",
      required: true,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? Which disclosure standard should the law use, and why? What does each standard assume about patients and about medical custom? Would your recommendation change under a different standard?",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
      notes: "Drafted; depth medium, as set in the Writing Guide's Questioning the Rules. Review.",
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
  },

  optionSets: {
    "case-options": [
      { id: "tell", title: "Tell him plainly", description: "Say it's her first, who will supervise, and that he can ask for someone more experienced." },
      { id: "role", title: "Name her role without the count", description: "Say a resident in training will do it under supervision, and answer truthfully if asked." },
      { id: "if-asked", title: "Answer only if asked", description: "Say she'll do the procedure, and give the count only if he asks." },
      { id: "senior", title: "Have the senior resident do this one", description: "The senior resident performs the procedure today, and Dr. Collins does a later one." },
    ],
  },

  perspectives: {
    tell: {
      addresses: ["His right to decide who treats him."],
      leavesOpen: ["What happens to training if many patients decline."],
    },
    role: {
      addresses: ["Honesty about the arrangement."],
      leavesOpen: ["Whether the count is something a reasonable patient would want to know."],
    },
    "if-asked": {
      addresses: ["The residents' own rule."],
      leavesOpen: ["The patient who doesn't ask."],
    },
    senior: {
      addresses: ["The immediate risk."],
      leavesOpen: ["How and with whom Dr. Collins will learn."],
    },
    notes: "Option set and perspectives drafted by Claude; review.",
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Mr. Evans and Dr. Collins",
    filename: "evans-collins-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "default"] },
      { title: "3. Reasons and warrants", ids: ["warrant"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "not-asked", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice"] },
    ],
  },
};
