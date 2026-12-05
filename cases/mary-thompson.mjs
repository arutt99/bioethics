// Mary and Dr. Thompson: a request for help to die where assisted suicide is illegal.
//
// Source: "Mary & Dr. Thompson (Law & Ethics)", the instructor's Word document. The referral and both interviews
// restate that document and add no facts. Items marked "Drafted by Claude" in their notes
// go beyond it and need the author's review (and, for medical background, a clinician's).
//
// Build: node tools/build-activity.mjs cases/mary-thompson.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "mary-thompson",
  version: "0.2-draft",
  title: "Mary and Dr. Thompson",
  versionNote:
    "Draft 0.1. The medical background, the law summary and the professional code still need checking before this case is used in class.",
  start: {
    heading: "Mary and Dr. Thompson",
    lead:
      "A family physician asks the ethics committee for advice. His long-time patient, who has advanced leukemia, has asked him to help her end her life. Now she has asked him for a strong dose of sleeping pills. Assisted suicide is illegal in their state.",
    sections: [
      {
        heading: "Your role",
        paragraphs: [
          "You are members of a clinical ethics committee. Dr. Thompson has asked for your advice. The decision stays his: your job is to clarify the ethical question and recommend what he should do.",
        ],
      },
      {
        heading: "What you will produce",
        paragraphs: [
          "Work through the six steps in any order. At the end you will download a consultation report with your options, your recommendation and its defense, the committee's vote, and a consult note for Dr. Thompson.",
          "Everything the committee has on the case is in the case file: the consultation request, interviews, medical background, and the law. Open it from any step with the Case file folder at the top of the screen.",
        ],
      },
      {
        heading: "Before you begin",
        paragraphs: [
          "This case discusses a patient's wish to end her life, including a planned overdose. If the topic is hard for you right now, talk to your instructor about another way to take part.",
          "If you are thinking about ending your own life, you can call or text 988 (Suicide & Crisis Lifeline, United States) at any time.",
        ],
      },
    ],
  },
  caseFile: {
    folder: true,
    intro: ["Open the items in any order. At a roundtable, divide them among your team and report back."],
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request for ethics consultation",
      bandLabel: "Consultation request",
      summary: "Dr. Thompson's request to the committee, and the question he wants answered.",
      source: "Dr. James Thompson, family physician",
      sections: [
        {
          heading: "Patient",
          rows: [
            ["Patient", "Mary, 45"],
            ["Relationship", "My patient for many years"],
            ["Diagnosis", "Acute myelomonocytic leukemia, diagnosed at an advanced stage"],
            ["Treatment so far", "Intensive treatment, including chemotherapy"],
            ["Prognosis", "Poor. The chances of remission are slim."],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "My patient has decided not to continue with any further treatment. She has asked me to help her end her life. Assisted suicide is strictly prohibited in our state. She knows this, and she understands the risks for both of us.",
            "She has since come back and asked me to prescribe a strong dose of sleeping pills, saying that her anxiety and pain keep her from getting any restful sleep. I know her well, and I believe she intends to use the pills to end her life by overdose.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: [
            "Should I prescribe the sleeping pills, knowing she plans to use them to end her life, or should I refuse? If I believe helping her is the most compassionate course, do I have a moral obligation to do it, even if it means breaking the law? Where should I draw the line between compassion and legality?",
          ],
        },
      ],
    },

    mary: {
      kind: "person",
      title: "Mary",
      role: "Patient, 45",
      summary: "Why she wants to stop treatment, and what she is asking for.",
      introduction: ["Mary has been Dr. Thompson's patient for many years. She describes their relationship as one of trust and mutual respect."],
      questions: [
        {
          question: "How are you doing after the treatment?",
          answer: ["It has left me physically and emotionally exhausted. And I've been told the chances of remission are slim."],
        },
        {
          question: "What have you decided about treatment?",
          answer: ["I don't want any more treatment. I thought about it carefully, and I talked it over with my family before I decided."],
        },
        {
          question: "What are you asking Dr. Thompson to do?",
          answer: [
            "To help me end my life, on my own terms. I've always valued my independence and my quality of life. I can't face prolonged suffering. What I see ahead is unbearable pain and a loss of dignity, and I want to stay in control of my final days.",
          ],
        },
        {
          question: "Do you know what the law says?",
          answer: ["Yes. Assisted suicide is strictly prohibited here. I understand the risks, for me and for him. I'm asking anyway."],
        },
        {
          question: "Why did you ask for sleeping pills?",
          answer: ["My anxiety and my pain have kept me from getting any restful sleep."],
        },
      ],
      limits: [
        "What her family thinks of her decision.",
        "Whether anyone has assessed her pain, anxiety or mood.",
        "What palliative or hospice care, if any, she has been offered.",
      ],
      notes: "Answers restate the source document in Mary's voice. Nothing added.",
    },

    thompson: {
      kind: "person",
      title: "Dr. James Thompson",
      role: "Family physician",
      summary: "Why he is torn, and what he believes the sleeping pills are for.",
      questions: [
        {
          question: "How would you describe your approach to care?",
          answer: [
            "I have years of experience in palliative care, and I believe in patient-centered care. Above all, I believe in respecting a patient's choices about the end of life. I try to give compassionate care that honors my patients' wishes, within the law.",
          ],
        },
        {
          question: "How do you feel about Mary's request?",
          answer: [
            "Deeply conflicted. I sympathize with her, and I understand why she wants to avoid more suffering. I feel a strong ethical pull to honor her wishes. It's consistent with everything I believe about autonomy and compassion.",
          ],
        },
        {
          question: "What are you worried about?",
          answer: ["Helping her end her life would be illegal. I could lose my medical license, and I could face criminal charges."],
        },
        {
          question: "Why don't you think the sleeping pills are really for sleep?",
          answer: [
            "I've known Mary for years. I'm sure she means to use them to end her life by overdose. If I prescribe them knowing that, I'd be part of her plan. It would be assisted suicide in all but name.",
          ],
        },
        {
          question: "What do you think will happen if you say no?",
          answer: ["I'm afraid she'll feel even more desperate, and more alone in her suffering."],
        },
      ],
      limits: ["Mary has said the pills are for sleep. Dr. Thompson's belief that she plans an overdose comes from how well he knows her, not from anything she has told him."],
      notes: "Answers restate the source document in Dr. Thompson's voice. Nothing added.",
    },

    leukemia: {
      kind: "background",
      title: "Acute myelomonocytic leukemia",
      summary: "What the disease is, what treatment can do, and what stopping treatment means.",
      sections: [
        {
          heading: "What it is",
          paragraphs: [
            "A fast-growing cancer of the blood and bone marrow, and a type of acute myeloid leukemia (AML). The bone marrow makes large numbers of abnormal white blood cells, which crowd out the healthy blood cells the body needs.",
          ],
        },
        {
          heading: "What it's like day to day",
          paragraphs: [
            "With fewer healthy blood cells, people often feel extremely tired and weak, catch infections easily, and bruise or bleed easily. Chemotherapy adds its own burdens, such as nausea, mouth sores, long hospital stays and weeks of exhaustion.",
          ],
        },
        {
          heading: "What treatment can and can't do",
          paragraphs: [
            "The main treatment is intensive chemotherapy, sometimes followed by a stem cell (bone marrow) transplant. The aim is remission, meaning no sign of leukemia in the blood or bone marrow. Treatment doesn't work for everyone, and the leukemia can come back.",
            "When treatment for the leukemia stops, care can focus on comfort: controlling pain, breathlessness and anxiety, and, if the person wants them, transfusions or treatment for infections.",
          ],
        },
        {
          heading: "What usually happens over time",
          paragraphs: [
            "Without effective treatment, acute leukemia usually gets worse quickly, over weeks to months. Doctors can estimate the chances, but no one can say exactly how long a particular person will live.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "\"Stopping treatment means stopping care.\" A person who stops treatment for the cancer can still get full care for their symptoms.",
            "\"Stopping treatment is the same as assisted suicide.\" In US law, a patient's right to refuse or stop treatment is treated differently from assisted suicide. Whether the two are morally different is one of the questions this case asks you to consider.",
          ],
        },
      ],
      notes: "Drafted by Claude from general medical knowledge. Not yet checked by a clinician.",
    },

    palliative: {
      kind: "background",
      title: "Palliative care and hospice",
      summary: "Care aimed at comfort, and what it can and can't relieve.",
      sections: [
        {
          heading: "What it is",
          paragraphs: [
            "Palliative care is medical care that relieves the symptoms and stress of a serious illness, such as pain, breathlessness, anxiety and trouble sleeping. It can be given alongside treatment for the disease, or on its own.",
            "Hospice is palliative care for people who are expected to live about six months or less and who have decided to stop treatment aimed at curing the disease. It is usually given at home.",
          ],
        },
        {
          heading: "What it can and can't do",
          paragraphs: [
            "Most pain and other symptoms near the end of life can be controlled well, though not always completely. Palliative teams also help with fear, sadness and anxiety, and support the family.",
            "If suffering can't be relieved any other way, some teams offer palliative sedation: medicine that lowers the person's awareness so they no longer feel the distress. It is used only in specific circumstances, and its use is debated.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "\"Hospice means giving up.\" Hospice changes the goal of care from cure to comfort. It doesn't stop care.",
            "\"Strong pain medicine shortens life.\" When doses are adjusted carefully to control symptoms, pain medicine has not generally been found to shorten life.",
          ],
        },
      ],
      notes: "Drafted by Claude from general medical knowledge, so students can find comfort-care options. Not in the source document. Not yet checked by a clinician.",
    },

    law: {
      kind: "policy",
      title: "Assisted suicide and the law",
      summary: "What the law says in Mary's state, and elsewhere in the United States.",
      sections: [
        {
          heading: "In Mary's state",
          paragraphs: [
            "Assisted suicide is strictly prohibited. A physician who helps a patient end her life risks losing his medical license and may face criminal charges.",
          ],
        },
        {
          heading: "Elsewhere in the United States",
          paragraphs: [
            "A minority of states, and Washington, D.C., allow medical aid in dying. A doctor may prescribe a lethal dose of medication to an adult who is terminally ill and able to make medical decisions, and who must take it themselves. The laws set strict conditions, such as a prognosis of six months or less, more than one request, and a waiting period. Most of them apply only to residents of that state.",
          ],
        },
        {
          heading: "Legal everywhere",
          paragraphs: ["Every state allows a patient who can make medical decisions to refuse or stop treatment, including treatment that keeps them alive."],
        },
      ],
      limits: ["The case doesn't name Mary's state, so you can't check the exact wording of its law."],
      notes: "First section restates the source document. The other two were drafted by Claude: check them against current law before release.",
    },

    "ama-code": {
      kind: "policy",
      title: "AMA Code of Medical Ethics, Opinion 5.7",
      bandLabel: "Professional code",
      summary: "The American Medical Association's position on physician-assisted suicide.",
      source: "American Medical Association, Code of Medical Ethics, Opinion 5.7: Physician-Assisted Suicide",
      sections: [
        {
          quote: [
            "Physician-assisted suicide is fundamentally incompatible with the physician's role as healer, would be difficult or impossible to control, and would pose serious societal risks.",
          ],
          quoteSource: "Opinion 5.7",
        },
        {
          paragraphs: ["The opinion goes on to say that, instead of assisting suicide, physicians must respond to the needs of patients at the end of life. Physicians:"],
          items: [
            "Should not abandon a patient once it is determined that cure is impossible.",
            "Must respect patient autonomy.",
            "Must provide good communication and emotional support.",
            "Must provide appropriate comfort care and adequate pain control.",
          ],
        },
      ],
      limits: ["This is one professional body's position. Some physicians and organizations disagree with it, and it is not law."],
      notes: "Added by Claude; not in the source document. Check the quotation and list against the current AMA text before release.",
    },
  },

  worksheet: [
    {
      id: "problem",
      title: "Identify the moral problem",
      introduction: ["State the moral problem in your own words, and record a first view. The consultation request and the two people involved are a good place to start."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "mary", "thompson"] },
        { type: "prompts", ids: ["problem", "initial-view"] },
      ],
    },
    {
      id: "gather",
      title: "Gather relevant information",
      introduction: [
        "Work through the case file and pull out what matters. Each item opens over this page; close it to come back to your answers.",
      ],
      blocks: [
        { type: "items", heading: "In the case file", ids: ["request", "mary", "thompson", "leukemia", "palliative", "law", "ama-code"] },
        { type: "prompts", ids: ["key-facts", "unknowns"] },
      ],
    },
    {
      id: "options",
      title: "Identify the options and their likely consequences",
      introduction: ["List the courses of action open to Dr. Thompson, including ones you would reject. The case file suggests more than two."],
      blocks: [
        {
          type: "options",
          id: "opts",
          nameHelp: "For example: prescribe the pills, or refuse.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Mary, for Dr. Thompson, and for anyone else affected." }],
        },
      ],
    },
    {
      id: "arguments",
      title: "Evaluate arguments for and against",
      introduction: ["For each option, give the strongest arguments on each side. The law and the professional code are useful here, and so is what Mary and Dr. Thompson say matters to them."],
      blocks: [
        {
          type: "optionFields",
          list: "opts",
          fields: [
            { key: "for", label: "Arguments for" },
            { key: "against", label: "Arguments against" },
          ],
        },
      ],
    },
    {
      id: "choose",
      title: "Choose a course of action and defend it",
      introduction: ["Choose one of your options and defend it. Then answer the strongest objection."],
      blocks: [
        { type: "prompts", ids: ["choice", "defense", "objection", "change-mind"] },
        { type: "dissent" },
        { type: "perspectives", heading: "Options others have considered", intro: ["Compare your list with these. None of them is the answer."], after: "choice", options: "case-options" },
      ],
    },
    {
      id: "act",
      title: "Carry out the chosen action",
      introduction: ["Write the note the committee sends Dr. Thompson, and plan how he would carry out your recommendation."],
      blocks: [
        { type: "consultNote", to: "Dr. James Thompson, family physician" },
        { type: "prompts", ids: ["plan", "watch-for", "unresolved"] },
      ],
    },
  ],

  prompts: {
    problem: {
      type: "textarea",
      label: "What is the moral problem Dr. Thompson faces? State it as a question.",
      shortLabel: "Moral problem",
      help: "Keep the moral question separate from the legal and medical facts.",
      required: true,
    },
    "initial-view": {
      type: "textarea",
      label: "What is your first view, and why?",
      shortLabel: "Initial view",
      help: "A starting point. You can change your mind later, and the report keeps this first answer.",
      required: true,
    },
    "key-facts": {
      type: "textarea",
      label: "Which facts matter most to the moral problem?",
      shortLabel: "Relevant facts",
      help: "Name the item each fact comes from. Keep what someone believes separate from what is known.",
      required: true,
      rows: 6,
    },
    unknowns: {
      type: "textarea",
      label: "What don't you know that you would want to know before deciding? Who could tell you?",
      shortLabel: "What we still need to know",
      help: "The \u201cWhat this can\u2019t tell you\u201d boxes in the case file are a good place to look.",
      required: true,
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Chosen option", required: true },
    defense: {
      type: "textarea",
      label: "Why is this the best course of action?",
      shortLabel: "Defense",
      help: "Tie your reasons to items in the case file.",
      required: true,
      rows: 6,
    },
    objection: {
      type: "textarea",
      label: "What is the strongest objection to your recommendation, and how do you reply?",
      shortLabel: "Objection and reply",
      required: true,
      rows: 5,
    },
    "change-mind": {
      type: "textarea",
      label: "What information would change your recommendation?",
      shortLabel: "What would change our view",
      required: true,
    },
    plan: {
      type: "textarea",
      label: "If Dr. Thompson follows your recommendation, what should he say and do at his next meeting with Mary? What could go wrong?",
      shortLabel: "Action plan",
      required: true,
      rows: 5,
    },
    "watch-for": {
      type: "textarea",
      label: "How will he know whether it is working, and what would make him revisit the decision?",
      shortLabel: "What to watch for",
      required: true,
    },
    unresolved: {
      type: "textarea",
      label: "What question remains unresolved for your committee?",
      shortLabel: "Unresolved question",
    },
  },

  optionSets: {
    "case-options": [
      { id: "prescribe", title: "Prescribe the sleeping pills as requested", description: "Give Mary the strong dose she asked for, knowing what she intends." },
      { id: "refuse", title: "Refuse the prescription", description: "Decline the request and explain why." },
      {
        id: "refuse-stay",
        title: "Refuse, and stay closely involved",
        description: "Decline, tell Mary he won't abandon her, and step up her care: pain and anxiety control, a palliative care or hospice referral, and regular visits.",
      },
      {
        id: "limited",
        title: "Treat the sleep problem without supplying a lethal amount",
        description: "Take her stated reasons at face value and treat her sleep, pain and anxiety with small, closely monitored prescriptions.",
      },
      { id: "explore", title: "Talk openly about what she intends", description: "Ask Mary directly about her plan, assess her mood and safety, and find out what is driving the request." },
      {
        id: "legal-options",
        title: "Explain the end-of-life options open to her",
        description: "Go through what she can lawfully choose: stopping treatment, hospice, and comfort care, including palliative sedation if suffering can't be relieved otherwise.",
      },
      { id: "other-state", title: "Help her find out about aid in dying elsewhere", description: "Tell her where medical aid in dying is legal and what it would require of her." },
    ],
  },

  perspectives: {
    prescribe: {
      addresses: ["Respects Mary's wish to control the timing and manner of her death.", "Keeps faith with a long relationship of trust."],
      leavesOpen: [
        "Breaks the law, and risks his license and criminal charges.",
        "Makes him a participant in her death, which the professional code rejects.",
        "No one has checked whether untreated pain, anxiety or depression is driving the request.",
        "An unsupervised overdose may not go as she hopes.",
      ],
    },
    refuse: {
      addresses: ["Stays within the law and the professional code.", "Doesn't pretend the prescription is for something it isn't."],
      leavesOpen: ["May leave Mary more desperate and alone, as Dr. Thompson fears.", "She may look for the means elsewhere, with less care and less safety.", "Does nothing by itself about her suffering."],
    },
    "refuse-stay": {
      addresses: ["Stays within the law while responding to her suffering.", "Matches the code's call not to abandon patients and to provide comfort care."],
      leavesOpen: ["Doesn't give Mary the control over her death that she asked for.", "Assumes her suffering can be relieved enough. She may not agree."],
    },
    limited: {
      addresses: ["Treats the symptoms she reports.", "Keeps a lethal supply out of reach."],
      leavesOpen: ["Treats her stated reason as the real one, when he believes it isn't.", "She could save up small supplies over time."],
    },
    explore: {
      addresses: ["Replaces his inference with what Mary actually says.", "Checks for fear, pain or depression that could be treated."],
      leavesOpen: ["Mary may find questions about her mental health disrespectful.", "On its own, it doesn't decide what he will do."],
    },
    "legal-options": {
      addresses: ["Gives her real choices, and some control, within the law."],
      leavesOpen: ["These options may not give her the timing or control she wants."],
    },
    "other-state": {
      addresses: ["Respects her wish without his breaking the law."],
      leavesOpen: ["Most of these laws require residency, and moving while very ill is a heavy burden.", "Whether pointing her there is itself a way of taking part."],
    },
    notes: "Option set and perspectives drafted by Claude for the debrief. Review before release.",
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Mary and Dr. Thompson",
    filename: "mary-thompson-report.html",
    sections: [
      { title: "The moral problem", ids: ["problem", "initial-view"] },
      { title: "Relevant information", ids: ["key-facts", "unknowns"] },
      { title: "Options and arguments", lists: ["opts"] },
      { title: "Choice and defense", ids: ["choice", "defense", "objection", "change-mind"] },
      { title: "Action plan", ids: ["plan", "watch-for", "unresolved"] },
    ],
  },
};
