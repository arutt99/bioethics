// Marion Downs and Miss Jenkins: a community health nurse is asked to sign a referral
// for guardianship of a 72-year-old woman who lives in a very dirty room and wants to be left alone.
//
// Committee consult for Chapter 4, Stories, Words, and Seeing. Built from
// "ETHOS Case Draft – Ch04 – Marion Downs and Miss Jenkins (0.1)" in the instructor's Drive,
// which restates "The Patient Who Did Not Want to Be Clean".
// Teaching notes, the debrief, and the items to verify stay in that Google Doc.
// Facts beyond the source were decided by Claude on 2026-12-05 and await the instructor's review.
// The background item needs a check of its definitions and a clinician's check.
// Version 0.2 on ETHOS (2026-12-07) follows the draft's later changes: the question wording
// used in Chapter 3, an "Is the rule right?" prompt in question 4, and a consult-note field on
// whether the rule holds up.
//
// Build: node tools/build-activity.mjs cases/downs-jenkins.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "downs-jenkins",
  version: "0.2-draft",
  title: "Marion Downs and Miss Jenkins",
  versionNote:
    "Draft 0.2. Some facts, the background, and the law are still being checked.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Marion Downs and Miss Jenkins",
    lead:
      "A community health nurse has a referral form on her desk that her supervisor wants signed by Friday. It asks the county to consider appointing a guardian and conservator for Sadie Jenkins, 72, who lives alone in a one-room apartment that her neighbors say smells, crawls with cockroaches, and hasn't been cleaned in years. Miss Jenkins is in good health, pays her rent, and says she is comfortable and wants to be left alone. If the referral goes forward, she could lose the right to decide where she lives, how she spends her money, and who comes through her door. The nurse has asked the ethics committee whether she should sign.",
    sections: [
      {
        heading: "Your role",
        paragraphs: [
          "You are members of the community health center's ethics committee. Marion Downs, the nurse, has asked for your advice. Whether a guardian is appointed is finally up to a court, and how Miss Jenkins lives is, for now, up to her. Your job is to say whether Ms. Downs should sign the referral, sign a different one, or do something else, and what the referral or chart should say about Miss Jenkins.",
        ],
      },
      {
        heading: "What you will produce",
        paragraphs: [
          "Work through the five questions in any order. Open the case file whenever a question sends you looking. At the end you will download a consultation report with your options, your recommendation, the committee's vote, a short consult note for Ms. Downs and her supervisor, and your own rewrite of the referral note.",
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
      "Split the items among the committee, read them, and report back. Item 4 is the draft referral; everyone should read it. Come back here whenever a question sends you looking.",
    ],
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request for ethics consultation",
      bandLabel: "Consultation request",
      summary: "Ms. Downs's request to the committee, and the question she wants answered.",
      source: "Marion Downs, RN, community health nurse",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Sadie Jenkins, 72, seen in the health center's hypertension clinic and visited at home three times since"],
            ["Time", "Tuesday afternoon"],
            ["Deadline", "Her supervisor wants the referral signed and sent by Friday"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Miss Jenkins doesn't need my visits anymore. Her blood pressure is under control, and I was about to close her case. But her landlord and her neighbors keep calling us to \"do something\" about how she lives, and my supervisor has drafted a referral to the public guardian for me to sign.",
            "If I sign it, Miss Jenkins could end up with a guardian deciding where she lives and a conservator controlling her money. She says she's comfortable and doesn't want anyone's help. I'm not sure it's my place to take that away from her, and I'm not sure it isn't. I also have other patients who need nursing care badly, and this will take days.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["Should I sign?"],
        },
      ],
      notes: "Facts restate the source. The Friday deadline and putting them in her voice are drafted. The source's \"community fiduciary\" is rendered as \"public guardian\".",
    },

    "home-visits": {
      kind: "record",
      look: "chart",
      title: "Home visit notes, three visits",
      bandLabel: "Home visit notes",
      summary: "What Ms. Downs saw in Miss Jenkins's room and how she lives.",
      sections: [
        {
          rows: [
            ["Home", "One room in a small apartment building. Bed, refrigerator, table, chair, lamp, and a small sink. No stove."],
            ["Meals", "The landlord supplies two meals a day."],
            ["Income", "Social Security and food assistance (SNAP, formerly food stamps), enough for her needs"],
            ["How long", "Has lived this way for more than 10 years. No living relatives."],
            ["Bathroom", "Shared with two other tenants, down the hall. An unemptied bedpan often sits beside her bed."],
            ["Room", "Strong odor from long-built-up dust, dirt, and mold. Cockroaches visible."],
            [
              "Person",
              "Wore the same soiled clothes at every visit. Has not bathed or washed her hair in a long time. Nails and dentures not cleaned. Toenails long enough to have pushed through the canvas of her tennis shoes, which seem to be the only shoes she likes to wear.",
            ],
            ["Offers made", "Homemaker services, counseling, senior citizens' groups. All declined. She says she is comfortable and doesn't want or need help."],
          ],
        },
      ],
      limits: [
        "Why she lives this way.",
        "Whether she could do these things and chooses not to.",
        "Whether the conditions are getting worse or have been the same for years.",
      ],
    },

    clinic: {
      kind: "record",
      look: "chart",
      title: "Hypertension clinic summary",
      bandLabel: "Clinic summary",
      summary: "Why Ms. Downs was visiting, and what has and hasn't been checked.",
      sections: [
        {
          rows: [
            ["Treatment", "Recent treatment for high blood pressure in the health center's hypertension clinic. Home visits to check vital signs and the effects of her medicine."],
            ["Progress", "Excellent. Blood pressure now controlled. Further nursing visits not needed."],
            ["General health", "Good"],
            ["Medicines", "Took them as prescribed between visits; pill counts matched at each visit."],
            ["Not done", "A cognitive screen or capacity assessment. A foot exam."],
          ],
        },
      ],
      limits: ["Whether she can make decisions about her own care, which no one has assessed.", "What condition her feet are in."],
      notes: "Source, except the medicines and not-done rows (decided by Claude 2026-12-05; review).",
    },

    referral: {
      kind: "record",
      look: "letter",
      title: "Draft referral to the county public guardian",
      bandLabel: "Draft referral, not yet sent",
      summary: "The referral Ms. Downs has been asked to sign. Everyone should read this one.",
      source: "Prepared by Denise Alvarez, RN, nursing supervisor, for Marion Downs's signature",
      sections: [
        {
          heading: "Referral text",
          paragraphs: [
            "72-year-old female living in squalor in a single room. Severe self-neglect: poor hygiene, soiled clothing, unemptied bedpan, overgrown toenails. Apartment infested with roaches; landlord and neighbors report she is a health hazard to the building. Patient is noncompliant with all offered services and refuses help. Unable to care for herself. No family. Recommend evaluation for guardianship of the person and conservatorship of the estate for her safety.",
          ],
        },
      ],
      limits: ["Who wrote each claim, and what each one rests on."],
      notes: "Invented for committees to test (drafted by Claude 2026-12-05; review).",
    },

    jenkins: {
      kind: "person",
      title: "Sadie Jenkins",
      role: "Patient",
      summary: "How she sees her life, and what she will and won't accept.",
      questions: [
        {
          question: "How are things at home?",
          answer: ["I'm fine. I've lived here more than ten years, and nobody bothered me about it until I went to the clinic for my blood pressure."],
        },
        {
          question: "Your neighbors say the smell and the roaches are a problem.",
          answer: ["They've got roaches too. Everybody on this block does. Mr. Kostas brings my supper, and I pay my rent on the first of the month, every month."],
        },
        {
          question: "Why the bedpan?",
          answer: ["The bathroom's down the hall, and I share it. At night it's too much trouble to walk down there. I empty it when I get to it."],
        },
        {
          question: "What about washing and your clothes?",
          answer: ["I wash at the sink when I feel like it. I don't care for that tub down the hall. Other people use it, and it's cold."],
        },
        {
          question: "Your shoes look painful.",
          answer: ["These are the only ones that don't pinch. My feet don't bother me much. I can't bend down like I used to."],
        },
        {
          question: "Would you take any of the help Ms. Downs offered?",
          answer: ["I don't want strangers in my room, and I don't need counseling. I'm not crazy."],
        },
        {
          question: "Is there anything you would accept?",
          answer: ["If somebody wanted to spray for the bugs, I wouldn't stop them, as long as they don't throw my things out."],
        },
        {
          question: "What matters most to you?",
          answer: ["Being left alone in my own place. My mother died in the county home, and I'm not going there."],
        },
      ],
      notes:
        "Her comfort, the ten years, \"too much trouble\", the shoes, and refusing help restate the source. The wording and the other answers are drafted; the feet and pest-spraying answers were decided by Claude 2026-12-05. Review all.",
    },

    downs: {
      kind: "person",
      title: "Marion Downs",
      role: "Community health nurse",
      summary: "What she has seen, what worries her, and what the referral would cost.",
      questions: [
        {
          question: "Does Miss Jenkins seem confused?",
          answer: [
            "Not to me. In three visits she knew the date, knew her medicines, and asked what her blood pressure numbers meant. I haven't done a formal memory test. It never seemed called for.",
          ],
        },
        {
          question: "What worries you about how she lives?",
          answer: [
            "Her feet, mostly. Nails that long can cut the skin or make someone fall, and a cut that gets infected at her age is serious. The mold and the dirt are unpleasant, but I can't point to anything they're doing to her health right now.",
          ],
        },
        {
          question: "What would a referral mean for her?",
          answer: [
            "The county would look into whether she can manage her own care and money. If a court agrees she can't, it can appoint a guardian to make decisions about her care and where she lives, and a conservator to handle her money. Either could decide she should move.",
          ],
        },
        {
          question: "What does this cost you?",
          answer: [
            "A referral like this means a day or more of paperwork, calls, and probably a court visit. I have patients with wounds that need dressing and a new diabetic who is just learning to give herself insulin. Every hour on this comes out of theirs.",
          ],
        },
      ],
      notes: "The cost to her other patients restates the source. The rest is drafted; the first answer was decided by Claude 2026-12-05. Review all; the second needs a clinician's check.",
    },

    alvarez: {
      kind: "person",
      title: "Denise Alvarez",
      role: "Nursing supervisor",
      summary: "Why she drafted the referral.",
      questions: [
        {
          question: "Why did you draft the referral?",
          answer: [
            "Mr. Kostas called me twice last week. If she falls in that room and isn't found for three days, the first question will be why the nurse who was in her apartment did nothing.",
          ],
        },
        {
          question: "She says she's comfortable.",
          answer: ["People in her condition often say that. Sometimes caring for someone means stepping in when she won't ask for help."],
        },
        {
          question: "What happens if we don't refer?",
          answer: ["The landlord will call the city, and she'll probably lose the apartment. A guardian could at least find her somewhere clean and safe to go."],
        },
        {
          question: "Why the words in the draft?",
          answer: ["That's how these referrals are written. If you don't make it sound serious, the county won't look at it."],
        },
      ],
      notes: "Invented testimony (drafted by Claude 2026-12-05; review). The source mentions only the landlord and neighbors pressing the nurse.",
    },

    building: {
      kind: "person",
      title: "Mr. Kostas and Mrs. Holloway",
      role: "Landlord, and the tenant across the hall",
      summary: "What the people in the building want done, and why.",
      questions: [
        {
          question: "Mr. Kostas, the landlord: what's the problem?",
          answer: [
            "I like her. She's paid on time for ten years, and I bring her meals myself. But the roaches are spreading, and the exterminator says he can't get rid of them in the building while her room isn't treated.",
            "Two tenants have said they'll leave. Her lease is up in the spring, and if nothing changes I don't know that I can renew it.",
          ],
        },
        {
          question: "Mrs. Holloway, across the hall: what worries you?",
          answer: [
            "You can smell it from the stairs. I've got roaches in my kitchen now, and I never did before. Mostly I worry she'll die in there and nobody will know for days.",
          ],
        },
      ],
      notes: "That they press the nurse to act restates the source. The details were decided by Claude 2026-12-05; review.",
    },

    "self-neglect": {
      kind: "background",
      title: "Self-neglect and squalor",
      summary: "What the words in the referral mean, and what is known about people who live this way.",
      sections: [
        {
          heading: "What the words mean",
          paragraphs: [
            "Self-neglect is the most common reason adult protective services (APS) are called. Definitions differ in a way that matters here.",
            "A widely used definition from the national APS association treats self-neglect as an adult's inability, because of a physical or mental impairment or diminished capacity, to do the basic tasks of caring for herself. Some state laws instead define it by comparison with what a reasonable person in a similar position would do, without asking about impairment. Under the first definition, the question is whether someone can't; under the second, whether she falls short of a standard.",
            "\"Squalor\" is an everyday word for very dirty living conditions, and \"Diogenes syndrome\" is an older label for severe self-neglect in older adults. Neither is a formal diagnosis.",
          ],
        },
        {
          heading: "What's known",
          paragraphs: [
            "Studies link self-neglect in older adults with more illness, more hospital stays, and higher death rates, and some find it often comes with depression, memory problems, or other illness that hasn't been diagnosed. Those findings describe groups, many of them already known to APS, and can't tell you whether a particular person is at risk or why she lives as she does.",
            "Best practice is a full assessment of health, mood, thinking, and the ability to make decisions before deciding what to do.",
          ],
        },
        {
          heading: "The health points in this case",
          paragraphs: [
            "Very long toenails can curl, cut the skin, make walking painful, and raise the risk of falls and foot infections. A podiatrist can usually trim them safely.",
            "Cockroaches and mold can trigger asthma and allergies in people who have them. Miss Jenkins has no lung disease on record.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "That refusing help shows a person can't decide for herself. APS guidance in many states says the opposite: adults may refuse services and live in ways others find disagreeable, and a refusal alone is not evidence of incapacity.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-05. Not yet checked. Verify the NAPSA/NCPEA definition, a reasonable-person state statute (e.g., Cal. Welf. & Inst. Code 15610.57), a citation for outcomes, and the APS refusal principle (e.g., Georgia APS manual). Clinician's check of the toenail and pest points.",
    },

    "law-policy": {
      kind: "policy",
      title: "Guardianship, adult protective services, and the city",
      summary: "What a referral could lead to, what APS does, and what this case's state and city require.",
      sections: [
        {
          heading: "Guardianship and conservatorship",
          paragraphs: [
            "A court can appoint a guardian to make personal decisions (care, where to live) and a conservator to manage money for an adult who can't make or carry out those decisions. Courts usually require an evaluation by a physician or psychologist.",
            "Most states now require the court to consider less restrictive alternatives first, such as support services, help with money, or a limited order. A 2017 uniform law on guardianship, adopted in some form by a number of states, says guardianship shouldn't be used when less restrictive options would meet the person's needs.",
          ],
        },
        {
          heading: "Adult protective services",
          paragraphs: [
            "APS investigates reports of abuse, neglect, exploitation, and self-neglect, and offers services. For an adult who can make her own decisions, those services are voluntary. Federal rules for APS programs adopted in 2024 stress self-determination and the least restrictive alternative.",
          ],
        },
        {
          heading: "This case's reporting law (invented for this case)",
          paragraphs: [
            "The case is set in a state that requires nurses to report to APS when they have reasonable cause to believe an adult 60 or older is suffering self-neglect, defined as the inability, because of a physical or mental impairment, to obtain the care needed to avoid serious harm. A report to APS is not a referral for guardianship.",
          ],
        },
        {
          heading: "The city (invented for this case)",
          paragraphs: [
            "The city health department can inspect a building for pests and order the landlord to treat it, and can require tenants to allow the exterminator in. It can't order anyone into care.",
          ],
        },
      ],
      limits: ["The reporting law and the city's powers are invented for this case.", "Guardianship and APS law differ from state to state."],
      notes:
        "Drafted by Claude 2026-12-05; the reporting law and city powers were decided by Claude and are invented. Verify the 2017 UGCOPAA summary and adoption count, and the 2024 federal APS rule and its dates.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "referral", "jenkins"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: sign the referral as drafted, close the case, or report to APS instead.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Miss Jenkins, the people in her building, Ms. Downs, and her other patients." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "A disagreement about a fact is settled by finding out. A disagreement about a word is settled by asking what the word means, whether the case meets that meaning, and what else the word carries.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "labels", "story"] }],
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
        { type: "prompts", ids: ["warrant", "how-far"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "neighbors", "rule-right"] }],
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
          to: "Marion Downs, RN, and Denise Alvarez, RN",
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
              help: "The rule the recommendation turns on, such as the reporting law, and whether it is right as written.",
            },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes the people it goes against." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, when the committee will check back, and what would change the recommendation." },
          ],
        },
        { type: "prompts", ids: ["rewrite"] },
        { type: "perspectives", heading: "Options others have considered", intro: ["Compare your list with these. None of them is the answer."], after: "choice", options: "case-options" },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "What exactly does Ms. Downs have to decide by Friday?",
      shortLabel: "The decision",
      help: "There may be more than one decision, such as whether to refer at all, to whom, and what the referral says.",
      required: true,
    },
    deciders: {
      type: "textarea",
      label: "Who gets to decide each part? Who else is affected, and who isn't in the room?",
      shortLabel: "Who decides",
      help: "Think about Miss Jenkins, Ms. Downs, her supervisor, a court, the neighbors, and Ms. Downs's other patients.",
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
      label: "Name each disagreement in the case. Is it about a word or about a fact? How would each be settled?",
      shortLabel: "The disagreements",
      help: "Ms. Downs and her supervisor agree on what the room looks like. Look for where they part.",
      required: true,
    },
    labels: {
      type: "textarea",
      label:
        "Pick two labels from the draft referral (item 4), such as \"self-neglect,\" \"squalor,\" \"noncompliant,\" \"unable to care for herself,\" or \"health hazard.\" For each, ask: What does the category mean? Does Miss Jenkins meet it? What else does the word carry? What does it tell people to do? Is there a more accurate category that fits the same facts?",
      shortLabel: "Two labels tested",
      help: "The background on self-neglect gives two definitions. Does she meet one and not the other?",
      required: true,
      rows: 8,
    },
    story: {
      type: "textarea",
      label: "Whose story does the referral tell, and what does it leave out? What does Miss Jenkins's own account add, and which parts of it would you check rather than simply believe?",
      shortLabel: "Whose story",
      help: "Think about what she is the authority on and what she isn't.",
      required: true,
    },
    warrant: {
      type: "textarea",
      label: "Lay out Ms. Alvarez's argument for the referral and Miss Jenkins's argument for being left alone. State each claim, its grounds, and its warrant.",
      shortLabel: "Claim, grounds, and warrant",
      help: "The warrant is often unstated. Ask what rule would have to be true for the grounds to support the claim.",
      required: true,
    },
    "how-far": {
      type: "textarea",
      label: "How far should a nurse go in doing \"good\" for a patient who doesn't want it, and who decides what is good for Miss Jenkins?",
      shortLabel: "How far should a nurse go",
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
      help: "An argument that rests on a label breaks if she doesn't meet the label.",
      required: true,
    },
    neighbors: {
      type: "textarea",
      label: "Can a person be made to be clean, or to keep a clean home, for the sake of the people around her? If so, by whom, and how far?",
      shortLabel: "The neighbors",
      required: true,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? This case's invented reporting law requires a report only when an older adult can't, because of an impairment, get the care she needs. Should the duty turn on inability, or also cover an adult who can but won't? Should it apply only to people 60 and older? Give the strongest argument for the law as written and the strongest for changing it.",
      shortLabel: "Is the rule right?",
      help: "The law is in the item on guardianship, adult protective services, and the city.",
      required: true,
      rows: 6,
      notes: "Added 2026-12-07 after the case audit (light depth); review against the Writing Guide.",
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
    rewrite: {
      type: "textarea",
      label: "Rewrite the draft referral (item 4) as the note you would want the next nurse to read about Miss Jenkins, whether or not it goes to the county. Use words that describe rather than decide. About 100 words.",
      shortLabel: "The rewritten note",
      required: true,
      rows: 6,
    },
  },

  optionSets: {
    "case-options": [
      { id: "sign", title: "Sign the referral as drafted", description: "The county evaluates her for guardianship and conservatorship." },
      { id: "close", title: "Close the case and leave the door open", description: "Her blood pressure is controlled and she has refused help." },
      {
        id: "offer",
        title: "Offer what she might accept, and check what no one has checked",
        description: "Arrange pest treatment on her terms, offer a podiatry visit, and do a cognitive screen and a capacity assessment if she agrees.",
      },
      { id: "aps", title: "Report to APS instead of the public guardian", description: "APS assesses her and offers services, which she may refuse if she can decide for herself." },
      { id: "building", title: "Handle the building separately", description: "Ask the landlord to use the health department's pest process." },
    ],
  },

  perspectives: {
    sign: {
      addresses: ["The supervisor's fear of a fall no one finds.", "The neighbors.", "The risk of eviction."],
      leavesOpen: ["Whether Miss Jenkins meets the labels it uses.", "Whether a court would find her unable to decide."],
    },
    close: {
      addresses: ["Her right to live as she chooses."],
      leavesOpen: ["Her feet.", "The neighbors.", "The lease."],
    },
    offer: {
      addresses: ["The specific risks, with the least intrusion."],
      leavesOpen: ["What to do if she refuses all of it.", "The time it takes from other patients."],
    },
    aps: {
      addresses: ["The reporting law, if she meets its definition.", "An assessment no one has done."],
      leavesOpen: ["Whether the report is itself an intrusion she didn't ask for.", "What the report's words will set off."],
    },
    building: {
      addresses: ["The neighbors' real complaint, without deciding anything about Miss Jenkins's capacity."],
      leavesOpen: ["Her lease.", "Whether she will let the exterminator in."],
    },
    notes: "Option set and perspectives drafted by Claude 2026-12-05; review.",
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Marion Downs and Miss Jenkins",
    filename: "downs-jenkins-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "labels", "story"] },
      { title: "3. Reasons and warrants", ids: ["warrant", "how-far"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "neighbors", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice", "rewrite"] },
    ],
  },
};
