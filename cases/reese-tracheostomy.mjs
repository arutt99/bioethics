// Mr. Reese and the Tracheostomy: an unidentified pedestrian, now named but with no one to speak
// for him, is due for a routine tracheostomy on day 12 in the ICU, and the team is hesitant.
//
// Scaffolding case for Chapter 3, Reasoning Through Hard Cases. Built from
// "ETHOS Scaffolding Case Draft – Ch03 – Mr. Reese and the Tracheostomy (0.1)" in the
// instructor's Drive, which restates Sivertsen, "Whose Job Is It to Care (If Not Mine)?,"
// Bioethics Cases That Haunt Us, vol. 2, ch. 12, with new names and new wording.
// The answer key, debrief (including what happened), and items to verify stay in that Google Doc.
// Facts beyond the source were decided by Claude on 2026-12-07 and await the instructor's review.
// Item 5 is a staged reveal: it joins the case file once Step 4, Part 1 is answered.
//
// Build: node tools/build-activity.mjs cases/reese-tracheostomy.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "reese-tracheostomy",
  version: "0.1-draft",
  title: "Mr. Reese and the Tracheostomy",
  versionNote: "Draft 0.1. The tracheostomy background needs a clinician's check, and the hospital policy is invented for this case.",
  labels: { worksheet: "Steps", section: "Step" },

  start: {
    heading: "Mr. Reese and the Tracheostomy",
    lead:
      "A man struck by a car twelve days ago is still on a ventilator in intensive care. For a patient on a ventilator this long, the usual next step is a tracheostomy, a breathing tube placed through the neck, which is safer and more comfortable over weeks than a tube through the mouth. He can't consent, and no one has been found who can consent for him. The team is hesitant, and some of the reasons being given have more to do with who he is than with what the procedure would do for him. The team has asked the ethics committee whether it should go ahead.",
    sections: [
      {
        heading: "Your role",
        paragraphs: [
          "You are members of the hospital's ethics committee. The decision to operate rests with the team under the hospital's policy, and later with a court-appointed guardian. Your job is to test the reasons being given and recommend what the team should do now.",
        ],
      },
      {
        heading: "What you will produce",
        paragraphs: ["Answers to four steps, including a recommendation in full."],
      },
      {
        heading: "Timing",
        paragraphs: ["Read all four case-file items together (about 7 minutes), then work the steps (about 28 minutes). One more item arrives during Step 4."],
      },
    ],
  },

  caseFile: {
    heading: "Case file",
    intro: ["Read all four items before you start. A fifth arrives during Step 4."],
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request for ethics consultation",
      bandLabel: "Consultation request",
      summary: "Dr. Kowalski's account of Mr. Reese's injuries, his history, and the team's unease.",
      source: "Dr. Anita Kowalski, ICU attending",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Mr. Calvin Reese, about 50"],
            ["Hospital day", "12"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Mr. Reese came in as an unidentified pedestrian hit by a car. A bystander said he was lying in the road behind a speed bump when the car went over him. He was talking but confused when he arrived, and his urine test was positive for cocaine and marijuana. Ethics helped us go ahead with emergency surgery and stabilization without consent.",
            "Police identified him by fingerprints on day 8. His records show schizophrenia and one suicide attempt, years ago. Some of the staff now wonder whether he lay down in the road on purpose; nobody knows.",
            "He has no head injury on imaging. He wakes and drifts, gets agitated, and has needed sedation and soft restraints to keep his breathing tube in. He isn't moving his arms and legs as much as we'd expect, and he is slow to come off the ventilator.",
            "By our usual practice he'd have a tracheostomy around now. Several of us are uneasy about doing an elective procedure on a man who can't agree to it, with his history and no idea what kind of life he'd go back to.",
          ],
        },
        { heading: "Question for the committee", paragraphs: ["Should we go ahead?"] },
      ],
      notes: "Facts restate the source; names and framing are drafted. \"About 50\" (source: middle-aged) and \"soft\" restraints (source: physical restraints) need review.",
    },

    "social-work": {
      kind: "record",
      look: "chart",
      title: "Social work note: the search for a decision-maker",
      bandLabel: "Social work note",
      summary: "Who has been looked for, what is known about his life, and when a guardian might be named.",
      sections: [
        {
          rows: [
            ["Identification", "None on arrival. Name confirmed day 8 through police."],
            ["Family", "Records suggest two adult children and possibly a sister. No working phone numbers or addresses. Shelter and clinic contacts tried; none knows the family."],
            ["History", "No fixed address for several years. No health insurance. Seen at a county mental health clinic in the past."],
            ["Wishes", "No advance directive, no health care agent, and nothing in his records about what treatment he would or wouldn't want."],
            ["Guardian", "Legal has filed for an emergency guardian. Expected hearing: two to three weeks."],
          ],
        },
      ],
      notes:
        "Source, except: the details of the family search are drafted, and the two-to-three-week hearing was decided by Claude 2026-12-07 (the source says only that legal filed for state guardianship). Review.",
    },

    tracheostomy: {
      kind: "background",
      title: "Tracheostomy",
      summary: "What the procedure is, what it does for a patient on a ventilator, and its risks.",
      sections: [
        {
          heading: "What it is",
          paragraphs: ["A tracheostomy is a small surgical opening in the front of the neck through which a breathing tube is placed."],
        },
        {
          heading: "What it does",
          paragraphs: [
            "For patients who need a ventilator for more than a week or two, it is usually more comfortable than a tube through the mouth, needs less sedation, makes it easier to wean from the ventilator, and allows some patients to speak and eat again.",
            "It carries the risks of any surgery (bleeding, infection) and some of its own.",
          ],
        },
        {
          heading: "Over time",
          paragraphs: [
            "Most tracheostomies placed for a stay in intensive care can later be removed once the patient breathes well on his own, and the opening usually closes. Practices differ on timing; many ICUs consider it after about 10 to 14 days on the ventilator.",
          ],
        },
      ],
      limits: ["How Mr. Reese in particular would do, or what kind of recovery he might make."],
      notes: "Drafted by Claude 2026-12-07. Needs a clinician's check, including typical timing and whether an ICU tracheostomy can usually be removed later.",
    },

    policy: {
      kind: "policy",
      title: "Hospital policy: decisions for patients with no surrogate",
      bandLabel: "Hospital policy (invented for this case)",
      summary: "What the team may do while a guardian is being sought.",
      sections: [
        {
          items: [
            "In an emergency, the team may give treatment needed to prevent death or serious harm without consent.",
            "For treatment that isn't an emergency, while a guardian is being sought, the team may go ahead with a procedure that is standard care for the patient's condition and in his best interests if the attending and a second physician not on the team agree in writing and the ethics committee reviews the decision.",
            "Decisions to withhold or withdraw life-sustaining treatment for an unrepresented patient wait for the guardian, except where the treatment can no longer help.",
            "Decisions are made by the best interests standard unless there is evidence of what the patient himself would want.",
          ],
        },
      ],
      limits: ["This policy is invented for this case. Real hospitals and states handle patients with no one to speak for them in different ways."],
      notes: "Invented by Claude 2026-12-07; review, and decide whether to name a real hospital or state rule instead.",
    },

    rehab: {
      kind: "record",
      look: "chart",
      title: "Rehabilitation medicine consult",
      bandLabel: "Consult note",
      summary: "New imaging, and what it means for his weakness and his recovery.",
      revealAfter: "lean-before",
      sections: [
        {
          paragraphs: [
            "New imaging shows severe, long-standing narrowing of the spinal canal in his neck. Together with his injuries and the weeks in intensive care, this explains the weakness in his arms and legs.",
            "Some or much of the function he has lost may come back with time, if he gets continued physical therapy and daily range-of-motion exercises.",
          ],
        },
      ],
      notes: "Restates the source. \"Some or much\" was decided by Claude 2026-12-07 (the source says only that it might be recoverable with therapy); review.",
    },
  },

  worksheet: [
    {
      id: "step1",
      title: "Set it up",
      introduction: ["About 5 minutes. You've done these moves before, so there is no model. Keep each answer short."],
      blocks: [{ type: "prompts", ids: ["decision", "options", "two-arguments"] }],
    },
    {
      id: "step2",
      title: "Line up the clear cases",
      introduction: [
        "About 8 minutes. The main way to test whether a rule fits is to compare the hard case with clear ones. Line them up, from clear cases toward the hard one, and see which circumstance changes the answer.",
      ],
      blocks: [
        {
          type: "callout",
          label: "Worked example: the two ends of the line",
          paragraphs: [
            "Case A (clearly do it). A man in the same condition, on day 12, whose wife is his surrogate and agrees to a tracheostomy after the team explains it. Nearly everyone would go ahead. What makes it clear: standard care that is likely to help, with consent from someone entitled to give it.",
            "Case B (clearly don't). A man in the same condition who told his doctors before he was put on the ventilator, clearly and while able to decide, that he never wanted a tracheostomy. Nearly everyone would hold off. What makes it clear: the patient's own refusal of this very procedure.",
          ],
        },
        {
          type: "prompts",
          heading: "Place two more cases and Mr. Reese",
          intro: "For each, say where it sits on the line between A and B, and what makes it sit there.",
          ids: ["case-c", "case-d", "case-reese"],
        },
        { type: "prompts", heading: "The three-step check", ids: ["three-step"] },
        {
          type: "callout",
          label: "Check",
          paragraphs: ["You're done when you can name the one feature that separates Mr. Reese from Case A."],
        },
      ],
    },
    {
      id: "step3",
      title: "Change one fact, and redescribe",
      introduction: [
        "About 7 minutes. If removing a fact wouldn't change your judgment, that fact isn't doing much work. Here, the danger runs the other way: facts that shouldn't be doing any work may be doing a lot.",
      ],
      blocks: [
        {
          type: "list",
          heading: "Consistency test",
          intro: "The facts:",
          ordered: true,
          items: [
            "He has no health insurance.",
            "He has had no fixed address for several years.",
            "His urine test showed cocaine and marijuana.",
            "He has schizophrenia.",
            "He made a suicide attempt years ago.",
            "A bystander saw him lying in the road before he was hit.",
            "No family has been found.",
            "He isn't moving his limbs as expected and is slow to wean.",
          ],
        },
        { type: "prompts", ids: ["consistency"] },
        { type: "prompts", heading: "Two descriptions", ids: ["redescribe"] },
        {
          type: "callout",
          label: "Check",
          paragraphs: ["You're done when you have named which facts the team's unease actually rests on, and which of those bear on his wishes or his benefit."],
        },
      ],
    },
    {
      id: "step4",
      title: "Lean, learn, and recommend",
      introduction: ["About 8 minutes. Answer Part 1 before you go on. A new item joins the case file when you do."],
      blocks: [
        { type: "prompts", heading: "Part 1, before the new fact", ids: ["lean-before"] },
        {
          type: "reveal",
          after: "lean-before",
          heading: "New in the case file",
          locked: "Item 5 joins the case file once you answer Part 1.",
          blocks: [{ type: "items", ids: ["rehab"] }],
        },
        { type: "prompts", heading: "Part 2, after the new fact", ids: ["lean-after"] },
        {
          type: "callout",
          label: "A complete recommendation",
          paragraphs: [
            "Says what should be done, by whom, and when; gives your strongest reasons, tied to facts; names which of the seven moves you make against the strongest argument on the other side; says what the decision still owes that side; and says what would change your mind.",
          ],
        },
        { type: "prompts", ids: ["recommendation"] },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "The decision and who decides: state the decision fairly, in words that don't hide a verdict. Who decides now, under the hospital's policy, and who will decide later?",
      shortLabel: "The decision and who decides",
      required: true,
      rows: 3,
    },
    options: {
      type: "textarea",
      label: "The options: name at least three real options.",
      shortLabel: "The options",
      help: "“Wait for the guardian” is one.",
      required: true,
      rows: 3,
    },
    "two-arguments": {
      type: "textarea",
      label: "The two arguments: lay out the case for going ahead and the case for holding off, each as claim, grounds, and warrant, in one line apiece.",
      shortLabel: "The two arguments",
      required: true,
      rows: 4,
    },
    "case-c": {
      type: "textarea",
      label: "Case C. An unidentified man arrives unconscious and can't breathe; the team puts in a breathing tube without consent.",
      shortLabel: "Case C",
      required: true,
      rows: 2,
    },
    "case-d": {
      type: "textarea",
      label: "Case D. An unrepresented patient on day 12 whose brain injury leaves no realistic chance of waking.",
      shortLabel: "Case D",
      required: true,
      rows: 2,
    },
    "case-reese": { type: "textarea", label: "Mr. Reese.", shortLabel: "Mr. Reese on the line", required: true, rows: 2 },
    "three-step": {
      type: "textarea",
      label:
        "Pick the clear case Mr. Reese is closest to. (1) Name it and its answer. (2) Say what feature made it clear. (3) Say whether that feature is present in Mr. Reese's case, absent, or replaced by something else that does the same work.",
      shortLabel: "The three-step check",
      required: true,
      rows: 5,
    },
    consistency: {
      type: "textarea",
      label:
        "For each fact above, say whether it bears on (a) what Mr. Reese would want, (b) whether a tracheostomy would help him, or (c) neither. Then ask: would the team hesitate if this fact were missing and everything else stayed the same?",
      shortLabel: "Consistency test",
      required: true,
      rows: 9,
    },
    redescribe: {
      type: "textarea",
      label:
        "One way to describe the case is “doing elective surgery on a man who can't consent.” Write a second, equally accurate description that calls up different clear cases. Which description fits the facts better, and what does yours bring out that the first leaves out?",
      shortLabel: "Two descriptions",
      required: true,
      rows: 4,
    },
    "lean-before": {
      type: "textarea",
      label:
        "Nobody can find out tonight whether Mr. Reese lay down in the road on purpose, or what he would want now. If that question stays open, which way should the team lean, and who carries the burden of proof? Answer in two sentences: what would be lost by leaning the wrong way in each direction, and what the evidence you have suggests.",
      shortLabel: "Lean before the new fact",
      required: true,
      rows: 4,
    },
    "lean-after": {
      type: "textarea",
      label: "Does item 5 change your lean or your burden of proof? Why or why not?",
      shortLabel: "Lean after the new fact",
      help: "Item 5 appears in the case file, and just above, once you've answered Part 1.",
      required: true,
      rows: 3,
    },
    recommendation: {
      type: "textarea",
      label: "Recommendation (about 150 words).",
      shortLabel: "Recommendation",
      required: true,
      rows: 9,
    },
  },

  optionSets: {},
  perspectives: {},

  report: {
    title: "Scaffolding case report",
    heading: "Scaffolding case report: Mr. Reese and the Tracheostomy",
    filename: "reese-scaffold-report.html",
    sections: [
      { title: "Recommendation", ids: ["recommendation"] },
      { title: "Step 1. Setting it up", ids: ["decision", "options", "two-arguments"] },
      { title: "Step 2. The line of cases", ids: ["case-c", "case-d", "case-reese", "three-step"] },
      { title: "Step 3. Consistency and redescription", ids: ["consistency", "redescribe"] },
      { title: "Step 4. The lean, before and after the new fact", ids: ["lean-before", "lean-after"] },
    ],
  },
};
