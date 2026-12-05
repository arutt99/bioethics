// Martha Levy and Mr. Carson: a nurse asks to be excused from stopping a resident's tube feedings.
//
// Committee consult for Chapter 11, Conscience and Professional Duty. Built from
// "ETHOS Case Draft – Ch11 – Martha Levy and Mr. Carson (0.2)" in the instructor's Drive,
// which restates "The Nurse Who Thought the ANA Code of Ethics for Nurses Was Wrong".
// Teaching notes, the debrief, and the items to verify stay in that Google Doc.
// Items whose notes say "Decided 2026-12-04" or "Drafted" go beyond the source and are
// awaiting the instructor's review; medical background also needs a clinician's check.
//
// Build: node tools/build-activity.mjs cases/levy-carson.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "levy-carson",
  version: "0.2-draft",
  title: "Martha Levy and Mr. Carson",
  versionNote:
    "Draft 0.2. The medical background still needs a clinician's check, and several facts are awaiting the author's review.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Martha Levy and Mr. Carson",
    lead:
      "A staff nurse in a small nursing home has been told to stop an 84-year-old resident's tube feedings this afternoon. His niece, who is his legal guardian, asked for it, and his physician agreed. The nurse believes stopping may hasten his death, and her religious commitments tell her not to take part. Her colleagues and, it seems, her profession's code of ethics say she should. She has asked the ethics committee for help before the physician arrives this evening.",
    sections: [
      {
        heading: "Your role",
        paragraphs: [
          "You are members of the nursing home's ethics committee. Martha Levy has asked for your advice. The decision about Mr. Carson's treatment belongs to his guardian and his physician, and the decision about what Mrs. Levy will do is finally hers. Your job is to clarify the question and recommend what should happen tonight, and what the home should do so that a nurse isn't put in this position again.",
        ],
      },
      {
        heading: "What you will produce",
        paragraphs: [
          "Work through the five questions in any order. Open the case file whenever a question sends you looking. At the end you will download a consultation report with your options, your recommendation, the committee's vote, and a short consult note for Mrs. Levy and the director of nursing.",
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
      summary: "Mrs. Levy's request to the committee, and the question she wants answered.",
      source: "Martha Levy, staff nurse",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Resident", "Mr. Carson, 84, readmitted yesterday after two weeks at the county medical center"],
            ["Time", "The afternoon of Mr. Carson's second day back at the home"],
            ["Deadline", "The physician plans to come this evening to remove the feeding tube"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Mr. Carson's niece, his guardian, asked his physician to have his feeding tube taken out, and the physician agreed. He called me and asked me to stop the feedings now. I don't think Mr. Carson can get enough nutrition without the tube, and I believe stopping could help bring about his death.",
            "I'm an observant Orthodox Jew, and my tradition teaches that even moments of life should be preserved. The other nurses and the physician disagree with me, and when I looked at the ANA Code of Ethics for Nurses, it seems to agree with them.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["I don't know which should come first, my profession's code or my religion. What should I do?"],
        },
      ],
      notes: "Facts restate the source. Putting them in her voice is drafted.",
    },

    readmission: {
      kind: "record",
      look: "chart",
      title: "Readmission summary",
      bandLabel: "Readmission summary",
      summary: "Why Mr. Carson was in the hospital, and how he came back with a feeding tube.",
      sections: [
        {
          rows: [
            ["Resident", "Mr. Carson, 84. Has lived at the home for 6 years."],
            ["Conditions", "Diabetes, chronic brain syndrome, frequent urinary tract infections, heart disease"],
            ["Hospital stay", "Two weeks at the county medical center, for a gangrenous left foot"],
            ["Recommended there", "Amputation, to prevent further decline and possible death"],
            [
              "Decision",
              "Refused by his niece, Mrs. Myers, his only surviving relative and legal guardian, on the ground that he would not have consented if he were able to state his wishes. Surgery not performed.",
            ],
            ["Course", "Improved over several days, enough to be discharged back to the home"],
            ["Placed during the stay", "A gastrostomy tube (a feeding tube through the wall of the abdomen into the stomach)"],
            ["Discharge order", "High-protein, low-sodium tube feeding preparation. Several other residents receive tube feedings."],
            ["Outlook", "No expectation that his condition will significantly improve"],
          ],
        },
      ],
      limits: ["How long he is likely to live, with or without the tube.", "Whether he ever said what he would want about feeding tubes."],
    },

    "nursing-notes": {
      kind: "record",
      look: "chart",
      title: "Nursing notes, first 24 hours",
      bandLabel: "Nursing notes",
      summary: "How Mr. Carson has been since he came back.",
      sections: [
        {
          items: [
            "Largely unaware of his surroundings. Moves his arms and legs.",
            "Moans loudly when staff move him or give him small sips of liquid.",
            "During and after tube feedings, frequent moaning, with his hands placed over his abdomen.",
            "Staff assessment: not of concern. Some discomfort with tube feedings is not unusual.",
          ],
        },
      ],
      limits: ["Whether the discomfort comes from the feedings, the tube, or something else.", "Whether a change in the feedings would ease it."],
    },

    order: {
      kind: "record",
      look: "chart",
      title: "Physician's telephone order",
      bandLabel: "Telephone order",
      summary: "What the physician ordered, and the plan once the tube is out.",
      sections: [
        {
          rows: [
            ["Requested by", "Mrs. Myers, by phone from the home, after visiting her uncle"],
            ["Order", "Stop the tube feedings now. The physician will come this evening and remove the tube."],
            ["Noted", "It is doubtful Mr. Carson can take enough nutrition by mouth."],
            [
              "Plan after removal",
              "Comfort feeding only: offer food and drink by careful hand feeding, as much as he wants and can safely take; mouth care; medicine for pain or distress as needed; a hospice referral to be discussed with Mrs. Myers.",
            ],
          ],
        },
      ],
      notes: "Source, except the plan after removal (Decided 2026-12-04, awaiting review; the source gives no plan).",
    },

    levy: {
      kind: "person",
      title: "Martha Levy",
      role: "Staff nurse",
      summary: "Why she doesn't want to stop the feedings, and what she is asking for.",
      questions: [
        {
          question: "Why don't you want to stop the feedings?",
          answer: [
            "I don't think he can get enough nutrition without the tube, and I think taking it away will make him worse. Even with his discomfort and his niece's wishes, I don't want to take part in something that might contribute to his death.",
          ],
        },
        {
          question: "Where does that come from for you?",
          answer: [
            "I'm a strictly observant Orthodox Jew. I was taught that my tradition places the highest emphasis on doing what is necessary to preserve an individual human life. I've talked with my rabbi several times about caring for people who are terminally ill and near death, and over time I've become convinced that the tradition is wise to teach that even moments of life should be preserved. My commitment asks me to do what I can to avoid the risk of death, or at least to keep it as small as I can.",
          ],
        },
        {
          question: "What did you find in the Code of Ethics?",
          answer: [
            "It says nurses should practice with compassion and respect for every person's dignity and worth. It's been interpreted to mean that nurses should help limit unwanted or unwarranted treatment and suffering, and should relieve symptoms in dying patients even when that carries a risk of hastening death. I took that to mean nurses may withhold feedings even if it cuts his nutrition and might hasten his death. So the Code seems to side with his niece and the physician.",
          ],
        },
        {
          question: "What are you asking for?",
          answer: [
            "I'm not asking you to overrule his niece. She's his guardian, and it's her decision. I'm asking not to be the one who stops the feedings. I'll keep caring for him in every other way, and I'll feed him by hand myself if that's the plan. But before the tube comes out, I'd like someone to find out whether his discomfort comes from the feedings themselves or from something that could be fixed.",
          ],
        },
        {
          question: "Is anyone else on shift who could stop the feedings?",
          answer: [
            "Yes, the charge nurse and one other nurse are on this afternoon. But they all think I'm wrong, and I don't want to be the nurse who hands her hard jobs to everyone else.",
          ],
        },
      ],
      notes: "First three answers restate the source. The last two were Decided 2026-12-04 and await review (invented testimony).",
    },

    myers: {
      kind: "person",
      title: "Mrs. Myers",
      role: "Niece and legal guardian",
      summary: "Why she asked for the tube to come out, and how she decides for her uncle.",
      questions: [
        {
          question: "How did you find your uncle today?",
          answer: ["It upset me: how he looks, the tube, the feedings, and how uncomfortable he seems when they give them."],
        },
        {
          question: "Why do you want the tube removed?",
          answer: ["I thought it might have been needed in the hospital, but I assumed they'd take it out before he came back here. I didn't know it was still in."],
        },
        {
          question: "How do you decide for him?",
          answer: ["I'm his only family and his legal guardian. When they wanted to amputate his foot, I said no, because I know he wouldn't have agreed to it if he could tell us."],
        },
        {
          question: "Did he ever say anything about feeding tubes, or about how he'd want to be cared for at the end?",
          answer: ["Not that I know of. I'm going by what I know of him, the same way I did with his foot."],
        },
      ],
      notes: "First three answers restate the source. The last was Decided 2026-12-04 and awaits review.",
    },

    physician: {
      kind: "person",
      title: "Mr. Carson's physician",
      role: "Attending physician",
      summary: "Why he agreed to remove the tube.",
      questions: [
        {
          question: "Why did you agree to remove the tube?",
          answer: [
            "His guardian has the right to refuse treatment on his behalf, and she's exercising it. We also have an obligation not to prolong the dying process. The other nurses here agree.",
          ],
        },
        { question: "Can he eat enough by mouth?", answer: ["I doubt it."] },
        {
          question: "What if Mrs. Levy won't stop the feedings?",
          answer: ["Then someone else on the shift can. I'm not asking her to change her beliefs. I'm asking that his guardian's decision be carried out tonight."],
        },
      ],
      notes: "First two answers restate the source. The third was Decided 2026-12-04 and awaits review (invented testimony).",
    },

    "tube-feeding": {
      kind: "background",
      title: "Tube feeding in advanced illness",
      summary: "What a feeding tube can and can't do for someone like Mr. Carson.",
      sections: [
        {
          heading: "What it is",
          paragraphs: [
            "A gastrostomy tube (often called a G-tube or PEG) is a soft tube placed through the wall of the abdomen into the stomach, so liquid nutrition can be given directly.",
            "\"Chronic brain syndrome\" is an older, now rarely used term for a lasting decline in thinking and awareness, most often from dementia.",
          ],
        },
        {
          heading: "What it's like day to day",
          paragraphs: [
            "Feedings run on a schedule or continuously. Some people have cramping, bloating, diarrhea, or nausea, and people who are confused may pull at the tube. Staff may adjust the formula or the rate if a resident seems uncomfortable.",
          ],
        },
        {
          heading: "What treatment can and can't do",
          paragraphs: [
            "A feeding tube delivers nutrition and fluid. For some people, such as those who can't swallow after a stroke but are otherwise recovering, it helps.",
            "For older adults with advanced dementia, the American Geriatrics Society advises against tube feeding. Its review found that tube feeding usually doesn't lengthen life, improve comfort or function, or prevent pneumonia from food or saliva going into the lungs, and that tubes can clog or come out, which often means trips to the hospital. It recommends careful hand feeding instead, adjusted to the person.",
            "Mr. Carson's record says chronic brain syndrome, not advanced dementia, so how well this evidence fits him is a fair question.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "That stopping tube feeding means a painful death by starvation. With mouth care and comfort care, many people near the end of life don't seem to suffer from hunger or thirst, though no one can be sure what a person who can't speak feels.",
            "That tube feeding is ordinary food rather than a medical treatment. Courts and most professional bodies in the United States treat it as medical treatment that may be refused, though some religious traditions see it differently.",
          ],
        },
      ],
      source: "American Geriatrics Society, Feeding Tubes in Advanced Dementia Position Statement (2014)",
      notes:
        "Drafted by Claude. Not yet checked by a clinician. AGS citation: J Am Geriatr Soc 62 (2014): 1590–93, checked against summaries 2026-12-04. The comfort-after-stopping sentence has no citation yet.",
    },

    "ana-code": {
      kind: "policy",
      title: "ANA Code of Ethics for Nurses",
      bandLabel: "Professional code",
      summary: "What Mrs. Levy read, and what the 2025 Code says about end-of-life decisions and conscience.",
      source: "American Nurses Association, Code of Ethics for Nurses (paraphrased)",
      sections: [
        {
          heading: "What Mrs. Levy read",
          paragraphs: [
            "The Code's first provision calls on nurses to practice with compassion and respect for the inherent dignity, worth, and uniqueness of every person. The interpretation she found says nurses help ensure that interventions are used responsibly, to minimize unwarranted or unwanted treatment and suffering, and that nurses should relieve pain and other symptoms in dying patients even when doing so risks hastening death. This interpretation comes from an older edition of the Code.",
          ],
        },
        {
          heading: "The 2025 Code on end-of-life decisions (section 1.4)",
          paragraphs: [
            "Patients may accept, refuse, or stop treatment, and someone deciding for a patient should go by the patient's earlier wishes and known values. The section names forgoing nutrition and hydration among the decisions that need careful thought. Nurses may relieve pain and other symptoms in dying patients, but may not act with the sole aim of ending a life.",
          ],
        },
        {
          heading: "The 2025 Code on conscience (section 5.2)",
          paragraphs: [
            "Objecting on grounds of conscience is an important right that protects a nurse's integrity, but it has to be weighed against the patient's rights. A nurse may not object to caring for someone because of who the patient is, and refusals based on preference, bias, or convenience don't count.",
            "A nurse who objects must say so as soon as possible, ideally in advance, so other care can be arranged, and must still give compassionate, competent care. Objecting can take moral courage, but it doesn't protect a nurse from consequences.",
          ],
        },
      ],
      limits: ["These are paraphrases, not the Code's own words.", "The Code is a professional guide, not law."],
      notes: "First section restates the source. The 2025 sections were paraphrased by Claude from the ANA's online Code, 2026-12-04. Check the wording if you want a quotation.",
    },

    "law-policy": {
      kind: "policy",
      title: "Guardianship, state law, and the home's policy",
      summary: "What a guardian may decide in this state, and what the home says to do when staff object.",
      sections: [
        {
          heading: "Guardians and life-sustaining treatment (invented for this case)",
          paragraphs: [
            "This case is set in a state where a court-appointed guardian may refuse life-sustaining treatment, including tube feeding, for a ward who can't decide, based on what the ward would have wanted or, if that isn't known, on his best interests, without going back to court.",
            "Real states differ. Some require court approval or clear and convincing evidence of the patient's wishes, which the Supreme Court in Cruzan (1990) said a state may require but doesn't have to.",
          ],
        },
        {
          heading: "The home's policy on staff objections (invented for this case)",
          paragraphs: [
            "A staff member who objects to a task on moral or religious grounds tells the charge nurse as soon as possible. The charge nurse reassigns that task if another qualified person is available.",
            "The objector keeps giving all other care, doesn't share her objection with the resident or family unless asked, and doesn't leave the resident without care. If no one else is available, the director of nursing decides.",
          ],
        },
      ],
      limits: ["The state law and the home's policy are invented for this case. Your own state's law may differ."],
      notes: "Decided 2026-12-04, awaiting review. Both invented and labeled as invented; the policy is modeled on section 5.2 of the 2025 ANA Code.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What exactly is being decided, and who gets to decide?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "levy", "order"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: another nurse stops the feedings, Mrs. Levy follows the order, or pause until a care conference.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Mr. Carson, Mrs. Levy, her colleagues, and Mrs. Myers." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, what matters most by argument, and who decides by law, policy, or the patient's own authority.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "default"] }],
    },
    {
      id: "q3",
      title: "What reasons are being given, and what rule connects each to its conclusion?",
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
        { type: "prompts", ids: ["warrant", "authority"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "objection-justified"] }],
    },
    {
      id: "q5",
      title: "What should be done, what does that still owe the people it goes against, and what would change my mind?",
      introduction: [
        "Choose from your own options, then write the consult note. Its last three parts are the rest of question 5: why the recommendation wins, what it still owes, and what would change it.",
      ],
      blocks: [
        { type: "prompts", ids: ["choice"] },
        { type: "dissent" },
        { type: "consultNote", to: "Martha Levy, staff nurse, and the director of nursing" },
        { type: "perspectives", heading: "Options others have considered", intro: ["Compare your list with these. None of them is the answer."], after: "choice", options: "case-options" },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "What exactly has to be decided, and by when?",
      shortLabel: "The decision",
      help: "There may be more than one decision, such as whether the feedings stop and who stops them.",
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
      label: "Name each disagreement in the case. Is it about a fact, what a word means, whether something is justified, or who decides? How would each be settled?",
      shortLabel: "The disagreements",
      help: "Look at what \"treatment\" and \"the dying process\" mean to each person.",
      required: true,
    },
    default: {
      type: "textarea",
      label: "What is the default here, and who has to show it should change?",
      shortLabel: "The default",
      required: true,
    },
    warrant: {
      type: "textarea",
      label: "Lay out Mrs. Levy's argument and the physician's. State each claim, its grounds, and its warrant. If a warrant is unstated, put it in words its holder would recognize as their own.",
      shortLabel: "Claim, grounds, and warrant",
      required: true,
    },
    authority: {
      type: "textarea",
      label: "Does a professional group like the ANA have a claim to moral authority the way a religious tradition does? How much weight should each carry in what Mrs. Levy does at work?",
      shortLabel: "Two kinds of authority",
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
      label: "Where could each argument break? Name the fact, word, or rule each one depends on, and say what the case file shows about it.",
      shortLabel: "Where each argument breaks",
      required: true,
    },
    "objection-justified": {
      type: "textarea",
      label: "Is it ever acceptable for a nurse to refuse to take part in a specific procedure or treatment on grounds of conscience? Under what conditions? Does Mrs. Levy meet them?",
      shortLabel: "When objection is justified",
      required: true,
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
  },

  optionSets: {
    "case-options": [
      {
        id: "excuse",
        title: "Excuse her; another nurse stops the feedings",
        description: "Mrs. Levy keeps caring for Mr. Carson in every other way.",
      },
      { id: "follow", title: "She follows the order", description: "The Code and her colleagues back the decision." },
      {
        id: "pause",
        title: "Pause for a care conference first",
        description: "Before the tube comes out, ask what is causing his discomfort, whether changing the feedings would help, and what he would have wanted.",
      },
      { id: "reassign", title: "Reassign her off his care", description: "Another nurse takes over Mr. Carson's care entirely." },
    ],
  },

  perspectives: {
    excuse: {
      addresses: ["Her integrity.", "The guardian's decision."],
      leavesOpen: ["Whether staying on his care makes her complicit in her own eyes.", "Who covers on a thin shift."],
    },
    follow: {
      addresses: ["The guardian's authority.", "The team's plan."],
      leavesOpen: ["What it costs her.", "Whether a code can override a nurse's religion."],
    },
    pause: {
      addresses: ["The factual questions."],
      leavesOpen: ["Whether delay overrides a guardian's lawful refusal."],
    },
    reassign: {
      addresses: ["Her conscience, fully."],
      leavesOpen: ["Continuity of care for Mr. Carson.", "The burden on colleagues."],
    },
    notes: "Option set and perspectives drafted by Claude. Review before use.",
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Martha Levy and Mr. Carson",
    filename: "levy-carson-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "default"] },
      { title: "3. Reasons and warrants", ids: ["warrant", "authority"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "objection-justified"] },
      { title: "5. Recommendation", ids: ["choice"] },
    ],
  },
};
