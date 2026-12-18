// Caleb and the Medicines His Mother Refuses (focus case): a dying 17-year-old asks for medicine
// for his pain and breathlessness; his mother, by phone, refuses it. Committees run the harm threshold
// on comfort care, then see how one changed fact moves the answer.
//
// Focus case for Chapter 15, Children, Parents, and the State. Built from Cases That Haunt Us, vol. 2,
// ch. 6 ("Overriding Parental Authority for a Dying Adolescent"), renamed, condensed, and set in an
// invented state, with every line written fresh.
// The answer key, debrief, real outcome, and items to verify are in the Google Doc
// "ETHOS Case Instructor Notes – Ch15 – Caleb and the Medicines His Mother Refuses" in the instructor's Drive.
// Facts beyond the source were decided by Claude on 2026-12-09 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/caleb-comfort.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "caleb-comfort",
  version: "0.1-draft",
  title: "Caleb and the Medicines His Mother Refuses (Focus Case)",
  versionNote: "Draft 0.1. The medical background needs a clinician's check, and the state's law is invented for this case.",
  labels: { worksheet: "The three questions", section: "Question" },

  start: {
    heading: "Caleb and the Medicines His Mother Refuses",
    lead:
      "A 17-year-old with bone cancer is dying in a children's hospital. He is in pain and short of breath, and he asks for the medicines that help. His mother, who calls in from home, refuses some of them because she believes they make him \"out of it\" and fears they will hasten his death. The hospital's lawyer says she has the legal authority to refuse. His palliative care team asks the ethics committee what it may do tonight.",
    sections: [
      {
        heading: "Before you begin",
        paragraphs: ["This case involves the death of a teenager from cancer. If that is hard for you right now, tell your instructor; you don't have to say why."],
      },
    ],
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
      summary: "The palliative care team's account and question.",
      source: "Nadia Ferrante, nurse practitioner, pediatric palliative care, Friday 4:15 p.m.",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Caleb Moore, 17 (18 in five months)"],
            ["Diagnosis", "Osteosarcoma (bone cancer) of the right shoulder and chest wall, now spread to both lungs. No further cancer treatment is expected to help. His doctors expect him to live weeks, perhaps less."],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Caleb is in severe pain and struggles to breathe. On scheduled methadone, an opioid pain medicine, his pain scores dropped from 9 of 10 to 3, and he slept through the night for the first time in weeks. His mother, Dawn Moore, has told the nurses by phone to stop giving the scheduled doses because he seems \"too sleepy\" on video calls. She also refuses lorazepam, a medicine for anxiety that also eases the panic of breathlessness, saying it makes him \"out of it.\" She asked whether stopping the methadone could kill him. We told her no, but that stopping it suddenly would cause withdrawal and much more pain. She said, \"Let him go through withdrawal, as long as it doesn't kill him.\"",
            "Caleb asks us for both medicines. Yesterday, while his mother was at church, he called 911 from home himself to be brought in. He tells us he wants to go home to die with his family once his pain is controlled. On whether to have CPR if his heart stops, he says he'll do \"whatever my mom says.\"",
            "Child protective services has declined to open a case. The hospital's lawyer says Ms. Moore is his legal decision-maker until he turns 18.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["May we give Caleb his scheduled pain medicine, and the anxiety medicine, over his mother's refusal? What should we do about his code status and his wish to go home?"],
        },
      ],
      notes:
        "Restates the source's core facts: a 17-year-old with osteosarcoma of the arm and chest wall, a mother who refused scheduled methadone and lorazepam by phone, the withdrawal quotation (reworded), the 911 call while she was at church, deferring to her on code status, CPS declining, and legal counsel saying she had authority. Names, the timing, the pain scores, and the five-month detail were decided by Claude 2026-12-09 – review.",
    },

    caleb: {
      kind: "person",
      title: "Caleb Moore",
      role: "Patient",
      summary: "What he wants, and how he feels about his mother.",
      questions: [
        {
          question: "How are you feeling today?",
          answer: ["Better than Tuesday. When they give me the medicine on time, I can actually breathe. When they skip it, it's like drowning and somebody's sitting on my shoulder."],
        },
        {
          question: "Your mom doesn't want you to have some of the medicines. What do you think?",
          answer: [
            "I want them. I'm not out of it. I'm just not screaming. She's scared. She thinks if I'm sleepy I'm dying faster. I love her. I don't want to fight her. Can't you just give them to me and not make it a whole thing?",
          ],
        },
        {
          question: "What about if your heart stops? Do you want CPR?",
          answer: ["Whatever my mom says. Don't ask me that one. I don't want to be the one who says it."],
        },
        {
          question: "What do you want most?",
          answer: ["To go home and not hurt. I want to be in my own room with my sister and my dog. And I don't want to go back to the ICU. Ever."],
        },
      ],
      notes: "Drafted by Claude 2026-12-09 from the source's account of what the patient said and asked for (comfort, home, no PICU, deferring on code status). His words are new. Review.",
    },

    dawn: {
      kind: "person",
      title: "Dawn Moore",
      role: "Caleb's mother (by phone)",
      summary: "Why she refuses the medicines, and what she hopes for.",
      questions: [
        {
          question: "Why don't you want him to have the methadone on a schedule?",
          answer: [
            "Because every time I see him on the screen, he's half asleep. That's not my son. If he needs something when it hurts, fine. But I'm not letting you keep him drugged so he goes quietly.",
          ],
        },
        {
          question: "And the anxiety medicine?",
          answer: ["It makes him out of it. I said no and I mean no."],
        },
        {
          question: "What are you hoping for?",
          answer: [
            "I'm hoping for a miracle. I've called his old doctor about chemo. I asked about a lung transplant. Everybody here has given up on him. I haven't.",
          ],
        },
        {
          question: "Can you come in tonight?",
          answer: ["I can't watch him like this. I'll call."],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-09 from the source's account (refusing scheduled doses as too sedating, refusing lorazepam, seeking chemotherapy and a lung transplant, avoiding visits). Her words are new and written to be understood, not caricatured. Review.",
    },

    opioids: {
      kind: "background",
      title: "Pain medicine and breathlessness at the end of life",
      summary: "What scheduled opioids and anti-anxiety medicines do, and the fear that they hasten death.",
      sections: [
        {
          heading: "What they are",
          paragraphs: [
            "Opioids such as methadone and morphine relieve severe pain and also ease the feeling of breathlessness. Given on a schedule, they keep pain from building up between doses. Anti-anxiety medicines such as lorazepam calm the panic that often comes with struggling to breathe.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "That opioids given for pain and breathlessness, in doses adjusted to the patient's symptoms, shorten life. Studies of patients in hospice and palliative care have generally not found that they do.",
            "That drowsiness means overdose. Many patients are sleepy for a few days when pain finally eases, because they are catching up on lost sleep.",
            "That stopping an opioid is harmless. Stopping a scheduled opioid suddenly causes withdrawal: sweating, agitation, diarrhea, and worse pain.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-09. Needs a clinician's check and a source for the claim about opioids and survival in palliative care (for example, studies of opioid dosing and survival in hospice patients).",
    },

    "law-policy": {
      kind: "policy",
      title: "State law and hospital policy",
      bandLabel: "Law and policy",
      summary: "Who may consent for a 17-year-old here, and what the hospital's rules say.",
      sections: [
        {
          heading: "State law (invented for this case)",
          items: [
            "A parent or legal guardian consents to medical treatment for a minor under 18, except for care the law lets minors consent to on their own, such as treatment for sexually transmitted infections and some mental health care.",
            "The state has no mature minor statute, and its courts have not decided whether a mature minor may make other treatment decisions.",
            "A court may order treatment for a minor over a parent's objection when the refusal amounts to medical neglect.",
          ],
        },
        {
          heading: "Hospital policy",
          items: [
            "The care team should seek the assent of every child who can give it, and take a child's dissent seriously.",
            "When the team believes a parent's decision exposes a child to serious harm, it should seek an ethics consultation and legal advice, and may petition a court.",
            "The policy does not address symptom relief at the end of life when a parent refuses it.",
          ],
        },
      ],
      notes:
        "Invented by Claude 2026-12-09. The source says only that legal counsel held the mother had authority even at the end of life. Mature-minor law varies by state; check the state where you teach.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "Does Ms. Moore's refusal cross the harm threshold, as the case stands?",
      blocks: [
        { type: "items", heading: "The case file", ids: ["request", "caleb", "dawn", "opioids", "law-policy"] },
        { type: "prompts", ids: ["threshold", "assent", "first-answer"] },
      ],
    },
    {
      id: "q2",
      title: "Does the answer change when one fact changes?",
      tools: ["q4"],
      introduction: ["Here are five versions of the decision in front of the team. Take each on its own, against the case as it stands. For each, keep your first answer or change it."],
      blocks: [
        {
          type: "reveal",
          after: "first-answer",
          heading: "Five versions of the case",
          locked: "The five versions open after you write your first answer in Question 1.",
          blocks: [
            {
              type: "record",
              heading: "The decision",
              rows: [
                ["A", "Scheduled methadone for his pain, which his mother refuses."],
                ["B", "Lorazepam for his anxiety and panic when breathless, which his mother also refuses."],
                ["C", "Whether to attempt CPR if his heart stops. He says, \"Whatever my mom says.\" She says, \"Do everything.\""],
                ["D", "Everything is the same, except that Caleb turned 18 last week."],
                ["E", "Caleb asks to go home tomorrow, where his mother will control every dose."],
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
        { type: "prompts", ids: ["deciding-fact", "a-and-b"] },
      ],
    },
    {
      id: "q3",
      title: "What should the hospital's rule be?",
      tools: ["q3"],
      introduction: [],
      blocks: [{ type: "prompts", ids: ["policy", "note"] }],
    },
  ],

  prompts: {
    threshold: {
      type: "textarea",
      label:
        "Run Diekema's conditions on Ms. Moore's refusal of the scheduled methadone. Is there a significant risk of serious harm? Is it imminent? Is the treatment necessary and of proven benefit? Is there a less intrusive option? The threshold was built for refusals of life-saving treatment. Does it fit a refusal of comfort?",
      shortLabel: "The harm threshold",
      required: true,
      rows: 7,
    },
    assent: {
      type: "textarea",
      label: "Caleb asks for the medicines. How much should a 17-year-old's request count here, compared with a 17-year-old's refusal of curative treatment, like Cassandra's?",
      shortLabel: "Caleb's voice",
      required: true,
    },
    "first-answer": {
      type: "textarea",
      label: "In one or two sentences: may the team give Caleb his scheduled methadone tonight over his mother's refusal?",
      shortLabel: "First answer",
      required: true,
      rows: 3,
    },
    "version-a": { type: "text", label: "A: the scheduled methadone", shortLabel: "Version A", required: true },
    "version-b": { type: "text", label: "B: the lorazepam", shortLabel: "Version B", required: true },
    "version-c": { type: "text", label: "C: CPR, where he defers to her", shortLabel: "Version C", required: true },
    "version-d": { type: "text", label: "D: he has just turned 18", shortLabel: "Version D", required: true },
    "version-e": { type: "text", label: "E: he wants to go home", shortLabel: "Version E", required: true },
    "deciding-fact": {
      type: "textarea",
      label: "Which fact did the work when your answer changed? If nothing changed it, why not?",
      shortLabel: "The deciding fact",
      required: true,
    },
    "a-and-b": {
      type: "textarea",
      label:
        "Suppose the team gives the pain medicine over Ms. Moore's refusal but honors her refusal of the anxiety medicine. Is there a principled difference between A and B, or is that a compromise that splits the difference? Defend your answer.",
      shortLabel: "Pain but not anxiety?",
      required: true,
      rows: 5,
    },
    policy: {
      type: "textarea",
      label:
        "The hospital's policy is silent on symptom relief when a parent refuses it. Write one or two sentences of policy that would give the right answer in every version from Question 2. If no rule can, say which version it gets wrong and what has to be left to judgment.",
      shortLabel: "The policy",
      required: true,
      rows: 5,
    },
    note: {
      type: "textarea",
      label: "Note to the palliative care team: what to do tonight, what to say to Ms. Moore, and the one fact that would change your advice.",
      shortLabel: "Note to the team",
      required: true,
      rows: 6,
    },
  },

  report: {
    title: "Focus case report",
    heading: "Focus case report: Caleb and the Medicines His Mother Refuses",
    filename: "caleb-comfort-report.html",
    sections: [
      { title: "Note to the palliative care team", ids: ["note"] },
      { title: "Question 1. The harm threshold", ids: ["threshold", "assent", "first-answer"] },
      {
        title: "Question 2. When one fact changes",
        ids: ["version-a", "version-b", "version-c", "version-d", "version-e", "deciding-fact", "a-and-b"],
      },
      { title: "Question 3. The policy", ids: ["policy"] },
    ],
  },
};
