// Mr. Tull and the Donation Plan (focus case): a family has decided to stop life support, the
// patient registered as a donor, and the organ procurement organization proposes donation after
// circulatory death with normothermic regional perfusion. A nurse asks whether he will really be dead.
//
// Focus case for Chapter 16, Defining Death and Donating Organs. Written new for the case library to
// cover the chapter's donation half; the source books in Drive have no donation-after-circulatory-death
// case. Built from the chapter's section on the dead donor rule and from the national NRP policy
// announced in November 2026. Every person and the hospital are invented.
// The answer key, debrief, and items to verify are in the Google Doc
// "ETHOS Case Instructor Notes – Ch16 – Mr. Tull and the Donation Plan" in the instructor's Drive.
// Facts were decided by Claude on 2026-12-09 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/tull-dcd.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "tull-dcd",
  version: "0.1-draft",
  title: "Mr. Tull and the Donation Plan (Focus Case)",
  versionNote: "Draft 0.1. The medical background and the summary of the national policy need checking, and the hospital policy is invented for this case.",
  labels: { worksheet: "The three questions", section: "Question" },

  start: {
    heading: "Mr. Tull and the Donation Plan",
    lead:
      "A man with a devastating stroke is on a ventilator. He isn't brain dead, but he will never wake up, and his wife has decided to stop life support. He registered as an organ donor. The organ procurement organization proposes to recover his organs after his heart stops, using a newer technique that restores blood flow to his organs after he is declared dead. His ICU nurse asks the ethics committee a blunt question: if they restart his circulation, was he dead?",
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
      summary: "Ms. Monroe's account, and her question.",
      source: "Leah Monroe, RN, neuroscience ICU, Tuesday 10:20 a.m.",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Mr. Raymond Tull, 52"],
            ["Condition", "Large bleed in the brain six days ago. On a ventilator. He has some brainstem reflexes, coughs when suctioned, and sometimes breathes over the ventilator, so he does not meet the criteria for brain death. The neurologists expect him never to regain awareness."],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "On Sunday, his wife, Carla, decided to stop the ventilator. She says he told her many times he'd never want to live like this, and I believe her. That decision was made before anyone mentioned donation.",
            "On Monday, the organ procurement coordinator told her Raymond had registered as a donor and explained the plan (item 2). Carla said yes. The plan is to remove the ventilator Thursday in the operating room. If his heart stops within the time allowed, the doctors will wait five minutes, declare him dead, and then a machine will restart blood flow to his chest and abdomen, including his heart, while the arteries to his brain are blocked.",
            "I've cared for him for six days. I'm not against donation. But I don't understand how someone can be declared dead because his circulation stopped, and then have his circulation started again. If that's death, what does \"irreversible\" mean? And Carla doesn't know the details I've just written. She thinks they \"take the organs after he dies.\"",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["Is this plan consistent with the rule that organ donors must be dead first? What does Carla need to be told before Thursday?"],
        },
      ],
      notes: "Invented by Claude 2026-12-09 for this case. The clinical picture (a devastating hemorrhagic stroke, not brain dead, family decides to withdraw, registered donor) is typical of controlled DCD; needs a clinician's check.",
    },

    "opo-plan": {
      kind: "record",
      look: "document",
      title: "Donation plan and authorization summary",
      bandLabel: "Organ procurement organization",
      summary: "What the organ procurement organization proposes, and what Carla signed.",
      source: "Jordan Pike, donation coordinator, regional organ procurement organization",
      sections: [
        {
          heading: "Plan",
          rows: [
            ["Authorization", "First-person registration (state donor registry, 2019). Spouse informed and supportive."],
            ["Route", "Donation after circulatory death, with thoracoabdominal normothermic regional perfusion (TA-NRP)."],
            ["Before withdrawal", "Blood thinner (heparin) to keep clots from forming in the organs; tubes placed in the large blood vessels in the groin, under local anesthetic, to connect the perfusion machine later. Both are done for the organs, not for Mr. Tull."],
            ["Withdrawal", "In the operating room, by the ICU team, with comfort medicines. The transplant team stays out of the room."],
            ["Death", "Declared by the ICU physician after five minutes without circulation, shown by an arterial line."],
            ["After death", "The perfusion machine restores warm, oxygen-rich blood to the chest and abdomen. The vessels to the head are clamped first so no blood reaches the brain. The heart may begin beating again inside the body. Organs are assessed and recovered."],
            ["If he does not die within 90 minutes", "Donation stops. He returns to the ICU for comfort care until he dies."],
          ],
        },
        {
          heading: "What the authorization form said",
          paragraphs: [
            "\"I understand that organ recovery will take place after death is declared, and that medications or procedures may be used to preserve organ function.\"",
          ],
        },
      ],
      notes:
        "Invented by Claude 2026-12-09, modeled on published descriptions of TA-NRP and the national policy's requirements. The 90-minute limit, the five-minute wait, and the pre-mortem steps need checking against current practice; protocols vary.",
    },

    nrp: {
      kind: "background",
      title: "Donation after circulatory death and regional perfusion",
      summary: "How DCD works, what the five-minute wait is for, and what NRP adds.",
      sections: [
        {
          heading: "Donation after circulatory death",
          paragraphs: [
            "In controlled donation after circulatory death (DCD), a patient who is not brain dead has life support removed after a separate decision that it no longer serves him. When circulation stops, the team waits a set period, commonly five minutes in the United States, to be sure the heart doesn't start again on its own. No one attempts to restart it. Death is then declared, and organs are recovered. Organs are damaged by the time without blood flow, so speed matters.",
          ],
        },
        {
          heading: "Irreversible or permanent",
          paragraphs: [
            "The law says death is the irreversible stopping of circulation and breathing. After five minutes, a heart could sometimes be restarted with CPR. What DCD relies on is that circulation won't return on its own and that no one will try to restore it, so its loss is permanent. Some argue that permanent is enough; others say the law requires more.",
          ],
        },
        {
          heading: "Normothermic regional perfusion (NRP)",
          paragraphs: [
            "In TA-NRP, after death is declared, surgeons connect a machine that pumps warm, oxygenated blood through the chest and abdomen. The heart often starts beating again. Before this, they clamp the arteries to the head so that blood cannot reach the brain. Supporters say NRP produces more and healthier organs, and that because brain circulation is blocked, the person remains dead. Critics say that deliberately restoring circulation shows the earlier loss of circulation wasn't irreversible, so the donor wasn't dead under the law when declared.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "That DCD donors are brain dead. They are not; that is why the declaration rests on circulation.",
            "That the transplant team decides when to stop life support. Safeguards require that the decision to withdraw come first and be made by the patient's own team and family.",
            "That NRP is the same everywhere. Hospitals and organ procurement organizations differ, and some hospitals don't allow it.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-09 from Chapter 16's account and published descriptions of TA-NRP (see the OPTN Ethics Committee's 2023–24 white paper on NRP and the 2021 ACP statement opposing it). Needs a clinician's check.",
    },

    policies: {
      kind: "policy",
      title: "National rules and the hospital's policy",
      bandLabel: "Policy and law",
      summary: "The new national NRP policy, and what this hospital's DCD policy says.",
      sections: [
        {
          heading: "The national NRP policy (November 2026)",
          paragraphs: [
            "In November 2026, the national transplant network's board approved a policy on NRP by emergency action, after reviews of how some donations had been handled. It is open for public comment through December 28, 2026, and its first requirements take effect January 7, 2027. Among them:",
          ],
          items: [
            "NRP may not begin until five minutes after the heart stops and death has been declared by the hospital's own team.",
            "The NRP team must take every necessary step to prevent blood flow to the brain.",
            "Procedures done before death to prepare for NRP, such as placing tubes in blood vessels, require the consent of the donor or the donor's legal representative (a later phase).",
            "Families must be told that NRP is meant to make the organs more usable, and that there is a potential risk of restoring blood flow to the brain (a later phase).",
          ],
        },
        {
          heading: "Hospital policy on donation after circulatory death",
          items: [
            "The decision to withdraw life support must be made and documented before donation is discussed, by the patient or surrogate with the patient's own care team.",
            "The ICU physician who declares death may have no role in organ recovery or transplantation.",
            "The hospital permits NRP when the organ procurement organization follows national policy. (Adopted 2025; under review.)",
          ],
        },
      ],
      notes:
        "The national policy summary paraphrases the OPTN NRP policy page on hrsa.gov (checked 2026-12-09: public comment Nov. 13 – Dec. 28, 2026; Phase 1 effective Jan. 7, 2027; emergency approval). Verify every date and requirement before class; this is changing. The hospital policy is invented by Claude 2026-12-09.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "Will Mr. Tull be dead when his organs are recovered, as the plan stands?",
      blocks: [
        { type: "items", heading: "The case file", ids: ["request", "opo-plan", "nrp", "policies"] },
        { type: "prompts", ids: ["permanent", "dead-donor", "first-answer"] },
      ],
    },
    {
      id: "q2",
      title: "Does the answer change when one fact changes?",
      tools: ["q4"],
      introduction: ["Here are five versions of what could happen on Thursday. Take each on its own, against the plan as it stands. For each, keep your first answer or change it."],
      blocks: [
        {
          type: "reveal",
          after: "first-answer",
          heading: "Five versions of the case",
          locked: "The five versions open after you write your first answer in Question 1.",
          blocks: [
            {
              type: "record",
              heading: "The procedure",
              rows: [
                ["A", "No NRP. After five minutes without circulation, death is declared and organs are recovered with no blood flow restored."],
                ["B", "No NRP, and the protocol's wait is two minutes instead of five."],
                ["C", "NRP as planned. The vessels to the head are clamped, but the monitoring can't fully confirm that no blood reaches the brain."],
              ],
            },
            {
              type: "record",
              heading: "Before and after",
              rows: [
                ["D", "Carla is told, before Thursday, everything in the plan, including that his heart may beat again inside his body. She still says yes."],
                ["E", "Carla is told everything and says, \"Then no. Do it the regular way, or not at all.\""],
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
        { type: "prompts", ids: ["deciding-fact", "truog-miller"] },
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
    permanent: {
      type: "textarea",
      label:
        "The law says \"irreversible.\" The plan relies on \"permanent.\" Say what each word means here, and whether Mr. Tull meets each one after five minutes. Is this a disagreement about a fact, or about a word?",
      shortLabel: "Irreversible or permanent?",
      required: true,
      rows: 6,
    },
    "dead-donor": {
      type: "textarea",
      label:
        "The dead donor rule has two parts: the donor must be dead, and recovery must not cause his death. Test the plan against each part. Does restoring circulation to the chest, but not the brain, change your answer?",
      shortLabel: "The dead donor rule",
      required: true,
      rows: 6,
    },
    "first-answer": {
      type: "textarea",
      label: "In one or two sentences: should the hospital go ahead with the plan as written on Thursday?",
      shortLabel: "First answer",
      required: true,
      rows: 3,
    },
    "version-a": { type: "text", label: "A: no NRP, five-minute wait", shortLabel: "Version A", required: true },
    "version-b": { type: "text", label: "B: no NRP, two-minute wait", shortLabel: "Version B", required: true },
    "version-c": { type: "text", label: "C: NRP, brain flow not fully confirmed blocked", shortLabel: "Version C", required: true },
    "version-d": { type: "text", label: "D: Carla is told everything and says yes", shortLabel: "Version D", required: true },
    "version-e": { type: "text", label: "E: Carla is told everything and says no to NRP", shortLabel: "Version E", required: true },
    "deciding-fact": {
      type: "textarea",
      label: "Which fact did the work when your answer changed? If nothing changed it, why not?",
      shortLabel: "The deciding fact",
      required: true,
    },
    "truog-miller": {
      type: "textarea",
      label:
        "Truog and Miller argue that what really protects donors is valid consent and the fact that the donor can't be harmed, not the declaration of death. Under their rule, which versions pass? Under the dead donor rule? Where the two rules give different answers, which would you rather a hospital follow, and why?",
      shortLabel: "Two rules compared",
      required: true,
      rows: 6,
    },
    policy: {
      type: "textarea",
      label:
        "Is the rule right? Write one or two sentences of hospital policy on NRP: whether to allow it, and what a family must be told before agreeing. The national policy is open for comment until December 28. If you would change it, say how.",
      shortLabel: "The policy",
      required: true,
      rows: 5,
    },
    note: {
      type: "textarea",
      label: "Note to Ms. Monroe: what should happen before Thursday, what Carla should be told and by whom, and the one fact that would change your advice.",
      shortLabel: "Note to Ms. Monroe",
      required: true,
      rows: 6,
    },
  },

  report: {
    title: "Focus case report",
    heading: "Focus case report: Mr. Tull and the Donation Plan",
    filename: "tull-dcd-report.html",
    sections: [
      { title: "Note to Ms. Monroe", ids: ["note"] },
      { title: "Question 1. The plan as it stands", ids: ["permanent", "dead-donor", "first-answer"] },
      {
        title: "Question 2. When one fact changes",
        ids: ["version-a", "version-b", "version-c", "version-d", "version-e", "deciding-fact", "truog-miller"],
      },
      { title: "Question 3. The policy", ids: ["policy"] },
    ],
  },
};
