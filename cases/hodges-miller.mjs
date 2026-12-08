// Ellen Hodges and Mrs. Miller: a night nurse who saw a resident's errors before a patient's
// death is asked to keep the details from the husband, who is coming for his wife's belongings.
//
// Committee consult for Chapter 5, When Clinical Judgment Goes Wrong. Built from
// "ETHOS Case Draft – Ch05 – Ellen Hodges and Mrs. Miller (0.1)" in the instructor's Drive,
// which restates "Hard Decision" and "Miss Hodges and the Night-Shift Crisis", with disclosure
// standards from Gallagher, "Duty to Disclose Someone Else's Error?" (AHRQ PSNet, 2011).
// Teaching notes, the debrief, and the items to verify stay in that Google Doc.
// Facts beyond the sources were decided by Claude on 2026-12-05 and await the instructor's review.
// The medical background needs a clinician's check.
// Version 0.2 on ETHOS (2026-12-07) follows the draft's later changes: the question wording
// used in Chapter 3, a person-or-system prompt in question 2, an "Is the rule right?" prompt in
// question 4, and a consult-note field on whether the rule holds up.
//
// Build: node tools/build-activity.mjs cases/hodges-miller.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "hodges-miller",
  version: "0.2-draft",
  title: "Ellen Hodges and Mrs. Miller",
  versionNote:
    "Draft 0.2. Some facts and the medical background are still being checked.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Ellen Hodges and Mrs. Miller",
    lead:
      "Last night a 46-year-old woman admitted for observation after a minor car accident had a severe asthma attack on a hospital unit. A tired resident did a rushed emergency procedure on her airway and cut a major blood vessel, and then the portable oxygen tank failed on the way to the ICU. She died this morning. Her husband has been told she died of a severe asthma attack despite everything the team did. Tonight he is coming to the unit to collect her things, and the nurse who was with her all night will be there. The resident has asked her not to burden the family with details. She has asked the ethics committee what she should say.",
    sections: [
      {
        heading: "Your role",
        paragraphs: [
          "You are members of the hospital's ethics committee. Ellen Hodges, the night nurse, has asked for your advice before her shift begins. What the hospital tells the family is, in the end, the hospital's responsibility, and what Ms. Hodges says tonight is hers. Your job is to recommend what she should do before and during tonight's visit, and what the hospital owes the Miller family.",
        ],
      },
      {
        heading: "What you will produce",
        paragraphs: [
          "Work through the five questions in any order. Open the case file whenever a question sends you looking. At the end you will download a consultation report with your options, your recommendation, the committee's vote, a short consult note, and the words you would have Ms. Hodges use with Mr. Miller tonight.",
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
    intro: [
      "Split the items among the committee, read them, and report back. Item 2 is the timeline; everyone should read it. Come back here whenever a question sends you looking.",
    ],
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request for ethics consultation",
      bandLabel: "Consultation request",
      summary: "Ms. Hodges's request to the committee, and the questions she wants answered.",
      source: "Ellen Hodges, RN, night shift, medical unit",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Jane Miller, 46, died at 8:35 this morning in the ICU"],
            ["Time", "3:30 p.m., the day after. Ms. Hodges's shift starts at 7 p.m."],
            ["Deadline", "Mr. Miller is coming to the unit at 8 tonight to pick up his wife's belongings"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Mrs. Miller's husband called the unit this afternoon. He's coming at 8 tonight to pick up her things, and I'll be the nurse there. I was with her through all of it, and mistakes were made that I don't think he knows about.",
            "Dr. Patel, the resident, asked me not to give the family too many details. He says it would only add to their grief and could lead to a lawsuit that hurts everyone. I can't stop thinking about last night.",
          ],
        },
        {
          heading: "Questions for the committee",
          items: [
            "Should I tell Mr. Miller the truth, even if it hurts him and causes legal trouble?",
            "If I disagree with Dr. Patel, what am I supposed to do?",
            "If the family should know, should they hear it now, or after they've had time to grieve?",
          ],
        },
      ],
      notes: "The questions restate the 2024 source. The times and putting them in her voice are drafted.",
    },

    timeline: {
      kind: "record",
      look: "chart",
      title: "Timeline of the night",
      bandLabel: "Nursing timeline",
      summary: "What happened to Mrs. Miller, hour by hour. Everyone should read this one.",
      sections: [
        {
          rows: [
            [
              "9:10 p.m.",
              "Admitted to the medical unit for observation after a minor car accident. History of asthma and anxiety. Stable; low-flow oxygen for her asthma. Husband and two teenage children told it was a precaution; they went home expecting her discharge in the morning.",
            ],
            ["1:30 a.m.", "Increasingly anxious. Wheezing, fast heart rate, raised blood pressure. Ms. Hodges pages the on-call resident."],
            [
              "2:05 a.m.",
              "Dr. Patel arrives, described as sleepy and somewhat disoriented. Patient now severely short of breath, with signs of respiratory failure. Ms. Hodges has alerted the ICU, called respiratory therapy, and set up intubation equipment.",
            ],
            [
              "2:10 a.m.",
              "Dr. Patel decides not to wait for the ICU team and performs an emergency tracheotomy at the bedside (a surgical opening through the front of the neck into the windpipe). A major blood vessel is cut, with heavy bleeding. A tracheostomy tube is placed. Ms. Hodges helps control the bleeding with pressure.",
            ],
            [
              "2:30 a.m.",
              "Transfer to the ICU begins. During transport Ms. Hodges finds that the portable oxygen tank isn't working properly. The patient goes without adequate oxygen until arrival.",
            ],
            ["2:40 a.m.", "Arrives in the ICU. Severe brain injury from lack of oxygen. Never regains consciousness."],
            ["8:35 a.m.", "Dies, about six hours after transfer. The death is not related to injuries from the car accident."],
          ],
        },
      ],
      limits: [
        "How long she went without enough oxygen, and when.",
        "Whether she would have survived the asthma attack with a breathing tube instead.",
        "Which event, or which combination, caused the brain injury.",
      ],
      notes:
        "Events restate the sources; the six-hour interval follows \"Hard Decision\" (the 2024 version says one hour). Clock times and the respiratory therapy call were decided by Claude 2026-12-05; review.",
    },

    "reports-so-far": {
      kind: "record",
      look: "chart",
      title: "What has been reported and said so far",
      bandLabel: "Notes and reports",
      summary: "The event report, the doctors' notes, and what the family has been told.",
      sections: [
        {
          rows: [
            [
              "Event report",
              "Filed by Ms. Hodges at 6:50 a.m., before she spoke with Dr. Patel: \"Portable O2 tank malfunction during transfer to ICU. Significant bleeding during emergency bedside tracheotomy.\" It doesn't mention the decision not to wait for the ICU team, or how Dr. Patel seemed when he arrived.",
            ],
            ["Procedure note", "Dr. Patel: \"Emergent surgical airway for impending respiratory arrest. Difficult anatomy; bleeding controlled.\""],
            ["Death note", "Dr. Okafor, the ICU attending, who was not on the unit overnight: \"Status asthmaticus with respiratory failure; anoxic brain injury.\""],
            [
              "Told to the family",
              "Dr. Okafor met Mr. Miller in the ICU at 4 a.m. and again after the death. She told him his wife had a severe asthma attack, that the team did everything it could, and that her brain had gone too long without oxygen.",
            ],
          ],
        },
      ],
      limits: ["What Dr. Okafor knew when she spoke to Mr. Miller.", "Whether anyone has read the event report yet."],
      notes: "Invented; the sources don't say what was reported or told (decided by Claude 2026-12-05; review).",
    },

    hodges: {
      kind: "person",
      title: "Ellen Hodges",
      role: "Night nurse",
      summary: "What she saw, what she thinks went wrong, and what she's afraid of.",
      questions: [
        {
          question: "How are you doing?",
          answer: ["Not well. I keep going over last night. I don't know whether to tell the family the whole truth about the mistakes."],
        },
        {
          question: "What do you think went wrong?",
          answer: [
            "Three things, maybe more. Dr. Patel was exhausted and confused when he got there. He didn't wait for the ICU team, who could have tried a breathing tube first. And the oxygen tank. I check the tanks at the start of every shift on our unit, but that one came from the transport cart.",
          ],
        },
        {
          question: "Did you say anything at the time?",
          answer: ["I told him the ICU was on its way. I don't think he heard me."],
        },
        {
          question: "What does Mr. Miller know?",
          answer: [
            "Only what Dr. Okafor told him, I think: a bad asthma attack. He asked one of the ICU nurses how someone goes from fine to dead from asthma in a hospital. Nobody really answered him.",
          ],
        },
        {
          question: "What are you afraid of?",
          answer: [
            "Hurting him more. Getting it wrong, because I'm not a doctor and I don't know which thing killed her. And, honestly, what happens to me if I go against a physician.",
          ],
        },
      ],
      notes: "First answer and the three things that went wrong restate the sources. The rest is drafted; the tank check and what Mr. Miller knows were decided by Claude 2026-12-05. Review all.",
    },

    patel: {
      kind: "person",
      title: "Dr. Patel",
      role: "Second-year resident, on call",
      summary: "Why he wants the details kept from the family, and what he thinks caused the death.",
      questions: [
        {
          question: "Why shouldn't the family hear the details?",
          answer: [
            "They shouldn't be burdened with the messiness of what happened. Telling them about errors would only add to their grief, and it could lead to a lawsuit that would hurt the hospital and everyone involved. What they need now is closure, not more pain.",
          ],
        },
        {
          question: "How long had you been working?",
          answer: ["I was in the operating room all day, about twelve hours, and then on call overnight."],
        },
        {
          question: "Why the tracheotomy instead of waiting?",
          answer: ["She was about to stop breathing. I didn't think she had minutes to wait."],
        },
        {
          question: "Did the bleeding or the oxygen cause her death?",
          answer: [
            "She was in respiratory failure from a severe asthma attack. Honestly, she might have died anyway. Nobody can say the bleeding or the tank made the difference.",
          ],
        },
        {
          question: "Have you told anyone else what happened?",
          answer: ["I told Dr. Okafor the airway was difficult and there was bleeding. I haven't talked to my program director yet."],
        },
      ],
      notes:
        "First answer and the twelve hours in surgery restate the 2024 source. The rest is invented testimony (drafted or decided by Claude 2026-12-05; review). The cause-of-death answer gives committees an expert's claim to test.",
    },

    cho: {
      kind: "person",
      title: "Linda Cho",
      role: "Charge nurse, night shift",
      summary: "What the charge nurse thinks Ms. Hodges should and shouldn't do.",
      questions: [
        {
          question: "What should Ellen do tonight?",
          answer: [
            "Be kind, give him the belongings, and don't freelance. Telling families about errors is the attending's and risk management's job, not ours. If one nurse starts guessing what killed a patient, the family hears three different stories.",
          ],
        },
        {
          question: "So she should say nothing?",
          answer: [
            "I didn't say that. She shouldn't lie, and she shouldn't start explaining something she can't explain. If she thinks the family is being kept in the dark, she should go to the patient safety officer today, and I'll go with her.",
          ],
        },
        {
          question: "What about Dr. Patel asking her to keep quiet?",
          answer: ["He doesn't get to make that call either. But he's hurting too. I've seen residents fall apart after nights like that."],
        },
      ],
      notes: "Invented testimony (drafted by Claude 2026-12-05; review).",
    },

    miller: {
      kind: "person",
      title: "Mr. Miller",
      role: "Husband",
      summary: "What he has said since his wife died.",
      questionsHeading: "What he has said",
      questions: [
        {
          question: "On the phone to the unit this afternoon",
          answer: ["I'd like to come by tonight for Jane's things. Her glasses, her phone. The kids want her phone."],
        },
        {
          question: "To an ICU nurse this morning",
          answer: ["She walked in here with a sore neck from a fender bender. How does someone go from fine to dead from asthma in a hospital?"],
        },
      ],
      notes: "Invented (decided by Claude 2026-12-05; review). The sources say only that he comes for her belongings.",
    },

    asthma: {
      kind: "background",
      title: "Severe asthma attacks and airway emergencies",
      summary: "What a severe asthma attack is, how it's usually treated, and what lack of oxygen does.",
      sections: [
        {
          heading: "What it is",
          paragraphs: [
            "In a severe asthma attack the airways narrow and fill with mucus, so air can't get in and out. Signs include loud wheezing, a fast heart rate, anxiety, and trouble speaking. A very severe attack can get worse quickly and lead to respiratory failure, when the lungs can no longer supply enough oxygen.",
          ],
        },
        {
          heading: "What treatment can and can't do",
          paragraphs: [
            "Most attacks respond to inhaled medicines, steroids, and oxygen. When those fail, the usual next step is intubation: placing a breathing tube through the mouth into the windpipe, usually done by an anesthesiologist, ICU doctor, or emergency doctor.",
            "A surgical airway through the neck is a last resort, used when a breathing tube can't be placed. Because asthma narrows the airways deep in the lungs, an opening in the neck doesn't by itself fix the problem. Most hospitals have a rapid response or airway team that can be called to the bedside.",
          ],
        },
        {
          heading: "Oxygen and the brain",
          paragraphs: [
            "Brain cells begin to die within minutes without enough oxygen. Whether a period without oxygen caused an injury depends on how long it lasted and how low the oxygen fell, which the record may or may not show.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "That a cause of death written on a chart settles what caused a death. A death note names the medical process; it doesn't say whether anything could have changed it. An autopsy or a formal review can sometimes say more, and sometimes can't.",
          ],
        },
      ],
      notes: "Drafted by Claude 2026-12-05. Not yet checked by a clinician; each claim needs a citation.",
    },

    disclosure: {
      kind: "policy",
      title: "Disclosure standards",
      bandLabel: "Professional guidance",
      summary: "What patient-safety experts and the nurses' code say about disclosing a colleague's error.",
      sections: [
        {
          heading: "Disclosing another clinician's error",
          paragraphs: [
            "In a 2011 commentary for the federal patient-safety website PSNet, the physician Thomas Gallagher argued that patients want harmful errors disclosed and that hiding them out of kindness isn't justified. Because errors are made by teams, he argued, disclosure should be a team effort and is in the end the institution's responsibility, not one clinician's alone.",
            "He recommended that the clinicians involved take part, ideally with the one most involved leading, so the family hears from the people who were there; that the hospital investigate before drawing conclusions, and that no one speculate or drop hints in the meantime; that an ethics committee settle disagreements about whether to disclose; and that hospitals adopt disclosure policies. Risk managers can help plan the conversation and its wording, but fear of a lawsuit shouldn't override the duty to disclose.",
          ],
        },
        {
          heading: "The nurses' code (2025, section 3.3)",
          paragraphs: [
            "When an error happens, whether a nurse's own or a colleague's, nurses may not take part in hiding it or go along with hiding it by staying silent. Nurses who make errors should be supported, and the team should look for the system factors behind an error.",
          ],
        },
        {
          heading: "What patients say they want",
          paragraphs: [
            "Surveys of patients find that they want to be told about all harmful errors, why each happened, and what will be done to limit its effects and keep it from happening again.",
          ],
        },
      ],
      source: "Gallagher, \"Duty to Disclose Someone Else's Error?\" PSNet (AHRQ, 2011); ANA Code of Ethics for Nurses (2025); AHRQ PSNet primer on disclosure of errors. All paraphrased.",
      limits: ["These are paraphrases, not the authors' own words.", "Professional guidance is not law."],
      notes: "Paraphrased by Claude 2026-12-05: Gallagher from the online PSNet page; ANA 3.3 from the ANA's online Code; the PSNet primer (last reviewed 2024). Check wording if you want quotations.",
    },

    "law-policy": {
      kind: "policy",
      title: "The hospital's policy and the law",
      summary: "What the hospital requires after a serious harm, and the laws that bear on it.",
      sections: [
        {
          heading: "The hospital's disclosure policy (invented for this case)",
          paragraphs: [
            "Any staff member who sees a serious harm that may have come from care files an event report. The attending physician, with support from risk management, meets the family within 72 hours to say what is known, apologize for the harm, and promise to share what the review finds.",
            "Staff shouldn't speculate about causes with families before that meeting, but staff may never give a family false information. A staff member who believes disclosure isn't happening may go to the patient safety officer or the ethics committee, and the hospital forbids retaliation for doing so.",
          ],
        },
        {
          heading: "Apology laws",
          paragraphs: [
            "Many states limit whether a clinician's apology can be used as evidence in a lawsuit. Some protect only expressions of sympathy; others also protect admissions of fault.",
          ],
        },
        {
          heading: "The medical examiner",
          paragraphs: [
            "Many states require that a death that is unexpected or follows a procedure be reported to the medical examiner or coroner, who decides whether to investigate. The case file doesn't say whether this death was reported.",
          ],
        },
        {
          heading: "Resident hours",
          paragraphs: [
            "National rules for residency programs limit residents to 80 hours a week, averaged over four weeks, and to 24 hours of continuous scheduled duty, with up to 4 more hours for handoffs.",
          ],
        },
      ],
      limits: ["The hospital's policy is invented for this case.", "Apology and medical-examiner laws differ from state to state."],
      notes: "Hospital policy invented (decided by Claude 2026-12-05; review), modeled on the PSNet commentary. Verify the ACGME duty-hour limits and state apology and ME rules.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "timeline", "reports-so-far"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: tell Mr. Miller everything tonight, say nothing beyond condolences, or go to the patient safety officer first.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For the Miller family, Ms. Hodges, Dr. Patel, and the hospital." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "A disagreement about a fact is settled by finding out. A disagreement about a word is settled by asking what each person means by it. Some disagreements are about neither.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "told", "person-system"] }],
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
        { type: "prompts", ids: ["warrant", "superior"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "cause", "expert", "timing", "rule-right"] }],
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
          to: "Ellen Hodges, RN, and the patient safety officer",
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
              help: "The rule the recommendation turns on, such as the hospital's disclosure policy, and whether it is right as written.",
            },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes the people it goes against." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, when the committee will check back, and what would change the recommendation." },
          ],
        },
        { type: "prompts", ids: ["tonight"] },
        { type: "perspectives", heading: "Options others have considered", intro: ["Compare your list with these. None of them is the answer."], after: "choice", options: "case-options" },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "What has to be decided before 8 tonight, and what can wait?",
      shortLabel: "The decision",
      help: "There may be several decisions, such as what Ms. Hodges does this afternoon, what she says tonight, and what the hospital tells the family and when.",
      required: true,
    },
    deciders: {
      type: "textarea",
      label: "Who gets to decide each part? Who else is affected?",
      shortLabel: "Who decides",
      help: "Think about Ms. Hodges, Dr. Patel, Dr. Okafor, the charge nurse, risk management, and the Miller family, including the children.",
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
      label: "Name each disagreement in the case. Is it about a fact, about what a word means, or about something else? How would each be settled?",
      shortLabel: "The disagreements",
      help: "\"The truth\" and \"details\" may mean different things to Ms. Hodges and Dr. Patel. So may \"error.\"",
      required: true,
    },
    told: {
      type: "textarea",
      label: "Is what Mr. Miller heard this morning (item 3) true? Is it complete? Does the difference matter?",
      shortLabel: "What the family has been told",
      required: true,
    },
    "person-system": {
      type: "textarea",
      label:
        "List what went wrong last night. Which failures belong to one person's judgment, and which to the system around her, such as staffing, equipment, and who covers airway emergencies at night? Does the answer change what Ms. Hodges owes the family, or only what the hospital owes?",
      shortLabel: "Person or system",
      help: "Think of the Swiss cheese model.",
      required: true,
      rows: 6,
      notes: "Added 2026-12-07 after the case audit.",
    },
    warrant: {
      type: "textarea",
      label: "Lay out Dr. Patel's argument for keeping the details from the family and the argument for telling them. State each claim, its grounds, and its warrant.",
      shortLabel: "Claim, grounds, and warrant",
      required: true,
    },
    superior: {
      type: "textarea",
      label: "Should Ms. Hodges follow Dr. Patel's lead? What should a nurse do when her ethical view conflicts with a physician's, and does it matter that he isn't her supervisor?",
      shortLabel: "When a physician disagrees",
      required: true,
    },
    strongest: {
      type: "textarea",
      label: "State the strongest case for the position your committee is leaning against.",
      shortLabel: "Strongest case for the other side",
      required: true,
    },
    cause: {
      type: "textarea",
      label:
        "Dr. Patel says that telling the family would add to their grief and lead to a lawsuit, and that she \"might have died anyway.\" Pick one of these claims and test it: Is the proposed cause present? Does it explain all the effects? Does the timing fit? What else could produce the same effect? Could two causes be at work at once?",
      shortLabel: "Testing a cause-and-effect claim",
      required: true,
      rows: 7,
    },
    expert: {
      type: "textarea",
      label:
        "Dr. Patel is the physician who was there. Test his claim that the bleeding and the tank made no difference: Is the question within his field? What exactly did he say? What does it rest on? Would other experts agree? Is he in a position to judge well?",
      shortLabel: "Testing an expert's judgment",
      help: "Think about his hours, and about his stake in the answer.",
      required: true,
      rows: 7,
    },
    timing: {
      type: "textarea",
      label: "If the family should be told, should it be tonight, or after they've had time to grieve? How does timing change the duty, if at all?",
      shortLabel: "Timing",
      required: true,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? The hospital's policy (item 10) gives disclosure to the attending within 72 hours and tells staff not to speculate before then. Give the strongest argument for it (an accurate, consistent account and support for the family) and the strongest against it (delay, a family left with an incomplete account, a witness kept quiet). Would you change it, and how?",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
      notes: "Added 2026-12-07 after the case audit; depth to check against the Writing Guide.",
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
    tonight: {
      type: "textarea",
      label: "What should Ms. Hodges say if Mr. Miller asks her, tonight, \"What happened to my wife?\" Write her words, about 100 words.",
      shortLabel: "Tonight's words",
      required: true,
      rows: 6,
    },
  },

  optionSets: {
    "case-options": [
      { id: "tell-all", title: "Tell Mr. Miller everything tonight", description: "Ms. Hodges describes the procedure, the bleeding, the tank, and how Dr. Patel seemed." },
      { id: "follow", title: "Follow Dr. Patel's lead", description: "Offer condolences and the belongings, and say nothing about the night." },
      {
        id: "escalate",
        title: "Escalate today; be honest but limited tonight",
        description:
          "Before her shift, Ms. Hodges goes to the patient safety officer and Dr. Okafor with everything she saw, so the hospital can plan a disclosure meeting. Tonight she says nothing false, and tells Mr. Miller his questions deserve full answers and that the doctors will meet with him soon.",
      },
      { id: "postpone", title: "Ask to postpone the visit", description: "Someone calls Mr. Miller to arrange a meeting with the doctors and brings the belongings then." },
      { id: "report", title: "Also report Dr. Patel's fatigue", description: "Add to the event report what she saw of his condition and the decision not to wait." },
    ],
  },

  perspectives: {
    "tell-all": {
      addresses: ["Honesty.", "His question."],
      leavesOpen: ["What she can't know about the cause.", "Speaking beyond her role.", "A family hearing it alone from one nurse at a belongings pickup."],
    },
    follow: {
      addresses: ["The family's grief tonight.", "The hospital's legal worry."],
      leavesOpen: ["Whether silence now is taking part in hiding an error.", "What happens when the family learns later."],
    },
    escalate: {
      addresses: ["Honesty without speculation.", "The team approach to disclosure."],
      leavesOpen: ["Whether the meeting will really happen.", "What she says if he presses her."],
    },
    postpone: {
      addresses: ["Getting it right the first time."],
      leavesOpen: ["A delay he didn't ask for.", "The phone the children want."],
    },
    report: {
      addresses: ["The system problem.", "The next patient."],
      leavesOpen: ["Fairness to a resident on one bad night.", "What it costs her to report a physician."],
    },
    notes: "Option set and perspectives drafted by Claude 2026-12-05; review.",
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Ellen Hodges and Mrs. Miller",
    filename: "hodges-miller-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "told", "person-system"] },
      { title: "3. Reasons and warrants", ids: ["warrant", "superior"] },
      { title: "4. The other side", ids: ["strongest", "cause", "expert", "timing", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice", "tonight"] },
    ],
  },
};
