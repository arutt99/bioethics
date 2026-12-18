// Mrs. Pryor and Her Sister: a woman with an inherited heart rhythm disorder won't tell the sister
// she hasn't spoken to in eleven years, whose 15-year-old granddaughter is a competitive swimmer.
// Both sisters see the same doctor, and the sister's annual visit is in three weeks.
//
// Committee consult for Chapter 10, Confidentiality and Its Limits. Built from the Drive draft
// "ETHOS Case Draft – Ch10 – Mrs. Pryor and Her Sister (0.2)", which restates the archive case
// "Disclosing Information about the Risk of Inherited Disease," renamed and with every line written
// fresh. Draft 0.2 changed the condition to long QT syndrome after the 2026-12-07 case audit, so the
// case no longer repeats the chapter's BRCA1 example.
// The answer key, debrief, and items to verify are in that Google Doc.
// Facts beyond the source were decided by Claude on 2026-12-07 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/pryor.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "pryor",
  version: "0.2-draft",
  title: "Mrs. Pryor and Her Sister",
  versionNote: "Draft 0.2. The medical background needs a clinician's check, and this case's state law is invented.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Mrs. Pryor and Her Sister",
    lead:
      "Helen Pryor, 63, fainted at the pool last month. Tests found long QT syndrome, an inherited heart rhythm disorder, and a genetic test confirmed the cause. Her only sister, Margaret, has a one-in-two chance of carrying the same gene. So, through Margaret, does Margaret's 15-year-old granddaughter, a competitive swimmer, and swimming is one of the classic triggers for a dangerous rhythm in this form of the disorder. A daily pill and simple precautions greatly lower the risk. Mrs. Pryor won't tell her sister: they haven't spoken in eleven years, and she wants her health kept private. Both sisters see the same primary care doctor, and Margaret is coming in for her annual visit in three weeks. The doctor has asked the ethics committee what he may do.",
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
      summary: "Dr. Whitcomb's account of Mrs. Pryor's diagnosis, her refusal, and his sister-patient.",
      source: "Dr. James Whitcomb, primary care physician",
      sections: [
        {
          heading: "Reason for request",
          paragraphs: [
            "Last month Mrs. Pryor passed out while swimming laps. The ECG at the hospital showed a long QT interval, and the cardiologist ordered genetic testing. She carries a harmful variant in KCNQ1, which causes long QT syndrome type 1. She's on a beta-blocker now and doing well. The cardiologist told her to let her blood relatives know so they can be checked.",
            "When I saw her last week, I asked how her sister had taken it. She hasn't told her. They haven't spoken in eleven years, she can't imagine making this their first conversation, and she doesn't want her health talked about.",
            "Her sister, Mrs. Margaret Lyle, is also my patient, and she's due for her annual visit in three weeks. Margaret has mentioned, proudly, that her granddaughter swims for her high school. I don't think the law makes me tell. But if that girl carries this gene, a race could kill her, and a pill could prevent it.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["Can I find a way to get Margaret checked without breaking Helen's confidence? And if I can't, should I tell her?"],
        },
      ],
      notes:
        "The doctor's dilemma (one doctor for both sisters, a patient who won't tell) restates the source. Decided by Claude 2026-12-07 – review: the condition, the granddaughter, the three-week deadline, and the names.",
    },

    cardiology: {
      kind: "record",
      look: "chart",
      title: "Cardiology note and genetic test report: Helen Pryor",
      bandLabel: "Cardiology note",
      summary: "The fainting, the ECG, the genetic result, and the plan, including telling relatives.",
      sections: [
        {
          rows: [
            ["Event", "Fainted while swimming; recovered on her own. No earlier fainting she can recall."],
            ["ECG", "Prolonged QT interval."],
            ["Genetic result", "Harmful (pathogenic) variant in KCNQ1, consistent with long QT syndrome type 1."],
            ["Inheritance", "Dominant: each of her full siblings has a 50 percent chance of carrying it, and each child of a carrier has a 50 percent chance."],
            ["Plan", "Beta-blocker started; avoid medicines that prolong the QT interval; review exercise. Advised to tell blood relatives and offer them an ECG and testing for this specific variant (a single-site test)."],
          ],
        },
      ],
      notes: "Decided by Claude 2026-12-07 – review. Needs a clinician's check.",
    },

    margaret: {
      kind: "record",
      look: "chart",
      title: "Chart summary: Margaret Lyle",
      bandLabel: "Chart summary",
      summary: "Margaret's history, her family, and her upcoming visit.",
      sections: [
        {
          rows: [
            ["Age", "60"],
            ["Heart history", "No fainting or heart symptoms recorded. Last ECG: none on file."],
            ["Family history", "Recorded at intake eight years ago: \"mother died suddenly in her 50s, cause unknown.\""],
            ["Family", "One daughter, 34, not a patient of this practice. One granddaughter, 15, her daughter's child, a competitive swimmer (from Margaret's conversation at her last visit)."],
            ["Next visit", "Annual visit scheduled in three weeks. Margaret mentioned that her granddaughter's season starts this month."],
          ],
        },
      ],
      notes: "Invented by Claude 2026-12-07 – review; the source gives nothing about the sister. \"Her daughter's child\" added 2026-12-17 so the one-in-eight figure in Question 3 is clear.",
    },

    options: {
      kind: "record",
      look: "chart",
      title: "Dr. Whitcomb's options as he sees them",
      bandLabel: "Physician's notes",
      summary: "The five courses of action Dr. Whitcomb has thought of.",
      sections: [
        {
          items: [
            "Keep trying to persuade Mrs. Pryor.",
            "Ask her permission for the genetic counselor to send a letter.",
            "At Margaret's visit, take a fresh family history, ask about the sudden death of their mother, and offer an ECG.",
            "Tell Margaret about a known family heart variant without naming her sister.",
            "Tell Margaret everything, with or without Mrs. Pryor's agreement.",
          ],
        },
      ],
      notes: "The first and last options restate the source; the middle three are drafted by Claude 2026-12-07 – review.",
    },

    helen: {
      kind: "person",
      title: "Helen Pryor",
      role: "Patient",
      summary: "Why she won't tell Margaret, and what she might allow.",
      questions: [
        {
          question: "Why not tell Margaret?",
          answer: [
            "We haven't spoken in eleven years. I won't call her up after all that to say my heart's gone funny. And I don't want it getting around. People look at you differently.",
          ],
        },
        {
          question: "Her granddaughter swims.",
          answer: [
            "I know. I haven't seen the girl since she was four. Margaret has her own doctor. If she's worried, she can get an ECG like anybody else.",
          ],
        },
        {
          question: "What if someone else told her, without saying it came from you?",
          answer: ["I don't want my name on it. If you tell her there's a heart gene in the family, she'll know it's me. There's nobody else."],
        },
        {
          question: "Would you let a genetic counselor send a letter?",
          answer: ["I'd think about it, if I don't have to write it or see her."],
        },
      ],
      notes:
        "Restates the source in substance. Decided by Claude 2026-12-07 – review: the swimming and granddaughter answers, and the last answer (invented to leave a narrower option open without making the case easy).",
    },

    counselor: {
      kind: "person",
      title: "Kara Ng",
      role: "Genetic counselor",
      summary: "What usually happens when a patient won't tell, and why timing matters more here.",
      questions: [
        {
          question: "What do you usually do when a patient won't tell relatives?",
          answer: [
            "Most patients will share once we help: we write a family letter they can send, explaining the variant and how to get checked, without medical details about the patient. If they won't send it, some will let us send it. A few refuse everything.",
          ],
        },
        {
          question: "Is this different from a cancer gene?",
          answer: [
            "In one way, yes. With a cancer gene, a relative who hears next year has usually lost little. With this one, the people most at risk are young and active, and an event can be the first sign. That makes the timing matter more.",
          ],
        },
        {
          question: "Could Dr. Whitcomb just order an ECG for Margaret without saying why?",
          answer: [
            "He could. A normal ECG wouldn't rule it out, though, and the granddaughter isn't his patient. Recommending a test for a reason he won't give is a kind of deception, and she'd ask why.",
          ],
        },
      ],
      notes: "Drafted by Claude 2026-12-07 – review.",
    },

    lqts: {
      kind: "background",
      title: "Long QT syndrome",
      summary: "What it is, what sets off a dangerous rhythm, and how simple treatment usually is.",
      sections: [
        {
          heading: "What it is",
          paragraphs: [
            "Long QT syndrome is an inherited disorder of the heart's electrical recovery between beats. It can trigger a fast, chaotic rhythm that causes fainting or sudden death, often in children, teenagers, and young adults.",
          ],
        },
        {
          heading: "What sets it off",
          paragraphs: ["In type 1, the most common form, dangerous rhythms are typically set off by exercise, and swimming is a well-known trigger."],
        },
        {
          heading: "Testing relatives",
          paragraphs: [
            "Many people who carry a variant never have symptoms, and an ECG can look normal or borderline in a carrier. That is why testing relatives for the known family variant is recommended. It is a simple blood or saliva test.",
          ],
        },
        {
          heading: "What treatment can and can't do",
          paragraphs: [
            "Treatment is simple and effective for most people: a daily beta-blocker, avoiding certain medicines, and, for some, changes to sport. A small number need an implanted defibrillator.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-07 – review. Needs a clinician's check and citations: type 1 and swimming as a trigger, beta-blockers, how often carriers have no symptoms, whether a normal ECG can miss a carrier, and when an adult first presents. Verify against the professional societies' statements on inherited arrhythmias and the AHA and ACC guidance on athletes. Give numbers only from a source.",
    },

    law: {
      kind: "policy",
      title: "Law and professional guidance",
      bandLabel: "Law and professional codes",
      summary: "The genetics society's conditions, two court cases, HIPAA, this state's law, and GINA.",
      sections: [
        {
          heading: "American Society of Human Genetics (1998)",
          paragraphs: [
            "Disclosing genetic information to relatives without consent may be permissible when efforts to get the patient to disclose have failed; the harm is highly likely, serious, and foreseeable; the relatives can be identified; the disease is preventable or treatable, or early monitoring lowers the risk; and the harm of not disclosing outweighs the harm of disclosing.",
          ],
        },
        {
          heading: "Court cases",
          paragraphs: [
            "Pate v. Threlkel (Florida, 1995) held that a doctor's duty to warn relatives of a genetic risk is met by warning the patient. Safer v. Estate of Pack (New Jersey, 1996) suggested the duty may extend to the relatives themselves. Most states have no clear rule.",
          ],
        },
        {
          heading: "HIPAA",
          paragraphs: [
            "The federal privacy rule lets a provider use or disclose health information for treatment, and federal guidance indicates this can include a patient's genetic information used to treat a relative. It permits but doesn't require such disclosure.",
          ],
        },
        {
          heading: "This case's state (invented)",
          paragraphs: ["No statute requires or forbids telling a relative about a genetic risk, and no court has ruled."],
        },
        {
          heading: "Genetic discrimination",
          paragraphs: [
            "The Genetic Information Nondiscrimination Act (GINA, 2008) bars most health insurers and employers from using genetic information, but not life, disability, or long-term care insurers.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-07 – review. Verify the ASHG conditions, Pate, Safer, the HHS guidance on HIPAA and relatives' treatment (and how it applies when the same doctor treats both), and GINA's coverage. The chapter, as revised 2026-12-12, describes the two court answers without naming Pate and Safer; the names stay here so the Question 4 rule prompt has something to point to. The state law is invented and labeled.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "helen", "margaret"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: keep persuading her, send a counselor's letter, or tell Margaret about a family heart variant.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Mrs. Pryor, Margaret, the granddaughter, and Dr. Whitcomb's care of both sisters." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by checking whether it applies, giving it backing, or weighing reasons, and who decides by finding out what the law or policy says.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "secret", "her-duty"] }],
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
        { type: "prompts", ids: ["warrant", "which-reason", "consequences"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "comparison", "quiet-route", "rule-right"] }],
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
          to: "Dr. James Whitcomb, primary care physician",
          fields: [
            { key: "question", label: "Ethical question", help: "One sentence." },
            { key: "facts", label: "Relevant facts", help: "Only the facts the recommendation depends on." },
            { key: "recommendation", label: "Recommendation", help: "What Dr. Whitcomb should do, and by when." },
            { key: "reasons", label: "Why this recommendation", help: "The main reasons, ideally ones the people it goes against could recognize." },
            {
              key: "other-side",
              label: "Why the other side doesn't win",
              help: "Name the strongest argument against your recommendation and the move you make against it: refute, undercut, distinguish, qualify, outweigh, accommodate, or concede.",
            },
            { key: "rule", label: "Whether the rule holds up", help: "The rule the recommendation turns on, such as the genetics society's conditions, and whether it is right as written." },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes the people it goes against." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, when the committee will check back, and what would change the recommendation." },
          ],
        },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "What must Dr. Whitcomb decide, and by when?",
      shortLabel: "The decision",
      help: "Is the deadline Margaret's visit, or the swim season?",
      required: true,
    },
    deciders: {
      type: "textarea",
      label: "Who decides each part of this decision, who should be heard without deciding, and when is it due?",
      shortLabel: "Who decides",
      help: "Whose information is the genetic result: Mrs. Pryor's, Margaret's, or the family's? Who, if anyone, speaks for the granddaughter, who is no one's patient here?",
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
    secret: {
      type: "textarea",
      label: "Mrs. Pryor wants two things kept private: that she is ill, and that the gene runs in the family. Are they the same secret? Could one be shared without the other?",
      shortLabel: "What is secret",
      required: true,
    },
    "her-duty": {
      type: "textarea",
      label:
        "Apart from Dr. Whitcomb, does Mrs. Pryor have a moral duty to tell her sister? Does their estrangement change it? Does it matter that the person most at risk is a child she hasn't seen in eleven years?",
      shortLabel: "Does she have a duty?",
      required: true,
    },
    warrant: {
      type: "textarea",
      label:
        "Lay out Mrs. Pryor's argument and the strongest argument for telling Margaret. State each claim, its grounds, and its warrant. Add each argument's \"unless\": when would it stop working?",
      shortLabel: "Claim, grounds, and warrant",
      required: true,
    },
    "which-reason": {
      type: "textarea",
      label:
        "Confidentiality can rest on its consequences, on respect for the person, or on the promise implied by the relationship. Which one does Mrs. Pryor's claim rest on most, and where does that reason draw its limit?",
      shortLabel: "Which reason for confidentiality",
      required: true,
    },
    consequences: {
      type: "textarea",
      label:
        "Dr. Whitcomb's worry is that \"a race could kill her.\" Test that argument from consequences. How likely is the result, given what the case file shows: a one-in-two chance for Margaret, a one-in-eight chance for the granddaughter, and many carriers without symptoms? What other results follow from telling, and from not telling? Who bears each?",
      shortLabel: "Testing an argument from consequences",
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
      label:
        "Where could each argument break: in its grounds (is a fact wrong?), in whether its rule fits this case (compare a clear case), or in similar cases (would the same reasoning hold up there)? Say what the case file shows.",
      shortLabel: "Where each argument breaks",
      required: true,
    },
    comparison: {
      type: "textarea",
      label:
        "Compare this case with three others from the chapter: Tarasoff, Marcus Dale, and the woman with a BRCA1 variant who won't tell her sisters. For each, name what made it come out as it did. Which features does Mrs. Pryor's case share with each: how serious the harm is, how likely, how soon, whether it can be prevented, whether the person at risk can protect herself, and who would cause it? Does the move from a cancer risk to a sudden-death risk in a child change the answer, or only the urgency?",
      shortLabel: "Testing a comparison",
      required: true,
      rows: 8,
    },
    "quiet-route": {
      type: "textarea",
      label:
        "Is it honest to order an ECG for Margaret, or to ask about her mother's sudden death, without giving the real reason? Use the distinction between lying, deceiving, and withholding if it helps.",
      shortLabel: "The quiet route",
      required: true,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? Most states leave this to doctors' judgment, and one court held that warning the patient is enough. Should the law require doctors to tell relatives when the risk is sudden death that a simple treatment can prevent, forbid it, or stay out? Should the answer differ for cancer risks?",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Mrs. Pryor and Her Sister",
    filename: "pryor-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "secret", "her-duty"] },
      { title: "3. Reasons and warrants", ids: ["warrant", "which-reason", "consequences"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "comparison", "quiet-route", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice"] },
    ],
  },
};
