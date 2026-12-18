// Mr. Abernathy and the Code Status Order: a capable patient who refuses the blood that would save
// him asks that CPR still be attempted, and his physician asks to write a do-not-resuscitate order anyway.
//
// Committee consult for Chapter 17, Withdrawing Treatment and Futility. Built from the archive case
// "DNR?" (Cases folder), renamed and set in 2026, with every line written fresh.
// The answer key, debrief, real-world background, and items to verify are in the Google Doc
// "ETHOS Case Instructor Notes – Ch17 – Mr. Abernathy and the Code Status Order" in the instructor's Drive.
// Facts beyond the source were decided by Claude on 2026-12-09 and await the instructor's review.
//
// Build: node tools/build-activity.mjs cases/abernathy-dnr.mjs docs/activities

export default {
  schemaVersion: 2,
  id: "abernathy-dnr",
  version: "0.1-draft",
  title: "Mr. Abernathy and the Code Status Order",
  versionNote: "Draft 0.1. The medical background needs a clinician's check, and the hospital policy and state law are invented for this case.",
  labels: { worksheet: "The five questions", section: "Question" },

  start: {
    heading: "Mr. Abernathy and the Code Status Order",
    lead:
      "A 74-year-old man on dialysis is bleeding slowly from his intestines. A transfusion would very likely save him, but he is a Jehovah's Witness and refuses it. Without blood, his doctors expect him to die within a day or two. Twice since yesterday his heart has stopped, and twice CPR has started it again. He wants CPR again if it stops a third time. His physician believes another round would only hurt him, and asks the ethics committee whether she may write a do-not-resuscitate order without his agreement.",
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
      summary: "Dr. Sato's account of Mr. Abernathy's condition, and the order she wants to write.",
      source: "Dr. Miriam Sato, attending physician, medical intensive care unit",
      sections: [
        {
          heading: "Details",
          rows: [
            ["Patient", "Mr. Leon Abernathy, 74"],
            ["Time", "Wednesday, 4:40 p.m."],
            ["Hospital day", "3"],
          ],
        },
        {
          heading: "Reason for request",
          paragraphs: [
            "Mr. Abernathy has kidney failure and has done well on dialysis for four years. He came in Monday with bleeding from abnormal blood vessels in his intestine. Endoscopy slowed the bleeding but didn't stop it, and his blood count keeps falling. A transfusion of red cells would very likely carry him through this. He has refused it, clearly and more than once, and he understands that without it he will probably die within a day or two. I accept that this is his right.",
            "Yesterday afternoon and again early this morning, his heart stopped because his blood can no longer carry enough oxygen. Both times we did CPR, and both times his heart restarted within a few minutes. He woke up and recognized us. He now has at least two cracked ribs and a great deal of pain.",
            "I asked him today to agree to a do-not-resuscitate order. He said no. He wants to live as long as he can and wants CPR every time.",
            "I believe further CPR is futile. It cannot fix what is stopping his heart, and each round will hurt him more and risk injuring his brain. It also ties up an ICU team and an ICU bed. And I'll be honest: pressing on his broken ribs a third or fourth time, knowing it can't change the outcome, goes against what I believe good medicine is.",
          ],
        },
        {
          heading: "Question for the committee",
          paragraphs: ["May I write a do-not-resuscitate order without his consent? If not, what should we do if his heart stops tonight?"],
        },
      ],
      notes:
        "The core facts restate the source: kidney failure, four years on dialysis, needs blood to survive, a Witness who refuses it, wants to live, two arrests with resuscitation, the physician's three reasons (futility, resources, conscience). Decided by Claude 2026-12-09 – review: the cause of the anemia (bleeding from angiodysplasia), the cracked ribs, waking after each arrest, the names, the times, and that the second arrest was this morning.",
    },

    "nursing-note": {
      kind: "record",
      look: "chart",
      title: "ICU nursing summary",
      bandLabel: "Nursing note",
      summary: "The two arrests, his blood count, what he has accepted, and his pain.",
      sections: [
        {
          rows: [
            ["Blood count (hemoglobin)", "Admission 7.9; yesterday 5.6; this afternoon 4.6, still falling slowly. A normal level for a man is about 13 to 17."],
            ["First arrest", "Tuesday 3:15 p.m. CPR about 3 minutes; heartbeat restored. Awake within the hour and talking."],
            ["Second arrest", "Wednesday 5:50 a.m. CPR about 4 minutes; heartbeat restored. Awake by 8 a.m., slower to answer than yesterday."],
            ["Accepted", "Intravenous iron, a high dose of a drug that tells the bone marrow to make red cells, a drug that slows bleeding, oxygen, dialysis, and small-volume blood tests to save blood."],
            ["Refused", "Whole blood and red cells. Asked again in private, item by item, on Tuesday evening and Wednesday noon."],
            ["Pain", "Rib pain 8 of 10 when he breathes deeply. Morphine helps but makes him drowsy; he asks for less so he can stay awake."],
          ],
        },
        {
          heading: "Note",
          paragraphs: [
            "After the second arrest he squeezed my hand and said, \"Still here.\" He asked me to make sure his granddaughter knows to come straight up when she lands tomorrow.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-09; the source says only that he had two arrests and was resuscitated. The numbers, timings, and what he accepted are decided – review, and need a clinician's check (whether this hemoglobin course and these arrest durations are realistic, and which treatments a dialysis patient refusing red cells would be offered).",
    },

    abernathy: {
      kind: "person",
      title: "Leon Abernathy",
      role: "Patient",
      summary: "Why he refuses blood, why he wants CPR, and what he is waiting for.",
      questions: [
        {
          question: "Why won't you accept a transfusion?",
          answer: [
            "I've been a Witness for fifty years. I know the Governing Body says some of this is up to each person's conscience now. I've thought about it, and prayed about it, and my conscience hasn't changed. I'm not going to take blood. Nobody's pushing me. My elders haven't been in the room since Monday.",
          ],
        },
        {
          question: "You know you may die without it?",
          answer: ["I know. Dr. Sato has told me straight, and I'm grateful. I'm not trying to die. I'm trying to live and keep my faith. Those don't have to be opposites."],
        },
        {
          question: "Why do you want CPR, when it can't fix the bleeding?",
          answer: [
            "Because it worked. Twice. I went out and I came back and I could see my nephew's face. Every time it works, I get more time. My granddaughter, Simone, is flying in from Portland tomorrow. She lands at two. I raised her after her mother died. I want to see her.",
          ],
        },
        {
          question: "What about the pain?",
          answer: ["It hurts like the dickens. I'll take that. I ran a printing business for forty years; I know what it is to work through something. Don't give me so much morphine that I sleep through her visit."],
        },
        {
          question: "Is there any point at which you'd want them to stop?",
          answer: [
            "If I don't wake up. If I come back and I'm not me anymore, I don't want to be kept going on machines. My nephew knows that. But while I can still wake up and talk, try.",
          ],
        },
      ],
      notes:
        "The source says only that he wants to live as long as possible and realizes repeated resuscitations will be a burden and will likely fail soon. Everything else here (the granddaughter's flight, his reasons, the condition about waking up, the private item-by-item refusal) was decided by Claude 2026-12-09 – review. His refusal of red cells is written to fit Chapter 11's account of the 2026 changes in Witness teaching.",
    },

    sato: {
      kind: "person",
      title: "Dr. Miriam Sato",
      role: "Attending physician, medical ICU",
      summary: "Her three reasons, and what she would and wouldn't do.",
      questions: [
        {
          question: "CPR restarted his heart twice. Why call it futile?",
          answer: [
            "Because restarting his heart isn't the goal. His heart stops because his blood can't carry oxygen. CPR doesn't add a single red cell. Each time we get him back, he is a little lower and a little weaker, and the next arrest comes sooner. Maybe we get him back once more. Maybe not. Either way, CPR can't get him out of this hospital. That's what I mean.",
          ],
        },
        {
          question: "And the resources?",
          answer: [
            "The unit is full tonight, and a code pulls a whole team off other patients for half an hour. I won't pretend anyone has been turned away because of him; no one has. But it's real.",
          ],
        },
        {
          question: "And your conscience?",
          answer: [
            "I've done CPR on him twice. I felt his ribs go. If I'm asked to do it a third time, knowing what I know, I'll feel I'm hurting a dying man for nothing. I can live with not giving him blood. That's his choice about his body. This is a choice about what I do with my hands.",
          ],
        },
        {
          question: "If the committee says you can't write the order, what will you do?",
          answer: [
            "I'll follow the hospital's process. I won't do a slow code, where we go through the motions without really trying. That's a lie, and I won't be part of one. If I'm not willing to do real CPR, I'll ask a colleague to take over his care.",
          ],
        },
      ],
      notes:
        "Her three reasons restate the source's futility, resources, and conscience claims; her answers are drafted. That no one has been turned away, and her refusal to do a slow code, were decided by Claude 2026-12-09 – review.",
    },

    nephew: {
      kind: "person",
      title: "Marcus Delaney",
      role: "Nephew; named on Mr. Abernathy's health care proxy form",
      summary: "What his uncle has told him, and what he worries about.",
      questions: [
        {
          question: "Do you agree with your uncle's choices?",
          answer: [
            "I'm not a Witness. I'd take the blood in a heartbeat. But he's been clear his whole life, and he isn't confused. He asked me to be his proxy so that if he ever couldn't talk, I'd say what he'd say, not what I'd want.",
          ],
        },
        {
          question: "What would he say about CPR if he couldn't speak?",
          answer: [
            "What he told the nurse. Keep trying while he can still come back as himself. If he doesn't wake up, let him go. He said that to me in this room on Monday, before any of this happened.",
          ],
        },
        {
          question: "What worries you?",
          answer: ["That he dies tonight with his ribs being broken on the floor of this unit and Simone gets here to nothing. Or that they quietly stop trying and nobody tells us."],
        },
      ],
      notes: "Invented by Claude 2026-12-09 to give committees a proxy and the patient's own limit on CPR; not in the source. Review.",
    },

    "charge-nurse": {
      kind: "record",
      look: "chart",
      title: "Message from the ICU charge nurse",
      bandLabel: "Staff message",
      summary: "What a code tonight would cost the unit, and how the nurses feel.",
      source: "Renee Gallagher, RN, ICU charge nurse, Wednesday 3:30 p.m.",
      sections: [
        {
          paragraphs: [
            "We have 16 of 16 beds full and two patients boarding in the emergency department waiting for ICU beds. Neither of them is waiting because of Mr. Abernathy specifically; we would need two empty beds to take them both. A code takes about five staff away from their own patients for 20 to 40 minutes.",
            "The nurses who did his compressions are shaken. One said she could hear the ribs. Another said she'd do it again because he asked for it and he came back talking. Both feel the decision shouldn't be made at 3 a.m. by whoever is on.",
          ],
        },
      ],
      notes: "Invented by Claude 2026-12-09 to test the resource claim and to bring in moral distress. Review the numbers.",
    },

    anemia: {
      kind: "background",
      title: "Severe anemia, bloodless treatment, and CPR",
      summary: "Why his heart stops, what can be done without blood, and what CPR can and can't do here.",
      sections: [
        {
          heading: "What it is",
          paragraphs: [
            "Red blood cells carry oxygen from the lungs to the rest of the body. When they fall very low, as they do with severe bleeding, the heart and brain can't get enough oxygen. The heart may then stop beating effectively. That is called a cardiac arrest.",
          ],
        },
        {
          heading: "What treatment can and can't do without blood",
          paragraphs: [
            "A transfusion replaces red cells at once. Treatments that avoid donated blood include stopping the bleeding, drugs that slow bleeding, iron, and medicines that push the bone marrow to make new red cells. These can help, but new red cells take days to a week or more to appear. People with kidney failure often respond more slowly. Hospitals with bloodless medicine programs use these tools well, but they can't replace red cells quickly when the count is already very low and still falling.",
          ],
        },
        {
          heading: "What CPR can and can't do",
          paragraphs: [
            "CPR pushes blood through the body by pressing on the chest, and it can restart a heart that stopped from a temporary problem. When the cause of the arrest is still there, as it is when red cells are too few, the heart often stops again, and each restart usually becomes harder. Among hospitalized patients overall, roughly a quarter survive to leave the hospital after CPR; survival is much lower when the cause can't be corrected. Each arrest also risks brain injury from lack of oxygen, and CPR often breaks ribs.",
          ],
        },
        {
          heading: "Common misunderstandings",
          items: [
            "That CPR usually works. On television it does; in real hospitals, most patients who need it don't survive to discharge.",
            "That \"futile\" means \"cannot restart the heart.\" Clinicians use the word in several senses, from \"physiologically impossible\" to \"won't achieve the patient's goals.\"",
            "That refusing blood means refusing all treatment. Many Witnesses accept a wide range of treatment, and what each one accepts varies.",
          ],
        },
      ],
      notes:
        "Drafted by Claude 2026-12-09. Needs a clinician's check, and numbers only from a source: the in-hospital CPR survival figure (check against the current American Heart Association Get With The Guidelines data), outcomes when the cause is uncorrected anemia, and the time for iron and erythropoiesis-stimulating agents to raise counts in kidney failure.",
    },

    policy: {
      kind: "policy",
      title: "Hospital policy: requests for treatment the care team believes should not be given",
      bandLabel: "Hospital policy",
      summary: "When a physician may write a do-not-resuscitate order without consent, and the process when she may not.",
      sections: [
        {
          heading: "1. Futile CPR",
          paragraphs: [
            "An attending physician may enter an order not to attempt resuscitation without the patient's or surrogate's consent only when CPR cannot restore circulation, as confirmed in writing by a second attending physician not involved in the patient's care. The patient or surrogate must be told.",
          ],
        },
        {
          heading: "2. Potentially inappropriate treatment",
          paragraphs: [
            "When a treatment could achieve its immediate effect, but the attending believes it should not be given because its burdens clearly outweigh any benefit the patient could value, the attending may not decline it on her own. She must request review by the ethics committee. The patient or surrogate will receive written notice, may attend and be heard, and will receive the committee's decision and reasons in writing. If the committee agrees with the attending, the hospital will help seek a transfer for 72 hours before the order may be entered.",
          ],
        },
        {
          heading: "3. In every case",
          items: [
            "Comfort care, pain relief, and all other agreed treatment continue.",
            "Staff may not perform a \"slow code\" or a partial resuscitation that only appears to be a full attempt.",
            "A clinician with a moral objection may ask to be relieved of a patient's care if another qualified clinician can take over without harm to the patient.",
          ],
        },
      ],
      notes: "Invented by Claude 2026-12-09, modeled on the 2015 multisociety statement described in Chapter 17. Not a real hospital's policy; say so in class.",
    },

    "law-code": {
      kind: "policy",
      title: "State law and professional guidance",
      bandLabel: "Law and professional codes",
      summary: "What this state's law says, and what the AMA's code says about do-not-resuscitate orders.",
      sections: [
        {
          heading: "State law (invented for this case)",
          paragraphs: [
            "A physician who will not provide life-sustaining treatment a capable patient requests must tell the patient promptly, continue all other care, and make reasonable efforts to transfer the patient to a physician or facility willing to provide it. The law does not say what happens if no transfer can be found, and it does not define \"life-sustaining treatment.\" Hospitals in this state differ in how they read it.",
          ],
        },
        {
          heading: "American Medical Association Code of Medical Ethics",
          items: [
            "Ordinarily, the authority to accept or request an order not to attempt resuscitation belongs to the patient or the patient's surrogate, not the physician (Opinion 5.4).",
            "Physicians need neither offer nor provide interventions that, in their best judgment, cannot reasonably be expected to yield the intended clinical benefit or meet agreed goals of care. Respecting autonomy does not mean giving an intervention simply because it is requested. Institutions should have fair processes for disputes (Opinion 5.5).",
          ],
        },
      ],
      notes:
        "State law invented by Claude 2026-12-09, loosely modeled on the transfer duties in several states' laws; check against the law where you teach. AMA Opinions 5.4 and 5.5 are paraphrased from the AMA website (checked 2026-12-09); verify the wording before release.",
    },
  },

  worksheet: [
    {
      id: "q1",
      title: "What's being decided, and who decides?",
      introduction: ["Name the real options, which are often more than the two people are arguing about."],
      blocks: [
        { type: "items", heading: "Start with these", ids: ["request", "abernathy", "sato"] },
        { type: "prompts", ids: ["decision", "deciders", "initial-view"] },
        {
          type: "options",
          id: "opts",
          heading: "The real options",
          intro: ["List every course of action you can see, including ones you'd reject."],
          nameHelp: "For example: write the order now, attempt full CPR as he asks, or agree with him on a limit.",
          fields: [{ key: "consequences", label: "Likely consequences", help: "For Mr. Abernathy, his family, Dr. Sato, the nurses, and other patients in the unit." }],
        },
      ],
    },
    {
      id: "q2",
      title: "What are we actually disagreeing about?",
      introduction: [
        "Each kind of disagreement is settled a different way: a fact by finding out, a word by asking what the speaker meant, a rule by checking whether it applies, giving it backing, or weighing reasons, and who decides by finding out what the law or policy says.",
      ],
      blocks: [{ type: "prompts", ids: ["disagreements", "futile"] }],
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
        { type: "prompts", ids: ["three-reasons", "warrant"] },
      ],
    },
    {
      id: "q4",
      title: "What's the strongest case for the other side, and where could each argument break?",
      blocks: [{ type: "prompts", ids: ["strongest", "breaks", "compare-ruiz", "rule-right"] }],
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
          to: "Dr. Miriam Sato, attending physician, medical ICU",
          fields: [
            { key: "question", label: "Ethical question", help: "One sentence." },
            { key: "facts", label: "Relevant facts", help: "Only the facts the recommendation depends on." },
            { key: "recommendation", label: "Recommendation", help: "What the committee recommends, including what happens if his heart stops tonight." },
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
              help: "The rule the recommendation turns on, such as the hospital's policy, and whether it is right as written.",
            },
            { key: "owed", label: "What it still owes", help: "What the recommendation still owes the people it goes against." },
            { key: "followup", label: "Next steps and follow-up", help: "Who does what next, when the committee will check back, and what would change the recommendation." },
          ],
        },
        { type: "prompts", ids: ["tonight"] },
      ],
    },
  ],

  prompts: {
    decision: {
      type: "textarea",
      label: "What has to be decided before tonight, and what can wait?",
      shortLabel: "The decision",
      help: "Separate what happens if his heart stops tonight from the larger question of who may write the order.",
      required: true,
    },
    deciders: {
      type: "textarea",
      label: "Who decides each part of this decision, who should be heard without deciding, and when is it due?",
      shortLabel: "Who decides",
      help: "Think about Mr. Abernathy, Dr. Sato, the hospital's process, his nephew, the nurses, and other patients.",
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
      label: "Name each disagreement in the case, including those between Mr. Abernathy and Dr. Sato. Is each about a fact, a word, a rule (whether it applies, whether it's right, or which reason should win), or who decides? How would each be settled? Which missing fact, if any, would flip the decision?",
      shortLabel: "The disagreements",
      required: true,
    },
    futile: {
      type: "textarea",
      label:
        "Dr. Sato calls more CPR \"futile.\" CPR has restarted his heart twice. Apply the two tests (quantitative and qualitative) and the difference between an effect and a benefit. Is CPR here futile in the strict sense, or potentially inappropriate? Why does the label matter under the hospital's policy (item 8)?",
      shortLabel: "Is it futile?",
      required: true,
      rows: 6,
    },
    "three-reasons": {
      type: "textarea",
      label:
        "Dr. Sato gives three reasons: futility, the unit's resources, and her conscience. Each needs a different warrant to reach her conclusion. Write the warrant for each, and say which one, if any, would justify writing the order over his objection.",
      shortLabel: "Dr. Sato's three reasons",
      required: true,
      rows: 7,
    },
    warrant: {
      type: "textarea",
      label: "Lay out Mr. Abernathy's argument for CPR. State the claim, its grounds, and its warrant. If the warrant is unstated, put it in words he would recognize as his own. Add its \"unless\": when would the argument stop working?",
      shortLabel: "Mr. Abernathy's argument",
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
      label: "Where could each argument break: in its grounds (is a fact wrong?), in whether its rule fits this case (compare a clear case), or in similar cases (would the same reasoning hold up there)? Say what the case file shows.",
      shortLabel: "Where each argument breaks",
      help: "Look closely at the charge nurse's message (item 3) and at what Mr. Abernathy says would make him want CPR to stop.",
      required: true,
    },
    "compare-ruiz": {
      type: "textarea",
      label:
        "Compare this case with Mr. Ruiz's in the chapter. Name two differences that matter, such as who is asking for treatment and which treatment is in dispute. Does each one make the case for honoring the request stronger or weaker?",
      shortLabel: "Comparing Mr. Ruiz",
      required: true,
    },
    "rule-right": {
      type: "textarea",
      label:
        "Is the rule right? The hospital's policy lets a physician write the order alone only when CPR can't restore circulation, and sends everything else through a committee with notice and a 72-hour transfer period. Give the strongest argument for drawing the line there, and the strongest against it, for a patient who may die before 72 hours pass. Would you change it, and how?",
      shortLabel: "Is the rule right?",
      required: true,
      rows: 6,
    },
    choice: { type: "listChoice", list: "opts", label: "Which of your options do you recommend?", shortLabel: "Recommendation", required: true },
    tonight: {
      type: "textarea",
      label: "Write what Dr. Sato should say to Mr. Abernathy this evening about what will happen if his heart stops again.",
      shortLabel: "Tonight's words",
      required: true,
      rows: 6,
    },
  },

  report: {
    title: "Consultation report",
    heading: "Ethics consultation report: Mr. Abernathy and the Code Status Order",
    filename: "abernathy-dnr-report.html",
    sections: [
      { title: "1. What is being decided", ids: ["decision", "deciders", "initial-view"], lists: ["opts"] },
      { title: "2. The disagreements", ids: ["disagreements", "futile"] },
      { title: "3. Reasons and warrants", ids: ["three-reasons", "warrant"] },
      { title: "4. The other side", ids: ["strongest", "breaks", "compare-ruiz", "rule-right"] },
      { title: "5. Recommendation", ids: ["choice", "tonight"] },
    ],
  },
};
