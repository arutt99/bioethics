// The First Switch Operation: in 1985, a children's hospital heart team must decide whether a
// four-day-old baby will be its first patient for a new operation, and what his parents must be told.
//
// Committee consult for Chapter 19, Research on Human Subjects. Built from the archive case
// "(Intro) The Transposition of the Great Arteries" (Cases folder), which describes a real change of
// operation at a London children's hospital. The hospital, people, and scene are invented; every line
// is new. The published study behind the case (Bull et al., BMJ 2000) and the real outcome are in the
// Google Doc "ETHOS Case Instructor Notes – Ch19 – The First Switch Operation" in the instructor's Drive.
// Facts beyond the source were decided by Claude on 2026-12-09 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/switch-operation.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "switch-operation",
  version: "0.1-draft",
  title: "The First Switch Operation",
  versionNote: "Draft 0.1. The medical background needs a clinician's check, and the hospital, its people, and its policies are invented.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "The First Switch Operation",
    lead:
      "It is November 1985. A four-day-old boy has a heart defect that is fatal without surgery. For years, the hospital's surgeons have repaired it with an operation that saves almost every baby but leaves many with weak hearts in adulthood. A newer operation promises a normal heart for life, but surgeons everywhere have lost more babies while learning it. The chief surgeon wants this baby to be the hospital's first. The baby's cardiologist has asked the ethics committee whether that is research, and what his parents must be told before Monday.",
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
      summary: "Dr. Greer's account of Owen, the two operations, and her worry.",
      source: "Dr. Pamela Greer, pediatric cardiologist, Lakeshore Children's Hospital",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Owen Whitley, 4 days old, born at full term"],
            ["Date", "Thursday, November 14, 1985"],
            ["Planned surgery", "Monday, November 18"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Owen has transposition of the great arteries. A balloon procedure on his first day has kept him stable for now, but he needs an operation within weeks. Our standard is the Senning operation at one to three months of age. We have done about 120 here; fewer than one baby in twenty dies around the time of surgery.",
            "Dr. Lund, our chief surgeon, wants to stop doing the Senning for babies like Owen and switch to the arterial switch operation, done in the first two weeks of life. He believes it is better for these children over a lifetime, and the evidence from other centers is encouraging. He has trained for it, and he proposes Owen as our first.",
            "I don't think he is wrong about the long run. But every center that has made this change has lost more babies at first, while the team learned. I am not sure whether what Dr. Lund proposes is treatment or an experiment, whether it needs our research committee's approval, or what we owe Owen's parents before they sign.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["Should Owen be our first arterial switch on Monday? If he is, what must his parents be told, and does anyone besides the surgeon need to approve it?"],
        },
      ],
      notes:
        "The source gives the medical facts, the Senning's 5 to 10 percent mortality, the switch's better long-term outlook, the learning curve, and the later study. The hospital, the date, Owen, Dr. Greer, Dr. Lund, the numbers of past operations, and the decision point were decided by Claude 2026-12-09 – review. The real change at the London hospital began with a first elective switch in January 1986 (Bull et al. 2000).",
    },

    proposal: {
      kind: "record",
      look: "letter",
      title: "Dr. Lund's memo to the cardiac program",
      bandLabel: "Internal memo",
      summary: "Why he wants to change operations now, and how he has prepared.",
      source: "Dr. Anders Lund, chief of cardiac surgery, November 11, 1985",
      sections: [
        {
          paragraphs: [
            "The Senning has served us well, but we now know what happens to these children as adults. The right side of the heart, which the Senning asks to pump to the whole body, is not built for that job. Many of our Senning patients will develop failing hearts and dangerous rhythms in their twenties and thirties. The arterial switch puts each artery back where it belongs, so the left side pumps to the body as it should.",
            "I spent three weeks this spring with a team in another city that has done more than forty. I have practiced the coronary transfer, the hardest step, many times in the laboratory, and I have done two switch operations this year on older children with an additional hole in the heart, both of whom survived. Our anesthesia and ICU teams have reviewed the plan with me.",
            "I will not pretend the first cases carry no extra risk. Every center's early deaths have been higher. But if we wait until the risk is zero, we will never start, and every baby we give a Senning in the meantime carries the long-term cost. I propose that from Monday the switch becomes our standard operation for simple transposition.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-09 from the source's statement that surgeons had to gain experience on the job. His training, the two older-child cases, and the other center's numbers are decided – review.",
    },

    "consent-form": {
      kind: "record",
      look: "document",
      title: "Draft consent form for Owen's operation",
      bandLabel: "Consent form (draft)",
      summary: "The form Dr. Lund's office has prepared for the Whitleys to sign.",
      sections: [
        {
          rows: [
            ["Procedure", "Arterial switch operation for transposition of the great arteries"],
            ["Purpose", "To correct your child's heart defect so that blood flows normally."],
            ["Risks", "As with any heart operation, risks include bleeding, infection, problems with heart rhythm, damage to the brain or other organs, need for further surgery, and death."],
            ["Alternatives", "Other forms of surgical repair. Without surgery, most children with this condition die in the first year of life."],
            ["Statement", "I have had the chance to ask questions, and I agree to the operation described above."],
          ],
        },
      ],
      notes: "Drafted by Claude 2026-12-09 to give committees a document to test. It leaves out, on purpose, that Owen would be the first, the expected early mortality, and the Senning by name. Review.",
    },

    whitleys: {
      kind: "person",
      title: "Sean and Erin Whitley",
      role: "Owen's parents",
      summary: "What they have been told, and what they want to know.",
      questions: [
        {
          question: "What do you understand about the operation?",
          answer: [
            "Erin: That his two big arteries are hooked up backward, and the surgeon is going to switch them. Dr. Lund said it gives him the best chance of a normal life. He was very sure.",
            "Sean: He said it's the newer way to do it. We figured newer meant better.",
          ],
        },
        {
          question: "Has anyone mentioned another operation?",
          answer: ["Erin: Dr. Greer said there's an older operation that's been done for years. She said both work. We didn't really understand why there were two."],
        },
        {
          question: "Would it matter to you if Owen were the first baby here to have the new one?",
          answer: [
            "Sean: (long pause) Yes. Of course it would. I'd want to know that.",
            "Erin: I'd want to know how many babies die with each one. Here, not somewhere else. And whether there's somewhere that's done a lot of them. My sister lives near a big hospital two states over. We'd drive.",
          ],
        },
        {
          question: "What matters most to you?",
          answer: ["Erin: That he lives. And then that he gets to grow up and play and not be sick all the time. I don't know how to choose between those if I have to."],
        },
      ],
      notes: "Invented by Claude 2026-12-09; the source names no family. Review.",
    },

    hammond: {
      kind: "person",
      title: "Dr. Victor Hammond",
      role: "Chair, Committee for the Protection of Human Subjects (the hospital's research review board)",
      summary: "Why he thinks the change isn't research, and where he hesitates.",
      questions: [
        {
          question: "Does this need your committee's approval?",
          answer: [
            "In my view, no. Research is a planned activity designed to produce general knowledge: a protocol, a hypothesis, data collected for publication. Dr. Lund is choosing the operation he believes is best for each patient. Surgeons change their techniques all the time. If every new stitch had to come to my committee, nothing would get done and patients would be worse off.",
          ],
        },
        {
          question: "What if he plans to track the results?",
          answer: [
            "Every good surgeon tracks his results. Tracking doesn't make it research. If he wanted to randomize babies between the two operations, or publish a series, that would be different, and he'd need us.",
          ],
        },
        {
          question: "Is there anything that gives you pause?",
          answer: [
            "The national commission's report a few years ago said that radically new procedures should be studied formally early on, and that it's up to medical practice committees to insist. I've always thought that was aimed at drugs, not surgery. But I can see the argument.",
          ],
        },
      ],
      notes:
        "Invented by Claude 2026-12-09. His last answer paraphrases the Belmont Report's section on boundaries between practice and research (item 9). Review.",
    },

    "icu-nurse": {
      kind: "person",
      title: "Gloria Fenn, RN",
      role: "Nurse manager, cardiac intensive care unit",
      summary: "Whether the unit is ready for a newborn after this operation.",
      questions: [
        {
          question: "Is your unit ready?",
          answer: [
            "Mostly. We've cared for many babies after Sennings, but those babies are a few months old and bigger. A newborn after a switch is a different patient: tinier, and the first day after surgery is when the new coronary arteries either work or don't. We've had two teaching sessions. I'd feel better with a few more weeks and with one of the nurses from the other center here for the first case.",
          ],
        },
        {
          question: "Has anyone asked you whether to go ahead?",
          answer: ["Not until today."],
        },
      ],
      notes: "Invented by Claude 2026-12-09 to show that a learning curve belongs to a whole team, not one surgeon. Review.",
    },

    tga: {
      kind: "background",
      title: "Transposition and the two operations",
      summary: "What the defect is, what each operation does, and the long-term trade-off.",
      sections: [
        {
          heading: "What it is",
          paragraphs: [
            "In transposition of the great arteries, the two main arteries leaving the heart are switched. The artery that should take blood to the lungs to pick up oxygen leaves from the wrong side, so oxygen-poor blood goes back out to the body. Babies survive at first only because small openings let some blood mix. Without surgery, most die in the first months of life.",
          ],
        },
        {
          heading: "The Senning operation",
          paragraphs: [
            "Used since the late 1950s. The surgeon builds channels inside the heart's upper chambers so that blood is redirected to the right places. The arteries stay where they are. It is usually done in the first months of life, and in experienced hands few babies die around the time of surgery. But it leaves the right ventricle, the smaller pumping chamber, pumping to the whole body for life. Many patients later develop rhythm problems, narrowing of the new channels, or a failing pump, often in young adulthood.",
          ],
        },
        {
          heading: "The arterial switch operation",
          paragraphs: [
            "First done successfully in 1975 and taken up by more centers in the early 1980s. The surgeon cuts both great arteries and reattaches each to the correct chamber. The hardest step is moving the tiny coronary arteries, which feed the heart muscle itself, onto the new aorta. It must be done in the first weeks of life, while the left ventricle is still strong enough to take over. When it works, the heart's anatomy is close to normal. Centers starting the operation have reported more early deaths than with the Senning, falling as their experience grew.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "That a newer operation is better in every way. Here the trade-off is more risk now for a better heart later.",
            "That a surgeon's skill is the whole story. Results also depend on the anesthesia, ICU, and nursing teams, all of whom are learning too.",
            "That long-term results are known. In 1985 the oldest switch patients were about ten years old.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-09 from the source and general knowledge of the operations' history. Needs a clinician's check: the dates (Senning 1959, Jatene 1975), what was known in 1985, and the descriptions of late complications.",
    },

    model: {
      kind: "background",
      title: "A published estimate of the trade-off (1985)",
      summary: "How one surgical team modeled the two operations over a lifetime.",
      sections: [
        {
          paragraphs: [
            "In 1985, a surgical team at a London children's hospital published a model comparing the two operations over a lifetime. They assumed, cautiously, that a team starting the switch might lose as many as 40 of every 100 babies around the time of surgery, compared with about 2 of 100 for the Senning, but that switch survivors would face far lower yearly risks afterward.",
          ],
        },
        {
          rows: [
            ["Senning (assumed)", "Early deaths about 2 in 100; afterward, a 2 percent yearly risk of death. Estimated life expectancy: about 36 years."],
            ["Arterial switch (assumed)", "Early deaths up to 40 in 100; afterward, a 0.3 percent yearly risk. Estimated life expectancy: about 38 years."],
          ],
        },
        {
          paragraphs: [
            "Even with that very high early death rate assumed, the model favored the switch over a lifetime. The figures were estimates built on assumptions, not measured outcomes, and the switch's long-term risks were not yet known.",
          ],
        },
      ],
      notes:
        "Restates the 1985 model as reported in Bull et al., BMJ 2000;320:1168–73 (Figure 4 and text, checked 2026-12-09): operative mortality 2% and 40%, late hazards 2% and 0.3% per year, life expectancy 36.4 and 38.1 years. Verify against the paper. Students don't see the later outcome; it is in the instructor notes.",
    },

    belmont: {
      kind: "policy",
      title: "The Belmont Report on practice and research",
      bandLabel: "National guidance (1979)",
      summary: "How the national commission drew the line between treatment and research.",
      sections: [
        {
          paragraphs: [
            "The Belmont Report defines practice as interventions designed solely to improve the well-being of an individual patient, with a reasonable expectation of success. Research is an activity designed to test a hypothesis and contribute to generalizable knowledge, usually set out in a formal protocol.",
            "The report adds that when a clinician departs significantly from standard practice, the innovation doesn't by itself count as research; being new or untested doesn't make a procedure research. But it states that \"radically new procedures\" should be made the object of formal research at an early stage to find out whether they are safe and effective, and that medical practice committees have a responsibility to insist that a major innovation be brought into a formal research project.",
          ],
        },
      ],
      notes:
        "Paraphrases the Belmont Report, Part A, \"Boundaries Between Practice and Research\" (1979), with one short quotation. Verify the wording against the report before release.",
    },

    "hospital-policy": {
      kind: "policy",
      title: "Lakeshore Children's Hospital: research review and new procedures",
      bandLabel: "Hospital policy",
      summary: "What the hospital's rules require, and what they leave out.",
      sections: [
        {
          items: [
            "All research involving patients must be approved by the Committee for the Protection of Human Subjects before it begins. Research means a systematic investigation designed to develop or contribute to generalizable knowledge.",
            "A clinical procedure chosen by a physician for the benefit of an individual patient is not research, even if the procedure is new to the hospital.",
            "Department chiefs are responsible for the competence of their staff in new procedures.",
            "Informed consent for any operation must include its nature, its significant risks, and reasonable alternatives.",
          ],
        },
      ],
      notes: "Invented by Claude 2026-12-09, modeled on the federal definition of research in 45 CFR 46 as it stood in the 1980s. Check the definition's 1981 wording.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "proposal", "whitleys"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: do the switch on Monday, do a Senning in a few weeks, or refer Owen to a center with more experience.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Owen, his parents, the babies who come after him, Dr. Lund's team, and the hospital." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by checking whether it applies, giving it backing, or weighing reasons, and who decides by finding out what the law or policy says.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "research-word"] }],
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
        { type: "prompts", ids: ["warrant", "belmont-principles"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "consent-test", "rule-right"] }],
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
          to: "Dr. Pamela Greer and Dr. Anders Lund",
          fields: [
            { key: "question", label: "Ethical question", help: "One sentence." },
            { key: "facts", label: "Relevant facts", help: "Only the facts the recommendation depends on." },
            { key: "recommendation", label: "Recommendation", help: "What should happen for Owen, and what should happen for the babies after him." },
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
              help: "The rule the recommendation turns on, such as the hospital's line between practice and research, and whether it is right as written.",
            },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes the people it goes against." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, when the committee will check back, and what would change the recommendation." },
          ],
        },
        { type: "prompts", ids: ["parents-words"] },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "What has to be decided before Monday, and what is a decision about Owen versus a decision about the program?",
      shortLabel: "The decision",
      required: true,
    },
    deciders: {
      type: "textarea",
      label: "Who decides each part of this decision, who should be heard without deciding, and when is it due?",
      shortLabel: "Who decides",
      help: "Think about the Whitleys, Dr. Lund, Dr. Greer, the research review board, the ICU team, and future babies.",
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
      label: "Name each disagreement in the case. Is each about a fact, a word, a rule (whether it applies, whether it's right, or which reason should win), or who decides? How would each be settled? Which missing fact, if any, would flip the decision?",
      shortLabel: "The disagreements",
      required: true,
    },
    "research-word": {
      type: "textarea",
      label:
        "Dr. Hammond says this is practice, not research. Using the Belmont Report's definitions (item 9), make the best case that he is right, and the best case that he is wrong. Which facts in the case file decide it?",
      shortLabel: "Treatment or research?",
      help: "Is Dr. Lund's goal only Owen's welfare? What does each new switch operation teach the team, and who is that knowledge for?",
      required: true,
      rows: 6,
    },
    warrant: {
      type: "textarea",
      label: "Lay out Dr. Lund's argument for starting with Owen on Monday. State the claim, its grounds, and its warrant. Add its \"unless\": when would the argument stop working?",
      shortLabel: "Dr. Lund's argument",
      required: true,
    },
    "belmont-principles": {
      type: "textarea",
      label:
        "Run the three Belmont principles. Respect for persons: what would the Whitleys need to know for their consent to be informed? Beneficence: does the expected benefit justify the risk, and to whom? Justice: the first babies bear the learning-curve risk, and later babies get the benefit. Is that fair, and could it be shared differently?",
      shortLabel: "The three principles",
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
      label: "Where could each argument break: in its grounds (is a fact wrong?), in whether its rule fits this case (compare a clear case), or in similar cases (would the same reasoning hold up there)? Say what the case file shows.",
      shortLabel: "Where each argument breaks",
      help: "Is there honest disagreement among experts about which operation is better for a baby like Owen? Does the answer change over a lifetime versus the first month?",
      required: true,
    },
    "consent-test": {
      type: "textarea",
      label:
        "Test the draft consent form (item 3) against what the Whitleys say they want to know (item 4). List what it leaves out. For each, would a reasonable parent want to know it before deciding?",
      shortLabel: "Testing the consent form",
      required: true,
      rows: 6,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? The hospital's policy says a new procedure chosen for the patient's benefit isn't research, however new it is to the hospital. The Belmont Report says radically new procedures should be studied formally early on. Give the strongest argument for the hospital's line, and the strongest against it. Would you change the policy, and how?",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
    "parents-words": {
      type: "textarea",
      label: "Write what Dr. Greer or Dr. Lund should tell the Whitleys tomorrow about the choice in front of them.",
      shortLabel: "Words for the Whitleys",
      required: true,
      rows: 6,
    },
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: The First Switch Operation",
    filename: "switch-operation-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "research-word"] },
      { title: "3. Reasons and warrants", ids: ["warrant", "belmont-principles"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "consent-test", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice", "parents-words"] },
    ],
  },
};
