// Three Candidates for the Liver List: a transplant program's selection committee must decide
// which of three patients to place on the waiting list, and asks the ethics committee to advise.
//
// Committee consult for Chapter 20, Scarce Resources. Built from the archive cases
// "(Transplantation Ethics) God Committee" (Part I) and "God Committee Pt. II" (Cases folder),
// combined, renamed, and updated for 2026, with every line written fresh. Part II's disclosure
// is a staged reveal.
// The answer key, debrief, and items to verify are in the Google Doc
// "ETHOS Case Instructor Notes – Ch20 – Three Candidates for the Liver List" in the instructor's Drive.
// Facts beyond the source were decided by Claude on 2026-12-09 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/liver-committee.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "liver-committee",
  version: "0.1-draft",
  title: "Three Candidates for the Liver List",
  versionNote: "Draft 0.1. The medical background needs a clinician's check, and the program's policy is invented for this case.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Three Candidates for the Liver List",
    lead:
      "A liver transplant program meets this afternoon to decide whether three patients will be placed on the national waiting list. A 19-year-old college student has acute liver failure after an overdose of a pain reliever. A man serving a prison sentence for murder has cirrhosis from an inherited disease. A single mother of three has missed appointments because she lives two hours away and has no car. There are far fewer livers than people who need them, and every patient listed competes for the same organs. The program has asked the ethics committee for its advice before it votes.",
  },

  caseFile: {
    heading: "Case file",
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request from the selection committee",
      bandLabel: "Consultation request",
      summary: "Dr. Brandon Achebe's question, and why the vote can't wait.",
      source: "Dr. Brandon Achebe, medical director, liver transplant program",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Meeting", "Liver selection committee, Thursday, 3 p.m."],
            ["Members", "Two transplant surgeons, two hepatologists, a transplant psychologist, a social worker, a nurse coordinator, a pharmacist, and a financial counselor"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "All three candidates below are medically suitable for a transplant. Each also raises a question that is not strictly medical, and members of my committee disagree about how much weight those questions should carry. Mr. Kessler cannot wait: without a liver in the next few days, he will very likely die. The other two can wait weeks, though both are getting sicker.",
            "We can list any, all, or none. We can also defer a candidate, which means telling them what they need to do and reconsidering them later.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["Which of these patients should we list today, and on what grounds? We would also welcome your view of our psychosocial criteria."],
        },
      ],
      notes: "The structure (a monthly listing meeting, list any, all, or none) restates Part I. The names, the committee's makeup, and the timing were decided by Claude 2026-12-09 – review.",
    },

    kessler: {
      kind: "record",
      look: "chart",
      title: "Candidate summary: Noah Kessler",
      bandLabel: "Candidate summary",
      summary: "19, acute liver failure after an acetaminophen overdose.",
      sections: [
        {
          rows: [
            ["Age", "19, sophomore at the state university"],
            ["Diagnosis", "Acute liver failure after taking about 36 extra-strength acetaminophen tablets over an hour, five days ago. Now confused and needing ICU care. Meets criteria for the most urgent listing category."],
            ["Expected outcome", "Without a transplant: likely death within days. With one: about 8 in 10 alive at one year in similar patients."],
            ["His account", "Says he took the pills for a migraine that wouldn't stop and didn't know the dose could hurt him. Denies wanting to die."],
            ["Psychiatry", "History of depression treated with medication until a year ago, and of daily cannabis use. Psychiatrist cannot rule out a suicide attempt; recommends close psychiatric follow-up whatever is decided."],
            ["Support", "Parents at the bedside every day; both say they will move him home and manage his medications."],
          ],
        },
      ],
      notes:
        "Restates Part I's 18-year-old (37 tablets in an hour for a headache, depression, cannabis, supportive parents), renamed and aged 19. The outcome figure, the urgent category, and the psychiatry note were drafted by Claude 2026-12-09 – review; the one-year survival figure needs a source.",
    },

    corrigan: {
      kind: "record",
      look: "chart",
      title: "Candidate summary: Wade Corrigan",
      bandLabel: "Candidate summary",
      summary: "34, in prison, cirrhosis from an inherited iron disorder.",
      sections: [
        {
          rows: [
            ["Age", "34"],
            ["Diagnosis", "Cirrhosis caused by hereditary hemochromatosis, an inherited condition in which the body stores too much iron, which builds up and scars the liver. Fluid in the abdomen and episodes of confusion from liver failure. Not caused by drinking or drug use."],
            ["Expected outcome", "Without a transplant: likely death within a year, possibly months. With one: outcomes similar to other cirrhosis patients his age."],
            ["History", "Convicted of murder at 19; eight more years to serve. Used drugs before prison; regular prison testing has been negative for 14 years. Works in the prison library."],
            ["Practical", "The state department of corrections will pay for the transplant and transport him to all appointments. His father has asked the governor for early release because of his illness; no answer yet."],
          ],
        },
      ],
      notes:
        "Restates Part I's prisoner (murder conviction at 19, eight years left, hemochromatosis cirrhosis with ascites and encephalopathy, past drug use, the father's petition), renamed and aged 34. Part I says \"juvenile hemochromatosis\"; changed to hereditary hemochromatosis to fit an adult's course – review. Payment, transport, testing, and the library job were decided by Claude 2026-12-09 – review.",
    },

    duffy: {
      kind: "record",
      look: "chart",
      title: "Candidate summary: Angela Duffy",
      bandLabel: "Candidate summary",
      summary: "41, single mother of three, autoimmune hepatitis, missed appointments.",
      sections: [
        {
          rows: [
            ["Age", "41"],
            ["Diagnosis", "Cirrhosis from autoimmune hepatitis, in which the immune system attacks the liver. Getting worse over the past year despite medication."],
            ["Expected outcome", "Without a transplant: likely death within one to two years. With one: good outcomes are expected; autoimmune hepatitis can return in a new liver but is usually controllable."],
            ["Adherence", "Takes her medications reliably, by pharmacy records. Missed 4 of 11 clinic visits and two important blood tests over two years; she lives two hours away, has no car, and has three children, ages 6, 9, and 13."],
            ["Recent", "Has attended every visit for four months, since the program's social worker arranged rides through her insurance, and has met with the program's counselor three times."],
          ],
        },
      ],
      notes:
        "Restates Part I's Ms. Carter (40, single mother of three, autoimmune hepatitis, missed appointments from transport and childcare, recent improvement and counseling), renamed. The figures were drafted by Claude 2026-12-09 – review.",
    },

    "sw-addendum": {
      kind: "record",
      look: "chart",
      title: "Social work addendum: Noah Kessler",
      bandLabel: "Addendum, 1:40 p.m.",
      summary: "Something Noah mentioned this morning, and a committee member's memo.",
      revealAfter: "initial-view",
      sections: [
        {
          heading: "Social worker's note",
          paragraphs: [
            "During this morning's interview, when asked how he pays for school, Noah said, almost in passing, that he has been selling his prescription ADHD pills and \"some other stuff\" to people in his dorm, and that he plans to stop because \"it's too much stress.\" His parents were not in the room and don't know. He asked me not to tell them.",
          ],
        },
        {
          heading: "Memo from Dr. Ilse Brandvold, transplant psychologist, to the committee",
          paragraphs: [
            "I recommend we decline to list Mr. Kessler. Selling drugs is illegal and dangerous. A young man who has been dealing is at real risk of being assaulted, arrested, or killed, of relapsing into heavy drug use, and of missing the medications and visits a new liver depends on. A liver given to him is a liver that could have saved someone more likely to keep it. We should not reward lawbreaking with a scarce organ.",
          ],
        },
      ],
      notes:
        "Restates Part II's disclosure (a candidate mentions he plans to stop selling drugs) and the committee member's argument that the organ would be wasted, moved onto the Part I student and renamed. Making it a staged reveal was Claude's choice, 2026-12-09 – review.",
    },

    "noah-parents": {
      kind: "person",
      title: "Noah Kessler and his parents",
      role: "Candidate and family",
      summary: "What Noah says about the overdose, and what his parents promise.",
      questions: [
        {
          question: "Noah, can you tell us what happened?",
          answer: [
            "I had the worst headache of my life for three days. I just kept taking them. I know how it looks. I wasn't trying to die. I'm scared now, if that tells you anything.",
          ],
        },
        {
          question: "Mrs. Kessler, what will happen after he leaves the hospital?",
          answer: ["He comes home. We'll be with him for every pill and every appointment for as long as it takes. He's nineteen. He's a kid. Please don't decide his whole life on one terrible week."],
        },
      ],
      notes: "Drafted by Claude 2026-12-09 from Part I's statement that he denied suicidal intent and that his parents were supportive. Review.",
    },

    "duffy-interview": {
      kind: "person",
      title: "Angela Duffy",
      role: "Candidate",
      summary: "Why she missed appointments, and what she says has changed.",
      questions: [
        {
          question: "Why did you miss appointments?",
          answer: [
            "Two hours each way and no car. If my neighbor couldn't drive me, I couldn't come. And if one of the kids was sick, who was going to watch them? I never stopped my pills. I'd rather miss a doctor than miss my kids' school pickup with nobody else to get them.",
          ],
        },
        {
          question: "What's different now?",
          answer: ["The rides. Somebody finally told me my insurance would pay for them. And my sister moved in with us in August. I'll do whatever you need me to do. I want to see my kids grow up."],
        },
      ],
      notes: "Drafted by Claude 2026-12-09 from Part I's description of her barriers and commitment. The sister moving in was decided – review.",
    },

    "corrigan-interview": {
      kind: "person",
      title: "Wade Corrigan",
      role: "Candidate (interviewed by video from the prison infirmary)",
      summary: "What he says about his crime and his chances.",
      questions: [
        {
          question: "How do you think about your conviction, in light of this?",
          answer: [
            "I killed a man when I was nineteen. I was high and I was stupid and it's the worst thing I'll ever do. I don't ask anybody to forget it. I've been sober since. I'm not asking for a liver because I deserve one. I'm asking because I'm sick, same as anybody else on your list.",
          ],
        },
        {
          question: "How would you manage care after a transplant?",
          answer: ["The prison runs my life. I get my pills at the same window every day. Honestly, nobody on your list is going to have a more regular schedule than me."],
        },
      ],
      notes: "Drafted by Claude 2026-12-09. Review.",
    },

    allocation: {
      kind: "background",
      title: "How listing and allocation work",
      summary: "What the selection committee decides, and what the national system decides.",
      sections: [
        {
          heading: "Two separate decisions",
          paragraphs: [
            "In the United States, each transplant program decides whom to list: who is a suitable candidate. Once someone is listed, a national system decides who is offered each donated liver, mostly by how sick each patient is (a score based on blood tests), how close they are to the donor hospital, and blood type. The program doesn't choose which listed patient gets which liver. Its power is at the door.",
          ],
        },
        {
          heading: "Why listing still rations",
          paragraphs: [
            "About 10,000 people join the liver waiting list each year, and there are not enough livers for everyone; some die waiting or become too sick for surgery. Every listed patient competes with the others for the same supply, so a listing decision is also a decision about who gets a chance at a scarce resource.",
          ],
        },
        {
          heading: "Acute liver failure",
          paragraphs: [
            "Patients with sudden liver failure who are expected to die within days go to the top of the list. A transplant for one of them can mean a liver does not go to a patient with cirrhosis who is also very sick.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "That the committee picks who gets each liver. It decides only who may compete.",
            "That a prison sentence rules someone out. National rules don't exclude prisoners, and some have received transplants.",
            "That psychosocial criteria are standardized. Programs use their own, and they vary.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-09. Needs a check against current OPTN liver allocation policy (MELD 3.0, acuity circles, Status 1A) and current waiting-list numbers; the 10,000 figure is a placeholder and must come from a source.",
    },

    "program-policy": {
      kind: "policy",
      title: "Program policy: psychosocial criteria for listing",
      bandLabel: "Program policy",
      summary: "The criteria the selection committee is supposed to apply.",
      sections: [
        {
          heading: "A candidate may be declined or deferred if any of the following applies",
          items: [
            "Active substance use, or substance use within the past six months, without a treatment plan.",
            "A documented pattern of not following medical recommendations, including missed appointments.",
            "Lack of an identified caregiver who can provide support for at least three months after transplant.",
            "Ongoing behavior that places the graft at serious risk.",
          ],
        },
        {
          heading: "Factors that may not be considered",
          items: ["Race, sex, religion, national origin, or ability to pay beyond what the program's financial policy requires.", "A candidate's perceived social worth or past contributions to society."],
        },
      ],
      notes: "Invented by Claude 2026-12-09, modeled on common program criteria. Not a real program's policy; say so in class.",
    },

    "optn-paper": {
      kind: "policy",
      title: "National ethics guidance on non-medical listing criteria",
      bandLabel: "Professional guidance",
      summary: "What the national transplant network's ethics committee has said about prison, behavior, adherence, and support.",
      sections: [
        {
          paragraphs: [
            "The Ethics Committee of the Organ Procurement and Transplantation Network, the national body that sets transplant rules, has written guidance on the non-medical criteria programs use. In summary:",
          ],
          items: [
            "Incarceration: being in prison should not, by itself, keep someone from being considered for a transplant. Programs should work with prisons to plan care after transplant.",
            "Behavior that may harm the graft, such as substance use: it may count only when it is ongoing, untreated, and likely to harm the outcome, and only where the evidence supports it. A past behavior that has been addressed should not disqualify someone by itself.",
            "Adherence: there are few reliable predictors. Missed care should be read in light of barriers such as transportation and money, and programs should help candidates overcome them.",
            "Social support: the evidence that it predicts survival is limited, and requiring it can disadvantage people with few resources. Access should not depend on showing social support; programs should assess whether needs after surgery can be met and offer help.",
          ],
        },
      ],
      notes:
        "Paraphrases the OPTN Ethics Committee white paper \"General Considerations in Assessment for Transplant Candidacy\" (summary on hrsa.gov, checked 2026-12-09). Verify against the full paper before release.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "kessler", "corrigan", "duffy"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "reveal",
          after: "initial-view",
          heading: "New in the case file",
          locked: "Item 11 joins the case file once you write your first view.",
          blocks: [{ type: "items", ids: ["sw-addendum"] }],
        },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List the decisions the committee could make. An option can cover all three candidates, such as \"list two now, defer one with conditions.\""],
          nameHelp: "For example: list all three; list Noah and Ms. Duffy and defer Mr. Corrigan; or list on medical grounds alone.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For each candidate, for other patients waiting, and for public trust in the program." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by checking whether it applies, giving it backing, or weighing reasons, and who decides by finding out what the law or policy says.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "medical-or-social"] }],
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
        { type: "prompts", ids: ["principles", "warrant"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "firefighter", "seattle", "rule-right"] }],
    },
    {
      id: "q5",
      title: "What should be done, what is still owed, and what would change my mind?",
      introduction: [
        "Choose from your own options, then write the consult note. Its last parts are the rest of question 5: why the recommendation wins, why the other side doesn't, whether the rule it turns on holds up, what it still owes, and what would change it.",
      ],
      blocks: [
        { type: "prompts", ids: ["choice", "each-candidate"] },
        { type: "dissent" },
        {
          type: "consultNote",
          to: "Dr. Brandon Achebe and the liver selection committee",
          fields: [
            { key: "question", label: "Ethical question", help: "One sentence." },
            { key: "facts", label: "Relevant facts", help: "Only the facts the recommendation depends on." },
            { key: "recommendation", label: "Recommendation", help: "List, defer, or decline for each candidate, and any conditions." },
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
              help: "The program's psychosocial criteria, and whether they are right as written.",
            },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes the candidates it goes against, and the patients already waiting." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, when the committee will check back, and what would change the recommendation." },
          ],
        },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "What exactly is the selection committee deciding today, and what is it not deciding?",
      shortLabel: "The decision",
      help: "The background item (item 8) explains the difference between listing and allocation.",
      required: true,
    },
    deciders: {
      type: "textarea",
      label: "Who decides each part of this decision, who should be heard without deciding, and when is it due?",
      shortLabel: "Who decides",
      help: "Think about the selection committee, the national system, the candidates, their families, and patients already waiting.",
      required: true,
    },
    "initial-view": {
      type: "textarea",
      label: "Your committee's first view of each candidate, before you've opened much of the case file. It's fine if it changes.",
      shortLabel: "First view",
      required: true,
    },
    disagreements: {
      type: "textarea",
      label: "Name each disagreement in the case. Is each about a fact, a word, a rule (whether it applies, whether it's right, or which reason should win), or who decides? How would each be settled? Which missing fact, if any, would flip the decision?",
      shortLabel: "The disagreements",
      required: true,
    },
    "medical-or-social": {
      type: "textarea",
      label:
        "For each candidate, sort the concerns into those that bear on how well a new liver will work (medical, or behavior that affects the graft) and those that are judgments about the person (social worth). Which concerns are hard to sort, and why?",
      shortLabel: "Medical or social?",
      help: "Item 11 is new since your first view.",
      required: true,
      rows: 7,
    },
    principles: {
      type: "textarea",
      label:
        "Run the four groups of principles from the chapter (treating people equally, favoring the worst off, maximizing benefits, rewarding usefulness). Which would favor each candidate, and which would count against each? Which principle does the program's policy rely on most?",
      shortLabel: "The four groups of principles",
      required: true,
      rows: 7,
    },
    warrant: {
      type: "textarea",
      label: "Lay out Dr. Brandvold's argument for declining Noah (item 11). State the claim, its grounds, and its warrant. Add its \"unless\": when would the argument stop working?",
      shortLabel: "Dr. Brandvold's argument",
      required: true,
    },
    strongest: {
      type: "textarea",
      label: "State the strongest case for the position your committee is leaning against, for the candidate you found hardest.",
      shortLabel: "Strongest case for the other side",
      required: true,
    },
    breaks: {
      type: "textarea",
      label: "Where could each argument break: in its grounds (is a fact wrong?), in whether its rule fits this case (compare a clear case), or in similar cases (would the same reasoning hold up there)? Say what the case file shows.",
      shortLabel: "Where each argument breaks",
      required: true,
    },
    firefighter: {
      type: "textarea",
      label:
        "Test Dr. Brandvold's warrant on another case. Suppose a candidate were a firefighter whose job carries a higher risk of injury and death than dealing drugs in a dorm. If danger to the new liver is the reason, would the same rule decline the firefighter? If not, what else is the argument really resting on?",
      shortLabel: "The firefighter test",
      required: true,
      rows: 6,
    },
    seattle: {
      type: "textarea",
      label:
        "Compare this meeting with the Seattle dialysis committee of 1962. Name one way the liver committee is safer from judging social worth, and one way the same danger has come back. Which candidate is most exposed to it?",
      shortLabel: "Comparing Seattle",
      required: true,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? Compare the program's psychosocial criteria (item 9) with the national ethics guidance (item 10). Which criteria hold up, and which would you rewrite? Pick one and write the new version.",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
    "each-candidate": {
      type: "textarea",
      label: "For each candidate: list, defer, or decline, and the one reason that decides it. If you defer, say what would have to happen.",
      shortLabel: "Each candidate",
      required: true,
      rows: 6,
    },
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Three Candidates for the Liver List",
    filename: "liver-committee-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "medical-or-social"] },
      { title: "3. Reasons and warrants", ids: ["principles", "warrant"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "firefighter", "seattle", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice", "each-candidate"] },
    ],
  },
};
