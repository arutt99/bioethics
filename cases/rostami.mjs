// Mr. Rostami and His Son: a son interpreting for his father turned "cancer" into "growths" and
// chemotherapy into "strong medicines," and his father declined treatment on the strength of what
// he heard. The team has just found out, and the son asks them to leave it that way.
//
// Committee consult for Chapter 9, Truth-Telling. Built from the Drive draft
// "ETHOS Case Draft – Ch09 – Mr. Rostami and His Son (0.1)", which restates the archive case
// "A Failure to Communicate," renamed and with every line written fresh.
// The answer key, debrief, and items to verify are in that Google Doc.
// Facts beyond the source were decided by Claude on 2026-12-07 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/rostami.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "rostami",
  version: "0.1-draft",
  title: "Mr. Rostami and His Son",
  versionNote: "Draft 0.1. The medical background needs a clinician's check, and the hospital policy is invented for this case.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Mr. Rostami and His Son",
    lead:
      "Kamran Rostami, 69, speaks Farsi and almost no English. Yesterday his doctor told him, through his son, that he has advanced lung cancer and recommended chemotherapy. Mr. Rostami declined: he would eat well and rest, as the doctor had advised. This morning a phone interpreter helped a nurse with a routine question, and the team learned what the son had actually said. Nobody ever told Mr. Rostami he has cancer. The son now asks the team to leave it that way. The attending has asked the ethics committee what to do.",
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
      summary: "Dr. Hartman's account of yesterday's meeting, and what the team learned this morning.",
      source: "Dr. Neil Hartman, attending physician, Riverside Medical Center",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Mr. Kamran Rostami, 69"],
            ["Time", "Thursday, 11 a.m."],
            ["Hospital day", "3"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Mr. Rostami came in three days ago coughing up blood. The workup shows extensive-stage small cell lung cancer. Yesterday I met with him, his son Dariush, and his wife, with Dariush interpreting. I told him the diagnosis, that he probably doesn't have long to live, that there are two kinds of treatment, chemotherapy and radiation, and that I recommend starting with chemotherapy, which wouldn't cure him but could relieve symptoms and give him more time. When he asked what the \"strong medicines\" were, I described the schedule and the side effects. He said he didn't want treatments like that; they would get in the way of his family and friends and be too hard on his wife. He would eat better and rest, as I'd advised.",
            "I never advised that. This morning a nurse used the phone interpreter to ask about his pain, and Mr. Rostami told the interpreter that his son says he has some growths, that the doctor wants him to eat and rest, and that he doesn't want strong medicines. When I asked Dariush, he admitted he hadn't said \"cancer\" or \"chemotherapy.\" He asked me not to tell his father.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["What do we do?"],
        },
      ],
      notes: "Source facts through yesterday's meeting. Decided by Claude 2026-12-07 – review: this morning's discovery through the phone interpreter, the names, and the times.",
    },

    nursing: {
      kind: "record",
      look: "chart",
      title: "Nursing notes, days 1 to 3",
      bandLabel: "Nursing notes",
      summary: "Taking his history, his eating, and who interpreted at the diagnosis meeting.",
      sections: [
        {
          rows: [
            ["History", "Hard to take: no Farsi-speaking staff on the unit; son present at unpredictable times; patient uncomfortable sharing details about his or his family's health even when his son interprets."],
            ["Eating", "Eats very little, especially when alone. Son explains he worries the food may contain pork. Charge nurse told the son his father must eat to get his strength back and said she would see what could be done. Family has brought food from home since."],
            ["Interpreting at the diagnosis meeting", "Son. No professional interpreter was offered."],
          ],
        },
      ],
      notes:
        "Restates the source. Decided by Claude 2026-12-07 – review: that no professional interpreter was offered (the source implies this without saying it).",
    },

    exchange: {
      kind: "record",
      look: "chart",
      title: "What was said, and what was heard",
      bandLabel: "Interpreter review",
      summary: "Yesterday's meeting, line by line: what Dr. Hartman said and what Dariush told his father.",
      sections: [
        {
          heading: "The diagnosis",
          rows: [
            ["Dr. Hartman said", "\"You have extensive small cell lung cancer.\""],
            ["Dariush said", "\"The doctor thinks you're very sick, with some growths in your body.\""],
          ],
        },
        {
          heading: "The prognosis and the choices",
          rows: [
            ["Dr. Hartman said", "\"You probably don't have long to live. There are two possible treatments.\" (holding up two fingers)"],
            ["Dariush said", "(holding up two fingers) \"He says you must do two things: eat well and rest. There are also some strong medicines that would probably help you get better.\""],
          ],
        },
        {
          heading: "The treatment",
          rows: [
            ["Dr. Hartman said", "A description of chemotherapy, its schedule, and its side effects."],
            ["Dariush said", "The schedule and some side effects, without the word \"chemotherapy.\""],
          ],
        },
        {
          heading: "Mr. Rostami's answer",
          paragraphs: [
            "He declines cumbersome treatments that would burden his family and his wife. He doesn't know what is in such strong medicine. He will eat better and rest.",
          ],
        },
      ],
      notes: "Restates the source's account of the meeting in new words.",
    },

    dariush: {
      kind: "person",
      title: "Dariush Rostami",
      role: "Son",
      summary: "Why he didn't say \"cancer,\" and what he wants now.",
      questions: [
        {
          question: "Why didn't you say \"cancer\"?",
          answer: [
            "In our family you don't say that word to an old man. My uncle was told, and he stopped eating and was gone in a month. My father would hear \"cancer\" and \"not long to live\" and give up. Let him have his hope.",
          ],
        },
        {
          question: "He turned down treatment because of what you told him.",
          answer: [
            "I know. I thought, if the doctor says it won't cure him, maybe it's better he isn't sick from chemotherapy at the end. But I didn't know how to decide that for him. I froze.",
          ],
        },
        {
          question: "Would your father want to know?",
          answer: ["He has always protected us from bad news. I think he would want me to carry this."],
        },
        {
          question: "What do you want now?",
          answer: ["Let me tell him the important parts my own way, over a few days. Not a stranger on a phone."],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-07 – review. The source shows what he did but not why. His belief that his father would want him to carry the news is decided – review; whether it is true is for committees to find.",
    },

    wife: {
      kind: "person",
      title: "Mrs. Rostami",
      role: "Wife; spoke through a professional interpreter",
      summary: "What she understands, and how her husband has handled bad news before.",
      questions: [
        {
          question: "What do you understand about your husband's illness?",
          answer: ["That it is serious. Dariush says growths. I have prayed every day."],
        },
        {
          question: "Does your husband like to know about his health?",
          answer: ["Forty years ago, when his heart was bad, he made the doctor tell him everything and then told me what he wanted me to know."],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-07 – review. The source says only that she speaks only Farsi and prays for her husband. The memory of forty years ago is invented, and only partly reliable on purpose: it is one episode, long ago.",
    },

    hartman: {
      kind: "person",
      title: "Dr. Neil Hartman",
      role: "Attending physician",
      summary: "What happens with and without treatment, and how soon he needs to decide.",
      questions: [
        {
          question: "What happens without treatment?",
          answer: [
            "Extensive small cell cancer grows fast. Without treatment, most people live weeks to a few months. With chemotherapy, usually now combined with immunotherapy, many feel better for a time, and the median survival is around a year. Few are cured.",
          ],
        },
        {
          question: "How soon does he need to decide?",
          answer: ["Within about a week to get the most from treatment. Radiation for symptoms, like the bleeding, can be offered sooner."],
        },
      ],
      notes: "Drafted by Claude 2026-12-07 – review. Needs a clinician's check of the survival figures and current treatment for extensive-stage small cell lung cancer.",
    },

    background: {
      kind: "background",
      title: "Deception, withholding, and offering the truth",
      summary: "The difference between lying, deceiving, and withholding, and how clinicians ask what a patient wants to know.",
      sections: [
        {
          heading: "Three different acts",
          paragraphs: [
            "Lying means saying what you believe is false to make someone believe it. Deception is any act meant to create a false belief, including true but misleading words. Withholding means not offering information.",
          ],
        },
        {
          heading: "Offering the truth",
          paragraphs: [
            "Many clinicians now practice \"offering the truth\": asking patients how much they want to know and whom they want told, and respecting a patient who chooses to let a family member receive information, as long as the patient himself makes that choice.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "That a family's description of \"how we do it\" tells you what the patient wants. Surveys find that preferences about disclosure vary within every cultural group, so it is a reason to ask the patient, not a substitute for asking him.",
          ],
        },
      ],
      notes: "Drafted by Claude 2026-12-07 – review. Checked against the chapter's Blackhall and Freedman material (2026-12-17).",
    },

    rules: {
      kind: "policy",
      title: "Rules on interpreters and disclosure",
      bandLabel: "Law and hospital policy",
      summary: "Federal language-access rules, what makes a refusal informed, and this hospital's policy.",
      sections: [
        {
          heading: "Federal language-access rules",
          paragraphs: [
            "Under Section 1557 of the Affordable Care Act and its 2024 regulations, hospitals that receive federal funds must offer qualified interpreters free of charge. They may not rely on an adult accompanying the patient to interpret except in an emergency, or when the patient specifically asks for that person, the person agrees, and relying on them is appropriate in the circumstances. Minors may interpret only in emergencies.",
          ],
        },
        {
          heading: "Informed consent and refusal",
          paragraphs: ["A refusal is informed only if the patient understood what he was refusing."],
        },
        {
          heading: "Hospital policy (invented for this case)",
          paragraphs: [
            "Serious diagnoses and treatment decisions are discussed through a qualified interpreter. If a patient asks that information go to a family member instead, the request must come from the patient, through a qualified interpreter, and be recorded in the chart.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-07 – review. Verify the 2024 Section 1557 rule on accompanying adults and minors as interpreters, and its current status. The hospital policy is invented and labeled as invented.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "exchange", "dariush"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: tell him everything now, ask him first how much he wants to know, or let Dariush tell him.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Mr. Rostami, his son and wife, and the team." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by checking whether it applies, giving it backing, or weighing reasons, and who decides by finding out what the law or policy says.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "lie", "informed"] }],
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
        { type: "prompts", ids: ["consequences", "warrant"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "compare-mazur", "rule-right"] }],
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
          to: "Dr. Neil Hartman and the care team",
          fields: [
            { key: "question", label: "Ethical question", help: "One sentence." },
            { key: "facts", label: "Relevant facts", help: "Only the facts the recommendation depends on." },
            { key: "recommendation", label: "Recommendation", help: "What the team should tell Mr. Rostami, through whom, and what to do about his refusal." },
            { key: "reasons", label: "Why this recommendation", help: "The main reasons, ideally ones the people it goes against could recognize." },
            {
              key: "other-side",
              label: "Why the other side doesn't win",
              help: "Name the strongest argument against your recommendation and the move you make against it: refute, undercut, distinguish, qualify, outweigh, accommodate, or concede.",
            },
            { key: "rule", label: "Whether the rule holds up", help: "The rule the recommendation turns on, such as the language-access rule or the hospital's policy, and whether it is right as written." },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes the people it goes against, including Dariush." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, when the committee will check back, and what would change the recommendation." },
          ],
        },
        { type: "prompts", ids: ["next"] },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "What must the team decide today?",
      shortLabel: "The decision",
      help: "There is more than one decision, such as what to tell Mr. Rostami, through whom, and what to do about his refusal.",
      required: true,
    },
    deciders: {
      type: "textarea",
      label: "Who decides each part of this decision, who should be heard without deciding, and when is it due?",
      shortLabel: "Who decides",
      help: "Who decides about his treatment, and who decides how much he is told? Can Dariush decide either?",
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
      help: "Does the team disagree with Dariush about whether his father should be protected, or about who gets to decide that?",
      required: true,
    },
    lie: {
      type: "textarea",
      label: "Lying, deceiving, or withholding: which of these did Dariush do? Which did the team do, if any, by relying on him?",
      shortLabel: "Lying, deceiving, or withholding",
      required: true,
    },
    informed: {
      type: "textarea",
      label: "Should the team treat Mr. Rostami's refusal of chemotherapy as his decision?",
      shortLabel: "Was the refusal informed?",
      required: true,
    },
    consequences: {
      type: "textarea",
      label:
        "Dariush argues that hearing \"cancer\" will make his father give up and die sooner. Test his argument from consequences: How likely is that result, and what is the evidence? What other results follow, including ones he isn't counting? Who bears the results, and who gets to decide whether they are worth it? Is there a way to avoid the bad result without the cost?",
      shortLabel: "Testing Dariush's argument",
      required: true,
      rows: 7,
    },
    warrant: {
      type: "textarea",
      label:
        "Lay out the strongest argument for telling Mr. Rostami now through a professional interpreter, and the strongest argument for the plan Dariush proposes. State each claim, its grounds, and its warrant. Add each argument's \"unless\": when would it stop working?",
      shortLabel: "Claim, grounds, and warrant",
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
      help: "What does Mrs. Rostami (item 5) add, and how much should it count?",
      required: true,
    },
    "compare-mazur": {
      type: "textarea",
      label:
        "In the chapter, Frank Mazur's children asked the team not to tell him. Name one way this case is like Frank's in the way that matters and one way it differs. Does the difference change the answer?",
      shortLabel: "Comparing Frank Mazur",
      required: true,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? The language-access rule limits relying on family as interpreters, even willing ones. Give the strongest argument for that rule and the strongest argument that it overrides what some families and patients want. Would you change it, and how?",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
    next: {
      type: "textarea",
      label: "Write what Dr. Hartman should say first, through a professional interpreter, in his next conversation with Mr. Rostami. Write it as he would say it.",
      shortLabel: "The next conversation",
      required: true,
      rows: 6,
    },
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Mr. Rostami and His Son",
    filename: "rostami-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "lie", "informed"] },
      { title: "3. Reasons and warrants", ids: ["consequences", "warrant"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "compare-mazur", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice", "next"] },
    ],
  },
};
