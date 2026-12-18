// Ms. Quinn and the Second Surgery Date: a woman with a profound intellectual disability who can't
// speak is due for a second attempt at cancer surgery, after the first was canceled when she became
// terrified. The carer who agreed to it had no authority, and an advocate insists on equal treatment.
//
// Committee consult for Chapter 8, Capacity and Deciding for Others. Built from the Drive draft
// "ETHOS Case Draft – Ch08 – Ms. Quinn and the Second Surgery Date (0.1)", which restates
// Bioethics Cases That Haunt Us, vol. 2, chapter 9, renamed and with every line written fresh.
// The answer key, debrief, real outcome, and items to verify are in that Google Doc.
// Facts beyond the source were decided by Claude on 2026-12-07 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/quinn.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "quinn",
  version: "0.1-draft",
  title: "Ms. Quinn and the Second Surgery Date",
  versionNote: "Draft 0.1. The medical background needs a clinician's check, and the state's rules are invented for this case.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Ms. Quinn and the Second Surgery Date",
    lead:
      "Rosemary Quinn is 61. She has a profound intellectual disability, doesn't speak, and has lived in the same small group home since childhood. A routine scan found an early breast cancer, and the surgeon planned a double mastectomy, which could cure it. On the morning of surgery, after her IV was placed, she became terrified, howling and pulling out a catheter, and the operation was canceled. Now the team has met to plan a second attempt, and two things have come out: the carer who agreed to the first surgery had no authority to consent, and a disability advocate insists that Ms. Quinn must get exactly the treatment any other woman would. The ethics committee has been asked to advise.",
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
      summary: "Dr. Strand's account of the canceled surgery, and what she wants help with.",
      source: "Dr. Paula Strand, breast surgeon",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Ms. Rosemary Quinn, 61"],
            ["Status", "Ward of the state; lives in a state-funded group home"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Ms. Quinn came in with her carer, Dennis Moore, who has known her for more than ten years. He brought her films and a list of questions, and with his coaxing she let me examine her briefly. Together we planned a bilateral mastectomy, which for her is standard treatment with the aim of cure.",
            "On the day of surgery she was uneasy from the start. With Dennis's help the nurse placed her lines, and then she became extremely agitated: howling, flailing, pulling out a catheter, nearly striking the nurse. None of us, Dennis included, could calm her, and we canceled.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["I'd like help making a safe plan to get her through surgery."],
        },
      ],
      notes: "Source facts; the framing, names, and wording are drafted. Review.",
    },

    clinical: {
      kind: "record",
      look: "chart",
      title: "Clinical summary",
      bandLabel: "Clinical summary",
      summary: "Her diagnosis, her cancer, and her health otherwise.",
      sections: [
        {
          rows: [
            ["Patient", "61-year-old woman with a profound intellectual disability. Nonverbal; communicates through sounds, facial expressions, and movement."],
            ["Home", "Lifelong resident of a state-funded group home for five women, staffed around the clock by four rotating live-in carers. No known family. Ward of the state."],
            ["Cancer", "Breast cancer found incidentally on a scan. Early stage; small tumor; no lymph nodes involved on imaging; hormone-receptor-positive (its growth depends on hormones)."],
            ["General health", "Otherwise good. Walks, eats well, and sleeps well at home. No previous surgery."],
          ],
        },
      ],
      notes:
        "Patient and home rows restate the source. Decided by Claude 2026-12-07 – review, with a clinician's check: the tumor's features (the source says only that surgery was curative in intent) and her general health.",
    },

    meeting: {
      kind: "record",
      look: "chart",
      title: "Planning meeting notes",
      bandLabel: "Meeting notes",
      summary: "Who was there, the consent rule, and the plan for a second date.",
      sections: [
        {
          rows: [["Present", "Surgery, nursing, psychiatry, social work, hospital leadership, and Ms. Banks from the regional oversight agency."]],
        },
        {
          heading: "Notes",
          paragraphs: [
            "Ms. Banks explained the consent rule. Dr. Strand agreed that because the surgery is for cure, Ms. Quinn deserves the same chance as anyone.",
            "Proposed plan for a second date: first case of the day, no waiting, a private quiet room, an experienced nurse, Dennis and Ms. Banks present, sedation before lines are placed, and a behavioral plan and contingencies after surgery.",
            "No one at the meeting raised whether surgery was the right treatment for her.",
          ],
        },
      ],
      notes: "Restates the source in substance. The last sentence is drafted, restating the source author's own reflection. Review.",
    },

    strand: {
      kind: "person",
      title: "Dr. Paula Strand",
      role: "Breast surgeon",
      summary: "The treatment choices, and what recovery would mean.",
      questions: [
        {
          question: "What are the choices?",
          answer: [
            "A bilateral mastectomy, as planned. A mastectomy on the side with the cancer only. Removing just the tumor (a lumpectomy), which for most women means several weeks of daily radiation afterward. Or, because her tumor is hormone-sensitive, a daily pill that blocks hormones, without surgery. That pill can hold a cancer like hers in check for years in many women, but it is less likely than surgery to cure it.",
          ],
        },
        {
          question: "Why bilateral?",
          answer: [
            "It lowers the chance of a new cancer on the other side and saves her future screening. For her, that matters, because every mammogram is hard. But it's a bigger operation with a longer recovery.",
          ],
        },
        {
          question: "What would recovery mean for her?",
          answer: [
            "Drains for a week or two, dressings, a sore chest, and not lifting her arms normally for a while. Most patients manage with explanation. I don't know how she'll manage without it.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-07 – review, with a clinician's check. The source gives no alternatives to bilateral mastectomy; these are added so best interests has real options to weigh.",
    },

    banks: {
      kind: "person",
      title: "Gloria Banks",
      role: "Nurse and disability advocate, regional oversight agency",
      summary: "Who should have consented, and why she wants the same treatment for Ms. Quinn.",
      questions: [
        {
          question: "Who should have consented?",
          answer: [
            "Not a carer. For a client like Ms. Quinn, major treatment has to be approved by the state's surrogate panel. It should have been involved from the day of diagnosis. The group home skipped it, and so did this hospital.",
          ],
        },
        {
          question: "What do you want for her?",
          answer: [
            "The same cancer treatment any other woman would get. People with disabilities are offered less, screened less, and die of things others survive. She is a calm, good-natured woman who rarely acts out. One bad morning in a frightening place doesn't make her a different patient.",
          ],
        },
        {
          question: "And the less invasive options?",
          answer: [
            "Be careful. \"Less invasive\" is very often how people like her end up with less. If you'd offer a woman without a disability the mastectomy, you need a reason that's about Ms. Quinn, not about her diagnosis.",
          ],
        },
      ],
      notes: "The first two answers restate the source in substance, in new words. The third is drafted by Claude 2026-12-07 – review.",
    },

    moore: {
      kind: "person",
      title: "Dennis Moore",
      role: "Group home carer",
      summary: "Why he agreed to the surgery, and what happened that morning.",
      questions: [
        {
          question: "Why did you agree to the surgery?",
          answer: ["It's what the doctor recommended, and we handle problems at the home. Nobody told me I couldn't sign."],
        },
        {
          question: "What happened that morning?",
          answer: [
            "She knew something was wrong the minute we came through the door. The waiting, the gowns, people touching her. By the time they put in the catheter she'd had enough.",
          ],
        },
        {
          question: "Can the home stay with her in the hospital?",
          answer: ["One of us for a few days, maybe three. After that we don't have the staff or the money."],
        },
      ],
      notes: "Source facts (including the three days); the wording and answers are drafted. Review.",
    },

    standards: {
      kind: "background",
      title: "Best interests, substituted judgment, and disability",
      summary: "Which standard applies when someone has never stated a preference, and two concerns that pull against each other.",
      sections: [
        {
          heading: "Two standards",
          paragraphs: [
            "When a patient can't decide, a surrogate uses substituted judgment (the choice the patient would have made) if her wishes and values can be known, and best interests (what would most benefit her) if they can't. Someone who has never been able to form or express treatment preferences can only be decided for by best interests.",
            "Best interests means weighing benefits and burdens as she would experience them, which for a nonverbal person means relying heavily on those who know her best.",
          ],
        },
        {
          heading: "Two concerns that pull against each other",
          paragraphs: [
            "People with intellectual disabilities have long been denied treatment others receive, partly because clinicians underrate their quality of life. Studies find they are screened for cancer less often and treated less aggressively.",
            "But standard treatment is standard for a typical patient, and adjusting treatment to a particular person's needs is ordinary good medicine. Some ethicists also argue that a patient's resistance to a procedure, even one who can't consent, should count for something: it is the only way she can tell you what it is like for her.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-07 – review. Needs a citation for the screening and treatment disparities in people with intellectual disabilities, and for the view that a non-capable patient's resistance should count (paraphrased from the general literature; verify).",
    },

    rules: {
      kind: "policy",
      title: "The state's rules for wards with developmental disabilities",
      bandLabel: "State rules",
      summary: "Who may consent to major treatment, how the panel decides, and how fast it acts.",
      sections: [
        {
          heading: "Rules (invented for this case)",
          items: [
            "For a ward of the state with a developmental disability who can't consent, major medical treatment must be approved by the State Surrogate Decision Panel. Group home staff may consent only to routine care.",
            "The panel decides by the patient's best interests. It must consider the views of people who know the patient well and of an advocate from the oversight agency, and it may not refuse treatment because of the patient's disability.",
            "The panel meets within ten days of a request; it can act within two days in an emergency.",
          ],
        },
      ],
      notes:
        "Invented by Claude 2026-12-07 – review, and labeled as invented. The source describes a real state's surrogate committee without naming it. Compare with your state's process for wards with developmental disabilities.",
    },

    "moore-2": {
      kind: "person",
      title: "Dennis Moore, a second conversation",
      role: "Group home carer",
      summary: "Who Rosemary is at home, and what happened the last time she had medical care like this.",
      revealAfter: "morning",
      questions: [
        {
          question: "Tell us about Rosemary. Who is she?",
          answer: [
            "Breakfast is at 8:30, oatmeal with blueberries, every day. Monday is hamburgers, Tuesday macaroni and cheese, Wednesday chicken pot pie. When we have something to celebrate, we get chicken nuggets, and she loves them. She likes walks and the radio. She hates waiting and strangers touching her. If her routine breaks, she stops eating and sleeping until it comes back.",
          ],
        },
        {
          question: "Has she had medical care like this before?",
          answer: [
            "About eight years ago she had teeth pulled under sedation at a clinic. It took her more than a month to settle afterward. She barely ate and was up every night.",
          ],
        },
        {
          question: "If it were up to you?",
          answer: ["I want her cancer gone. I also know what a month in a hospital bed with tubes in her chest would be for her. Nobody asked me that part."],
        },
      ],
      notes:
        "Her routines restate the source in substance. The dental visit is invented by Claude 2026-12-07 – review; the source shows this pattern only after the mastectomy.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "banks", "moore"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: a second attempt at the planned surgery, a smaller operation, or a hormone-blocking pill.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Ms. Quinn, the people who care for her at home, and the hospital team." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by checking whether it applies, giving it backing, or weighing reasons, and who decides by finding out what the law or policy says.",
      ],
      blocks: [
        { type: "prompts", ids: ["disagreements", "standard", "morning"] },
        {
          type: "reveal",
          after: "morning",
          heading: "New in the case file",
          locked: "Item 9 joins the case file once you answer \"What the morning meant.\"",
          blocks: [{ type: "items", ids: ["moore-2"] }],
        },
      ],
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
        { type: "prompts", ids: ["warrant", "item9", "interests"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "consistency", "rule-right"] }],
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
          to: "State Surrogate Decision Panel",
          fields: [
            { key: "question", label: "Ethical question", help: "One sentence." },
            { key: "facts", label: "Relevant facts", help: "Only the facts the recommendation depends on." },
            { key: "recommendation", label: "Recommendation", help: "What the committee recommends for Ms. Quinn's treatment, and how it should be carried out." },
            { key: "reasons", label: "Why this recommendation", help: "The main reasons, ideally ones the people it goes against could recognize." },
            {
              key: "other-side",
              label: "Why the other side doesn't win",
              help: "Name the strongest argument against your recommendation and the move you make against it: refute, undercut, distinguish, qualify, outweigh, accommodate, or concede.",
            },
            { key: "rule", label: "Whether the rule holds up", help: "The rule the recommendation turns on, such as the panel's rule on disability, and whether it is right as written." },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes Ms. Quinn, and Ms. Banks's concern." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, when the committee will check back, and what would change the recommendation." },
          ],
        },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "Dr. Strand asked for help with a safe plan for surgery. Is that the real question? State the decision fairly.",
      shortLabel: "The decision",
      required: true,
    },
    deciders: {
      type: "textarea",
      label: "Who decides each part of this decision, who should be heard without deciding, and when is it due?",
      shortLabel: "Who decides",
      help: "Think about Dr. Strand, Dennis, Ms. Banks, the state's panel, and Ms. Quinn herself. What went wrong the first time?",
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
      help: "What does \"the same treatment\" mean, and what does \"standard of care\" mean?",
      required: true,
    },
    standard: {
      type: "textarea",
      label: "Which standard applies to Ms. Quinn, substituted judgment or best interests, and why? What does it ask the panel to find out?",
      shortLabel: "The standard",
      required: true,
    },
    morning: {
      type: "textarea",
      label: "Is her reaction on the morning of surgery a refusal, a fear to be managed, or evidence about her best interests? Who would have to show which it is?",
      shortLabel: "What the morning meant",
      required: true,
    },
    warrant: {
      type: "textarea",
      label:
        "Lay out Ms. Banks's argument for the second surgery and the strongest argument for a less invasive treatment. State each claim, its grounds, and its warrant. Add each argument's \"unless\": when would it stop working?",
      shortLabel: "Claim, grounds, and warrant",
      required: true,
    },
    item9: {
      type: "textarea",
      label: "Did Dennis's second conversation (item 9) change any grounds, or the weight of any reason? Which fact did the work?",
      shortLabel: "What item 9 changed",
      help: "Item 9 joins the case file once you answer the last prompt in Question 2.",
      required: true,
    },
    interests: {
      type: "textarea",
      label:
        "Dresser argues that decisions for a person who can't speak should give weight to what she experiences now. What does that point to here, and what would Dworkin's idea of interests in a whole life add or take away for someone who has never stated values?",
      shortLabel: "Her interests now",
      required: true,
      rows: 6,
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
      help: "Name the fact, word, or rule each argument depends on.",
      required: true,
    },
    consistency: {
      type: "textarea",
      label:
        "Would your recommendation be the same for a 61-year-old woman without a disability who had the same reaction on the morning of surgery and the same history after the dental visit? If not, what is the difference, and is it a difference in her experience or only in her diagnosis?",
      shortLabel: "The consistency test",
      required: true,
      rows: 6,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? The panel \"may not refuse treatment because of the patient's disability.\" Does that rule require the mastectomy, forbid nothing here, or need rewording? Give the strongest argument for the rule as written and the strongest for changing it.",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Ms. Quinn and the Second Surgery Date",
    filename: "quinn-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "standard", "morning"] },
      { title: "3. Reasons and warrants", ids: ["warrant", "item9", "interests"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "consistency", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice"] },
    ],
  },
};
