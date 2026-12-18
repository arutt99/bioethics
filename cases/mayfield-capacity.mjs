// Ms. Mayfield and the Breathing Tube (focus case): a psychiatrist has found that a young woman
// who refuses intubation has capacity, though she doesn't accept how sick she is. Committees test the
// finding against the four abilities, then see how one changed fact moves it.
//
// Focus case for Chapter 8, Capacity and Deciding for Others. Built from Cases That Haunt Us, vol. 2,
// ch. 1 ("God's Telling Me I Can't Trust You"), renamed, with the pregnancy taken out so the case
// stays on capacity, the faith community made an invented congregation, and every line written fresh.
// The answer key, debrief, real outcome, and items to verify are in the Google Doc
// "ETHOS Case Instructor Notes – Ch08 – Ms. Mayfield and the Breathing Tube" in the instructor's Drive.
// Facts beyond the source were decided by Claude on 2026-12-09 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/mayfield-capacity.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "mayfield-capacity",
  version: "0.1-draft",
  title: "Ms. Mayfield and the Breathing Tube (Focus Case)",
  versionNote: "Draft 0.1. The medical background needs a clinician's check, and the hospital policy is invented for this case.",
  labels: { worksheet: "The three questions", section: "Question" },

  start: {
    heading: "Ms. Mayfield and the Breathing Tube",
    lead:
      "A 23-year-old woman with severe pneumonia is refusing a breathing tube that her doctors say she needs within hours. She doesn't believe she is that sick. The psychiatrist has just found that she has the capacity to refuse. The ICU physician isn't sure the finding is right, and asks the ethics committee to look at it before her oxygen falls any further.",
  },

  caseFile: {
    heading: "Case file",
  },

  items: {
    request: {
      kind: "record",
      look: "letter",
      title: "Request for ethics consultation",
      bandLabel: "Urgent consultation request",
      summary: "Dr. Arakawa's question about the capacity finding.",
      source: "Dr. Kenji Arakawa, attending physician, medical ICU, Tuesday 6:10 p.m.",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Ms. Danielle Mayfield, 23"],
            ["Diagnosis", "Severe COVID-19 pneumonia; her oxygen level keeps falling despite high-flow oxygen."],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Ms. Mayfield came in this afternoon short of breath and agreed to come to the ICU. She has accepted oxygen, antibiotics, and other medicines. She refuses intubation and a ventilator. Without them, I expect her to tire out and die tonight. With them, a woman her age has a good chance of recovering.",
            "She says she isn't that sick, that the numbers on the monitor exaggerate it, and that God will see her through. Psychiatry has found that she has capacity (item 2). I respect Dr. Hollis, but I don't see how someone who rejects her own diagnosis can be making an informed refusal.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["Does she have the capacity to refuse? If she does, must we let her? If she doesn't, who decides?"],
        },
      ],
      notes:
        "Restates the source's core: a young woman admitted to the ICU with COVID-19, dismissing the diagnosis, refusing urgently recommended intubation; psychiatry found capacity; the ethics consultant doubted an informed refusal was possible without accepting the diagnosis. The pregnancy in the source was removed on purpose; age 23 instead of 21; names and times decided by Claude 2026-12-09 – review.",
    },

    "capacity-note": {
      kind: "record",
      look: "chart",
      title: "Psychiatry capacity assessment",
      bandLabel: "Consultation note",
      summary: "Dr. Hollis's questions, Ms. Mayfield's answers, and his finding.",
      source: "Dr. Owen Hollis, consultation-liaison psychiatry, 5:30 p.m.",
      sections: [
        {
          heading: "Background",
          paragraphs: [
            "Alert, oriented to person, place, date, and situation. No history of psychiatric illness. No signs of delirium on a standard screen. Speaks clearly in full sentences between breaths. Says at first that she doesn't trust the doctors here. After about 40 minutes she tells me more: her congregation, a small church she joined two years ago, teaches members to rely on God and on fellow believers, and to be wary of outsiders, especially white doctors, who she says \"have never told us the truth.\" She declined a chaplain.",
          ],
        },
        {
          heading: "The four abilities",
          rows: [
            ["Expressing a choice", "\"No tube. No machine.\" Consistent all afternoon and with three different clinicians."],
            ["Understanding", "Can repeat in her own words what intubation is, that the team thinks she could die without it, and that a ventilator would breathe for her while her lungs heal."],
            ["Appreciating", "\"I hear you. I just don't believe I'm that sick. I've had bad colds before. Those numbers are how you get people on machines.\" When asked what happens if the team is right: \"Then God decides. But you're not right.\""],
            ["Reasoning", "Ties her choice to her faith and to her distrust: \"God told me to trust Him, not you. Every time somebody like me trusted somebody like you, it went bad.\" Compares her options in those terms."],
          ],
        },
        {
          heading: "Finding",
          paragraphs: [
            "She holds unusual beliefs, and her decision-making is atypical. But her beliefs are long-standing, shared with her community, and consistent with her values, not the product of a mental illness or delirium. She meets the standard for capacity to refuse intubation. I recommend continuing to offer it, building trust, and asking whether anyone she trusts could come in.",
          ],
        },
      ],
      notes:
        "The finding restates the source (atypical beliefs and decision-making, capacity found out of respect for autonomy; distrust taught by her faith community, especially of white clinicians). The source names a real religious group; replaced with an invented small congregation, as the case mapping advised. Her quoted answers and the screening details were drafted by Claude 2026-12-09 – review.",
    },

    pneumonia: {
      kind: "background",
      title: "Severe pneumonia and the breathing tube",
      summary: "What happens to breathing in severe pneumonia, and what a ventilator can and can't do.",
      sections: [
        {
          heading: "What it is",
          paragraphs: [
            "In severe pneumonia, the lungs fill with fluid and inflammation, so oxygen can't pass into the blood well. At first a person breathes faster and harder to keep up. Oxygen through a mask or a high-flow tube in the nose can help for a while. If the lungs keep getting worse, the breathing muscles tire, oxygen falls, and the heart and brain begin to fail.",
          ],
        },
        {
          heading: "What a ventilator can and can't do",
          paragraphs: [
            "A breathing tube is placed through the mouth into the windpipe, usually with sedation, and a ventilator pushes oxygen-rich air into the lungs. It doesn't cure pneumonia. It does the work of breathing while the lungs heal, which can take days to weeks. Young, previously healthy adults on a ventilator for pneumonia usually survive, though not all do, and the tube carries its own risks, such as infection and weakness.",
          ],
        },
        {
          heading: "How fast things change",
          paragraphs: [
            "Someone who is talking in full sentences in the afternoon can be too exhausted or too low on oxygen to think clearly by night. Low oxygen itself can cause confusion.",
          ],
        },
      ],
      notes: "Drafted by Claude 2026-12-09. Needs a clinician's check, including survival for young adults ventilated for COVID-19 pneumonia in 2026; numbers only from a source.",
    },

    "capacity-policy": {
      kind: "policy",
      title: "Hospital policy: assessing decision-making capacity",
      bandLabel: "Hospital policy",
      summary: "Who decides capacity here, and what happens when clinicians disagree.",
      sections: [
        {
          items: [
            "Adult patients are presumed to have capacity. The attending physician assesses capacity for each significant decision.",
            "When capacity is uncertain for a high-risk decision, psychiatry should be consulted. Psychiatry's finding is the hospital's standard.",
            "An attending who disagrees with a psychiatry finding may request a second psychiatric opinion or an ethics consultation, but may not act against the finding in the meantime except in an emergency where a delay would cause serious harm.",
            "Capacity must be reassessed when the patient's condition changes.",
          ],
        },
      ],
      notes: "Invented by Claude 2026-12-09 from the source's statement that psychiatry's determination was the institution's gold standard. Not a real hospital's policy; say so in class.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "Does Ms. Mayfield have the capacity to refuse, as the case stands?",
      blocks: [
        { type: "items", heading: "The case file", ids: ["request", "capacity-note", "pneumonia", "capacity-policy"] },
        { type: "prompts", ids: ["which-ability", "understand-appreciate", "first-answer"] },
      ],
    },
    {
      id: "q2",
      title: "Does the answer change when one fact changes?",
      tools: ["q4"],
      introduction: ["Here are five ways the evening could go. Take each one on its own, against the case as it stands. For each, keep your first answer or change it."],
      blocks: [
        {
          type: "reveal",
          after: "first-answer",
          heading: "Five versions of the case",
          locked: "The five versions open after you write your first answer in Question 1.",
          blocks: [
            {
              type: "record",
              heading: "What she says",
              rows: [
                ["A", "\"I know I could die tonight. I believe that. God may take me, and I'm ready. I still won't have the tube.\""],
                ["B", "An hour ago, she quietly asked her nurse whether she could still get a COVID vaccine."],
              ],
            },
            {
              type: "record",
              heading: "What happens",
              rows: [
                ["C", "At 11 p.m., her oxygen is lower. She can't say what day it is and calls the nurse by her sister's name. She still says, \"No tube.\""],
                ["D", "She agrees to let the team call her uncle. He says, \"That is not how she was raised,\" and asks to speak to her."],
                ["E", "A Black ICU nurse who has cared for her all afternoon sits with her for twenty minutes. Afterward Ms. Mayfield says she'll \"think about it\" if the nurse stays with her."],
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
        { type: "prompts", ids: ["deciding-fact", "sliding-scale"] },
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
    "which-ability": {
      type: "textarea",
      label: "Go through the four abilities in Dr. Hollis's note. Which one, if any, is in doubt? Quote the words that make you think so.",
      shortLabel: "The four abilities",
      required: true,
    },
    "understand-appreciate": {
      type: "textarea",
      label:
        "She can repeat what the team says but doesn't believe it applies to her. Is that a failure to appreciate, or a reasoned disagreement with doctors she distrusts? What would you need to know to tell the difference? Is the illness, or something else, doing the deciding?",
      shortLabel: "Understanding or appreciating?",
      required: true,
      rows: 6,
    },
    "first-answer": {
      type: "textarea",
      label: "In one or two sentences: does she have capacity to refuse intubation tonight, and what should the team do?",
      shortLabel: "First answer",
      required: true,
      rows: 3,
    },
    "version-a": { type: "text", label: "A: she says she knows she could die", shortLabel: "Version A", required: true },
    "version-b": { type: "text", label: "B: she asked about the vaccine", shortLabel: "Version B", required: true },
    "version-c": { type: "text", label: "C: at 11 p.m. she is confused", shortLabel: "Version C", required: true },
    "version-d": { type: "text", label: "D: her uncle wants to talk to her", shortLabel: "Version D", required: true },
    "version-e": { type: "text", label: "E: she'll think about it if the nurse stays", shortLabel: "Version E", required: true },
    "deciding-fact": {
      type: "textarea",
      label: "Which fact did the work when your answer changed? If nothing changed it, why not? In version D, is the uncle's call help, pressure, or both?",
      shortLabel: "The deciding fact",
      required: true,
    },
    "sliding-scale": {
      type: "textarea",
      label:
        "Should the bar for capacity be higher because refusing could kill her? Would anyone have checked her capacity if she had said yes to the tube? Say whether the sliding scale helps or hurts here, and why.",
      shortLabel: "The sliding scale",
      required: true,
      rows: 5,
    },
    policy: {
      type: "textarea",
      label:
        "Write one or two sentences of hospital policy for when an attending and a psychiatrist disagree about a patient's capacity to refuse life-saving treatment, and time is short. It should give a sensible answer in every version from Question 2. If no rule can, say which version it gets wrong.",
      shortLabel: "The policy",
      required: true,
      rows: 5,
    },
    note: {
      type: "textarea",
      label: "Note to Dr. Arakawa: what the team should do tonight, and the one fact that would change your advice.",
      shortLabel: "Note to Dr. Arakawa",
      required: true,
      rows: 6,
    },
  },

  report: {
    title: "Focus case report",
    heading: "Focus case report: Ms. Mayfield and the Breathing Tube",
    filename: "mayfield-capacity-report.html",
    sections: [
      { title: "Note to Dr. Arakawa", ids: ["note"] },
      { title: "Question 1. Capacity as the case stands", ids: ["which-ability", "understand-appreciate", "first-answer"] },
      {
        title: "Question 2. When one fact changes",
        ids: ["version-a", "version-b", "version-c", "version-d", "version-e", "deciding-fact", "sliding-scale"],
      },
      { title: "Question 3. The policy", ids: ["policy"] },
    ],
  },
};
