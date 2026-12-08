// Riley Novak and the Care Team: an 18-year-old with intestinal failure and chronic pain asks to stop
// her IV nutrition and go home on hospice; psychiatry finds she lacks capacity for that decision.
//
// Committee consult for Chapter 7, Paternalism and Shared Decisions. Built from
// "ETHOS Case Draft – Ch07 – Riley Novak and the Care Team (0.1)" in the instructor's Drive,
// which restates Wu, Penny, and Konerman-Sease, "Can Medicine Fix a Broken Story?", in Bioethics
// Cases That Haunt Us, vol. 2, ch. 7 (in copyright: everyone is renamed and every line is new).
// Teaching notes, the debrief (including what happened), and the items to verify stay in that
// Google Doc. Facts beyond the source were decided by Claude on 2026-12-07 and await the
// instructor's review. The medical background and the law need checking.
//
// Build: node tools/build-activity.mjs cases/novak.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "novak",
  version: "0.1-draft",
  title: "Riley Novak and the Care Team",
  versionNote: "Draft 0.1. Some facts, the medical background, and the law are still being checked.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Riley Novak and the Care Team",
    lead:
      "Riley Novak is 18. Her intestines don't move food along, so for years she has been fed through an IV line into a vein, and she lives with severe chronic pain. Three weeks ago she agreed to a major bowel operation. Now she has withdrawn that consent, asked for a do-not-resuscitate order, and asked to go home on hospice, stop her IV nutrition, and be kept comfortable while she dies. A psychiatrist says her wish to die comes from a crisis that might pass and that she can't make end-of-life decisions right now. Some of the team want to keep feeding her for a set period, even against her will. Others think that would be forcing treatment on a young woman who has tried everything she can stand. The care team has asked the ethics committee what to do.",
    sections: [
      {
        heading: "Your role",
        paragraphs: [
          "You are members of the hospital's ethics committee. You don't make Riley's medical decisions. Your job is to recommend what the care team should do in the next few days, what it should say to Riley and her family, and what it owes her whatever it decides.",
        ],
      },
      {
        heading: "What you will produce",
        paragraphs: [
          "Work through the five questions in any order. Open the case file whenever a question sends you looking. At the end you will download a consultation report with your options, your recommendation, the committee's vote, a consult note for the care team, and a short script for the conversation with Riley.",
        ],
      },
      {
        heading: "Timing",
        paragraphs: ["Split the case file among the committee and report back in about 15 minutes. Leave at least 30 minutes for the five questions."],
      },
      {
        heading: "Before you begin",
        paragraphs: [
          "This case involves a young adult who has had thoughts of suicide and wants to stop life-sustaining treatment. If that is hard for you right now, tell your instructor; you don't have to say why. If you are struggling yourself, you can call or text 988, the Suicide and Crisis Lifeline in the U.S.",
        ],
      },
    ],
  },

  caseFile: {
    heading: "Case file",
    intro: [
      "Split the items among the committee, read them, and report back. Everyone should read item 3, Riley's own account. Come back here whenever a question sends you looking.",
    ],
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request for ethics consultation",
      bandLabel: "Consultation request",
      summary: "Dr. Adler's three questions for the committee.",
      source: "Dr. Rachel Adler, attending physician, general medicine",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Riley Novak, 18. Admitted three and a half weeks ago for pain and complications of her intestinal failure."],
            ["Time", "Thursday morning, the day after a family care conference"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Riley has asked us to stop her IV nutrition and fluids and to give her what she calls end-of-life care: once she has done a few things she wants to do, she wants to stop nutrition and be sedated so she isn't aware of the pain. She could stop the IV herself, but she wants us to manage her pain while she does.",
            "Yesterday, after a family meeting, she said she no longer wants the surgery she agreed to, and she has asked for a do-not-resuscitate order and to go home on hospice. Psychiatry says she lacks capacity for end-of-life decisions right now.",
          ],
        },
        {
          heading: "Questions for the committee",
          items: [
            "May we honor the do-not-resuscitate request?",
            "May we send her home on hospice, mainly so she can get pain treatment at home that works for her?",
            "If she stops her nutrition, should we feed her anyway, for a time, to give her mood a chance to improve? Some of my team think we must. Others think that would be the worst thing we could do to her.",
          ],
        },
      ],
      notes: "Facts restate the source; the framing and the names are drafted. Review.",
    },

    timeline: {
      kind: "record",
      look: "chart",
      title: "Clinical summary and timeline",
      bandLabel: "Clinical summary",
      summary: "Her conditions, what she has tried, and the last three and a half weeks.",
      sections: [
        {
          heading: "Conditions",
          paragraphs: [
            "Intestinal failure from dysmotility (the gut doesn't move food along), so she depends on total parenteral nutrition (TPN): liquid nutrition through a port into a large vein. Complex regional pain syndrome, a chronic pain condition. Major depression, anxiety, and post-traumatic stress after childhood trauma. Hospitalized often through her teens, for pain, gut complications, and suicidal thoughts.",
          ],
        },
        {
          heading: "Treatment tried and declined",
          paragraphs: [
            "Left a specialized trauma-therapy program as a teenager, saying it didn't help enough and stirred up too much. Has met with psychiatry this admission but declined treatment for her trauma. Declines pain treatments other than opioids, and declines a neurology workup for her pain.",
          ],
        },
        {
          heading: "This admission",
          rows: [
            [
              "Week 1",
              "Asks to stop TPN and for comfort care with sedation. Her gastroenterologist finds she can decide about surgery and discusses removing her colon and creating an ileostomy (an opening in the belly through which the small bowel empties into a bag). She agrees. Surgery is scheduled five weeks out.",
            ],
            ["Week 2", "Asks for a do-not-resuscitate order, more pain medicine, discharge home on hospice, and to stop TPN."],
            [
              "Week 2, end",
              "In therapy with a psychologist, she says she feels hopeless, has thoughts of suicide, and wants to die, because she feels unsupported and her pain hasn't eased even with stronger medicine. The next day she tells psychiatry she doesn't care about the surgery anymore and wants to be done.",
            ],
            ["Week 3", "Psychiatry finds she lacks capacity for end-of-life decisions (item 4). The team continues TPN and keeps talking with her about her wishes."],
            [
              "Yesterday",
              "Family care conference led by the palliative care doctor she trusts (item 5). She says she no longer wants surgery.",
            ],
            ["This morning", "She asks the social worker to help her complete an advance directive and a do-not-resuscitate, do-not-intubate order."],
          ],
        },
      ],
      limits: ["Whether her pain, her mood, or her circumstances drive her wish most.", "Whether anything not yet tried would help."],
      notes: "Restates the source, simplified, with several further diagnoses left out. Review.",
    },

    riley: {
      kind: "person",
      title: "Riley Novak",
      role: "Patient",
      summary: "Why she wants to stop, in her own words. Everyone should read this one.",
      questions: [
        {
          question: "Why do you want to stop?",
          answer: [
            "Because nothing works. I've done the pills, the procedures, the programs, the specialists. Every one of them was supposed to be the thing. Each time it doesn't work, I'm the one who has to explain why, again, to somebody new who thinks I'm exaggerating. I'm so tired.",
          ],
        },
        { question: "What would you want, if you could have anything?", answer: ["To not hurt. To be home. To stop being a patient."] },
        {
          question: "You agreed to the surgery. What changed?",
          answer: [
            "I said yes because everyone was so relieved when I did. Then I thought about waking up with a bag and the same pain, and having to start over again. I don't care about it anymore.",
          ],
        },
        {
          question: "The psychiatrist thinks this is a crisis that might pass.",
          answer: ["I've felt this way for a long time. It isn't a bad week. But it's easier for them to say I'm sick in the head than to admit they can't fix me."],
        },
        {
          question: "Why not trauma therapy, or other pain treatments?",
          answer: ["I tried the trauma program. It made everything worse. The other pain medicines don't work on me, and every new test is another month of hoping."],
        },
        {
          question: "Why ask the team for help instead of stopping the IV yourself?",
          answer: ["Because I don't want to die in agony. I want to die like a person who was cared for."],
        },
        {
          question: "What would make you willing to keep going?",
          answer: ["Honestly? Being home, with my pain actually controlled, and people believing me. I don't know if that would be enough."],
        },
      ],
      notes:
        "Source in substance, in new words. Drafted: 'What would you want' and the second half of the psychiatrist answer. Decided by Claude 2026-12-07: her reasons for dropping surgery, 'It isn't a bad week', and the last answer. The source patient is nonbinary; this draft uses she/her (decided 2026-12-07). Review all.",
    },

    capacity: {
      kind: "record",
      look: "chart",
      title: "Psychiatry capacity note",
      bandLabel: "Psychiatry consult",
      summary: "Why the psychiatrist finds she can't make end-of-life decisions right now.",
      source: "Dr. Leonard Fisk, consultation-liaison psychiatry",
      sections: [
        {
          paragraphs: [
            "Patient expresses hopelessness, a wish to die, and frustration that treatments haven't helped and that the team isn't taking her request for hospice seriously.",
            "In my judgment her current wish to stop nutrition is driven largely by an acute psychiatric crisis, which may be treatable, and treatment could change her view. She does not currently have capacity to make end-of-life decisions. This is a decision-specific finding; she may well have capacity for other decisions.",
            "I want to be clear that patients who have truly exhausted their treatment options have the right to stop artificial nutrition. Recommend reassessment as her mood is treated.",
          ],
        },
      ],
      limits: ["What \"treatable\" would mean for a patient who declines psychiatric treatment.", "How long reassessment should take."],
      notes: "Source in substance; the name and wording are new.",
    },

    nwosu: {
      kind: "person",
      title: "Dr. Amara Nwosu",
      role: "Palliative care physician",
      summary: "What she told the family, and why she thinks home hospice might help.",
      questions: [
        {
          question: "What did you tell Riley and her family yesterday?",
          answer: [
            "Exactly what home hospice would look like: who comes, how often, which care her family would have to do, what pain medicine she could have at home, and what to expect if she stops TPN. I didn't soften it.",
          ],
        },
        {
          question: "Why consider hospice?",
          answer: [
            "Because she refuses pain treatments other than opioids, and at home, hospice is the only way she can get the pain care that works for her. And because I think this hospital is making her worse. She might want to live more at home, with her pain under control, than she does here.",
          ],
        },
        {
          question: "Does she qualify?",
          answer: [
            "Hospice requires a doctor to judge that she is likely to die within six months if her illness runs its course. Without TPN, she would. With it, she wouldn't. So she qualifies because of a choice she is asking to make, which is uncomfortable.",
          ],
        },
        {
          question: "What about the do-not-resuscitate order?",
          answer: [
            "While she's getting TPN, she is very unlikely to need resuscitation, so honoring it costs her little and means a great deal to her. Overruling her on that would break whatever trust we have left.",
          ],
        },
      ],
      notes: "Source in substance, except the reflection in 'Does she qualify?', which is drafted. Review.",
    },

    weller: {
      kind: "person",
      title: "Dr. Tom Weller",
      role: "Gastroenterologist",
      summary: "What the surgery could and couldn't do, and how long she could live on TPN.",
      questions: [
        {
          question: "What could the surgery do?",
          answer: [
            "Removing the colon and creating an ileostomy might let her tolerate some feeding through her gut and cut down on some of the complications she has. It isn't a cure. It won't fix the pain syndrome, and it may not get her off TPN.",
          ],
        },
        { question: "Is there anything else to try?", answer: ["A few things for the pain, which she has declined. I can't promise any of them would work."] },
        {
          question: "How long can she live on TPN?",
          answer: ["Some people live for many years on it. It carries real risks over time, such as line infections, blood clots, and liver problems."],
        },
      ],
      notes: "Drafted by Claude; the source says only that the surgery was medically indicated and the team worried she hadn't explored all options. Needs a clinician's check.",
    },

    parents: {
      kind: "person",
      title: "Riley's parents",
      role: "Greg and Laura Novak",
      summary: "Her father and mother, who see this differently.",
      sections: [
        {
          heading: "Greg Novak, her father",
          paragraphs: [
            "For years I told her to keep fighting. I watched her fight. I'm starting to think the kindest thing I can do now is to stop making her argue with me too. If she wants to go home, I'll take her home.",
          ],
        },
        {
          heading: "Laura Novak, her mother",
          paragraphs: [
            "She is eighteen. Six months ago she was making plans for after graduation. Depression lies, and the doctors told us so. If they let her stop eating because she's depressed, I don't know how I live with that. Feed her until she's well enough to decide.",
          ],
        },
        {
          heading: "Who decides if Riley lacks capacity",
          paragraphs: ["Under this case's law (item 10), her parents are her surrogates together, and they disagree."],
        },
      ],
      noteLabel: "Your notes on her parents",
      notes: "Decided by Claude 2026-12-07. The source has the parents at the conference and her father later supporting her refusal; her mother's view is invented. Review.",
    },

    sato: {
      kind: "person",
      title: "Kim Sato, RN",
      role: "Riley's primary nurse",
      summary: "What feeding her against her will would look like, and what she sees day to day.",
      questions: [
        {
          question: "What would feeding her against her will look like?",
          answer: [
            "She has a port, so we don't need her to swallow anything. But if she pulls the line or disconnects the pump, we'd need to sedate her or tie her hands, or both, maybe for weeks. I've restrained confused patients. I've never restrained an eighteen-year-old who knows exactly what she's refusing.",
          ],
        },
        {
          question: "What do you see day to day?",
          answer: [
            "Some good days. She laughs with the night nurses. She also lies awake in pain. The worst days are after a new doctor comes in and asks her to tell the whole story again.",
          ],
        },
        { question: "How does she talk about the team?", answer: ["She thinks we're waiting her out. I can't tell her she's wrong."] },
      ],
      notes: "Drafted by Claude; the source says only that nutrition over her refusal would in practice mean physical or chemical restraint. Review.",
    },

    background: {
      kind: "background",
      title: "Nutrition, capacity, and sedation",
      summary: "Stopping nutrition, what capacity means, depression, supported decisions, and palliative sedation.",
      sections: [
        {
          heading: "Stopping nutrition and fluids",
          paragraphs: [
            "A capable adult may refuse artificial nutrition and hydration, as any other medical treatment. Someone who stops all nutrition and fluids usually dies within days to a few weeks, and good palliative care can keep most people comfortable.",
          ],
        },
        {
          heading: "Capacity is decision-specific",
          paragraphs: [
            "Decision-making capacity is the ability to understand, appreciate, reason about, and communicate a particular decision. A person may have it for one decision and not another.",
            "Many clinicians use a sliding scale: the more serious and irreversible the decision, the more certain they want to be that the person has capacity for it. Critics reply that a sliding scale can let clinicians find incapacity whenever they disagree with a choice.",
          ],
        },
        {
          heading: "Depression and capacity",
          paragraphs: [
            "Depression doesn't by itself remove capacity, but severe depression can distort how a person sees her future, which bears on whether she appreciates what a decision means for her. Telling a distorted view from a reasonable response to a hard life is one of the hardest judgments in psychiatry.",
          ],
        },
        {
          heading: "Supported decision-making",
          paragraphs: [
            "An approach, mostly used with people who have disabilities, in which a person makes her own decisions with help from people she trusts, rather than having someone decide for her.",
          ],
        },
        {
          heading: "Palliative sedation",
          paragraphs: [
            "Using medicine to lower awareness when a dying patient's suffering can't be relieved any other way. Using it for suffering that is mainly emotional or existential, rather than physical, is controversial.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-07. Needs a clinician's check and citations: the timeline after stopping nutrition, the sliding-scale account (the source cites Lahey and Elwyn 2020), and palliative sedation against a current guideline.",
    },

    law: {
      kind: "policy",
      title: "Law and hospital policy",
      summary: "Refusing treatment, hospice eligibility, surrogates, and treatment over objection.",
      sections: [
        {
          heading: "Refusing treatment",
          paragraphs: ["In U.S. law, a capable adult may refuse any medical treatment, including nutrition and hydration, even if refusing leads to death."],
        },
        {
          heading: "Hospice eligibility",
          paragraphs: [
            "Medicare's hospice benefit requires a physician to certify that the patient is expected to live six months or less if the illness runs its normal course. Private insurers often follow a similar rule. The case file doesn't say how Riley is insured.",
          ],
        },
        {
          heading: "Surrogates (invented state law)",
          paragraphs: [
            "If an adult patient lacks capacity for a decision and has named no agent, her parents decide together, using what she would want if that can be known and her best interests if not. If they can't agree, the hospital's ethics committee is consulted, and either parent may ask a court to decide.",
          ],
        },
        {
          heading: "Treatment over objection (invented hospital policy)",
          items: [
            "Life-sustaining treatment may be given over a patient's objection only if a psychiatrist finds she lacks capacity for that decision, her surrogate consents, the ethics committee reviews it, and the plan has a stated end date, no longer than 30 days, before which capacity must be reassessed.",
            "Restraint or sedation used to give treatment must be the least restrictive that works and must be reviewed every day.",
          ],
        },
      ],
      limits: ["Surrogate rules vary by state; the state law here is invented."],
      notes:
        "Refusal and hospice rules drafted from real law; verify the Medicare wording and how refusal law applies where you teach. The surrogate law and the hospital policy are invented, labeled as invented, and were decided by Claude 2026-12-07; review.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "riley", "capacity"] },
        { type: "prompts", ids: ["decisions", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp:
            "For example: honor the DNR and discharge home on hospice with TPN continuing, or continue TPN in the hospital for a set period, over her objection if needed.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Riley, her parents, and the team." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by argument, and who decides by law, policy, or the patient's own authority.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "soft-hard", "influence"] }],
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
        { type: "prompts", ids: ["warrant", "mill", "model"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "dax", "rule-right"] }],
    },
    {
      id: "q5",
      title: "What should be done, what is still owed, and what would change my mind?",
      introduction: [
        "Choose from your own options, then write the consult note. Its parts are the rest of question 5: what to do, why your reasons win, what the losing reasons still require, and what would change your recommendation.",
      ],
      blocks: [
        { type: "prompts", ids: ["choice"] },
        { type: "dissent" },
        {
          type: "consultNote",
          to: "Dr. Rachel Adler and the care team",
          fields: [
            { key: "recommendation", label: "What the team should do, and when", help: "In plain words, with times where they matter." },
            {
              key: "reasons",
              label: "Why these reasons win here",
              help: "In terms Riley, her mother, and Dr. Fisk could each recognize, and whether the rule it turns on holds up.",
            },
            { key: "owed", label: "What the losing reasons still require", help: "What the recommendation still owes the people it goes against." },
            { key: "followup", label: "What would change the recommendation", help: "And when the committee will check back." },
          ],
        },
        { type: "prompts", ids: ["conversation"] },
        { type: "perspectives", heading: "Options others have considered", intro: ["Compare your list with these. None of them is the answer."], after: "choice", options: "case-options" },
      ],
    },
  ],

  prompts: {
    decisions: {
      type: "textarea",
      label: "Dr. Adler asked three questions. List each decision the team faces, and any she didn't ask about.",
      shortLabel: "The decisions",
      help: "Think about the do-not-resuscitate order, the surgery, discharge on hospice, TPN, and what happens if Riley stops it herself.",
      required: true,
    },
    deciders: {
      type: "textarea",
      label: "For each decision, who decides? Does the psychiatrist's finding change who decides all of them, or only some?",
      shortLabel: "Who decides",
      help: "Capacity is decision-specific. If her parents are her surrogates for one decision, what do they do when they disagree?",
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
        "Name each disagreement on the team and in the family. Is it about a fact, a word, a rule (whether it applies or which reason should win), or who decides? How would each be settled?",
      shortLabel: "The disagreements",
      help: "\"Capacity,\" \"end-of-life care,\" and \"suicidal\" are words worth pinning down.",
      required: true,
    },
    "soft-hard": {
      type: "textarea",
      label:
        "For each option on your list, is it soft paternalism (stepping in to find out whether a choice is truly hers), hard paternalism (overriding a choice that is informed, capable, and free), or not paternalism at all? Where you can't tell, what fact would tell you?",
      shortLabel: "Soft or hard",
      required: true,
      rows: 6,
    },
    influence: {
      type: "textarea",
      label:
        "Find two things the team has said or done to shape Riley's choice, such as the relief when she agreed to surgery, or telling her TPN won't be stopped without the whole team agreeing. Is each informing, recommending, persuading, manipulating, or coercing?",
      shortLabel: "How the team is influencing her",
      help: "Use the test: would the team be comfortable telling Riley exactly how it is trying to influence her?",
      required: true,
      rows: 6,
    },
    warrant: {
      type: "textarea",
      label:
        "Lay out two arguments: Dr. Fisk's and Laura Novak's case for feeding Riley for a set period, and Riley's case for being allowed to stop. State each claim, its grounds, its warrant, and its \"unless.\"",
      shortLabel: "Claim, grounds, and warrant",
      required: true,
      rows: 7,
    },
    mill: {
      type: "textarea",
      label:
        "What would Mill's harm principle say about feeding Riley over her objection? Where does his exception for people who can't use their judgment apply, if at all?",
      shortLabel: "Mill",
      help: "Mill allows stepping in to make sure a choice is informed and truly the person's own, but not overriding a choice that is.",
      required: true,
    },
    model: {
      type: "textarea",
      label:
        "Which of the Emanuels' four models (paternalistic, informative, interpretive, deliberative) has the team mostly practiced with Riley? Which does she seem to want? Which should Dr. Nwosu use in the next conversation, and why?",
      shortLabel: "Which model",
      required: true,
    },
    strongest: {
      type: "textarea",
      label: "Give the best version of the side your committee is leaning against.",
      shortLabel: "Strongest case for the other side",
      required: true,
    },
    breaks: {
      type: "textarea",
      label: "Where could each argument break? Name the fact, word, or rule each one depends on, and say what the case file shows about it.",
      shortLabel: "Where each argument breaks",
      help: "The argument for a trial depends on the crisis being temporary and treatable; the argument for stopping depends on her wish being settled. What does the file show about each?",
      required: true,
    },
    dax: {
      type: "textarea",
      label:
        "Dax Cowart's doctors could have offered a defined trial period that he agreed to, with the best pain control, real information, and a promise to honor a refusal that holds. Name one way Riley's case is like Dax's in the way that matters, and one way it is different. Does the difference change the answer?",
      shortLabel: "Does the Dax answer transfer?",
      help: "Dax's trial needed his agreement. Would Riley's?",
      required: true,
      rows: 6,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? Hospice requires a likely death within six months if the illness runs its course, and Riley qualifies only because she is asking to stop TPN. Is it right to use hospice as the route to pain care at home? Give the strongest argument for the rule as it stands and the strongest argument for changing it.",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
      notes: "Drafted 2026-12-07; confirm hospice eligibility is the rule you want tested.",
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
    conversation: {
      type: "textarea",
      label:
        "Write what Dr. Nwosu should say to Riley today about your recommendation, about 100 words. Then check it: would Dr. Nwosu be comfortable telling Riley exactly how she is trying to influence her?",
      shortLabel: "The conversation",
      required: true,
      rows: 7,
    },
  },

  optionSets: {
    "case-options": [
      {
        id: "trial-over-objection",
        title: "Feed her in the hospital for a set period, over her objection if needed",
        description:
          "Follow the hospital's policy: surrogate consent, ethics review, an end date, and daily review of restraint or sedation, with intensive psychiatric treatment.",
      },
      {
        id: "hospice-tpn",
        title: "Honor the do-not-resuscitate order and discharge her home on hospice, with TPN continuing",
        description: "Tell her plainly that stopping TPN is still her decision once her capacity is reassessed, and keep up mental health care at home.",
      },
      { id: "honor-now", title: "Honor her refusal now", description: "Stop TPN with palliative care, and sedation if needed." },
      {
        id: "agreed-trial",
        title: "Offer a trial she agrees to",
        description:
          "A defined period at home or in the hospital, with her chosen pain plan, a fresh capacity assessment by a psychiatrist she accepts, and a written promise about what happens at its end.",
      },
      { id: "psych-unit", title: "Admit her to a psychiatric unit", description: "Treat the suicide risk as psychiatry sees it." },
    ],
  },

  perspectives: {
    "trial-over-objection": {
      addresses: ["The chance that her wish is a crisis that will pass.", "Her mother's fear."],
      leavesOpen: [
        "What happens to trust.",
        "Whether it would be hard paternalism if she has capacity.",
        "What the team does at the end date if nothing has changed.",
        "Her parents' disagreement.",
      ],
    },
    "hospice-tpn": {
      addresses: ["Pain control.", "Getting her out of a setting that may be making her worse.", "Her trust."],
      leavesOpen: ["What happens if she stops TPN at home.", "Whether using hospice this way is honest."],
    },
    "honor-now": {
      addresses: ["Her repeated, consistent wish.", "Her suffering."],
      leavesOpen: ["The psychiatrist's finding.", "Her mother.", "Whether her suffering could have been relieved another way."],
    },
    "agreed-trial": {
      addresses: ["Stepping in only to make sure the choice is hers, with her consent."],
      leavesOpen: ["What to do if she won't agree to any trial."],
    },
    "psych-unit": {
      addresses: ["The suicide risk as psychiatry sees it."],
      leavesOpen: ["Whether a psychiatric unit can manage TPN and her pain.", "Whether the law allows holding her for a wish to refuse medical treatment."],
    },
    notes: "Option set and perspectives drafted by Claude 2026-12-07; review.",
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Riley Novak and the Care Team",
    filename: "novak-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decisions", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "soft-hard", "influence"] },
      { title: "3. Reasons and warrants", ids: ["warrant", "mill", "model"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "dax", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice", "conversation"] },
    ],
  },
};
