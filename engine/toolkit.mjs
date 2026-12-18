// The ETHOS toolkit: the tools from the reasoning chapters of Bedside Judgment, grouped
// by the five questions. It is written once here and built into every case page, so
// every case uses the same definitions. Approved wording lives in the instructor's
// "ETHOS Toolkit – Tools for the Five Questions" doc; change that doc first, then this file.
//
// Each tool has a level. A case shows the tools up to its own level (case key
// `toolkit`): 1 for the first scaffolding case, 2 for the second, 3 (the default) for
// everything else. Body parts: { p } a paragraph, { ul } or { ol } a list,
// { table: { head, rows } } a table.

export default {
  heading: "Toolkit",
  lead: "Tools for answering each of the five questions. Open one when a question asks you to use it, then go back to your answer.",
  groups: [
    {
      id: "q1",
      number: 1,
      title: "What’s being decided, and who decides?",
      tools: [
        {
          title: "The four topics",
          level: 1,
          body: [
            { p: "Four places to look for the facts of a medical case. Under each, note what is still unknown." },
            {
              ul: [
                "Medical facts: what can medicine actually do here, and how sure are we?",
                "Patient’s wishes: what does this patient want, and does he understand what he is choosing?",
                "Quality of life: what would each outcome mean to him, judged by his values rather than ours?",
                "Surrounding context: who and what else shapes this decision, and what can’t be changed today?",
              ],
            },
          ],
        },
        {
          title: "Who decides",
          level: 1,
          body: [
            { p: "Most cases involve several people, each with authority over a different part of the choice. Ask who decides each part, who should be heard even though they don’t decide, and when the decision is due." },
            { p: "When a patient can’t speak, a surrogate may speak for him, and who that is depends on the law." },
          ],
        },
        {
          title: "A fair question",
          level: 2,
          body: [
            { p: "Name the decision and the person making it, without hiding a verdict in the words. “Was the nurse justified in telling the daughter first?” is fair. “Should nurses be allowed to betray their patients’ trust?” has already decided." },
          ],
        },
        {
          title: "Loaded words",
          level: 2,
          body: [
            { p: "Words that carry a judgment inside them, such as “giving up,” “pulling the plug,” or “forcing treatment on him.” Restate the situation in neutral words and see whether the argument still works." },
          ],
        },
        {
          title: "The real options",
          level: 2,
          body: [
            { p: "There are usually more than two. Look for a short delay that buys time to learn something, a compromise that meets part of each side’s concern, or a change that makes the conflict disappear." },
          ],
        },
      ],
    },
    {
      id: "q2",
      number: 2,
      title: "What are we actually disagreeing about?",
      tools: [
        {
          title: "Four kinds of question",
          level: 1,
          body: [
            { p: "Hard cases tangle these together. Pull them apart, because each is answered a different way." },
            {
              table: {
                head: ["Kind", "What it asks", "How you answer it"],
                rows: [
                  ["Factual", "What is true?", "Evidence, records, and expert knowledge"],
                  ["Legal", "What does the law require or allow?", "Laws, regulations, and court decisions"],
                  ["Preference", "What does someone like?", "No reasons needed"],
                  ["Moral", "What ought to be done?", "Reasons that others can examine"],
                ],
              },
            },
          ],
        },
        {
          title: "Find where people part",
          level: 3,
          body: [{ p: "Finish the sentence: “We both agree that ___, but we disagree about ___.”" }],
        },
        {
          title: "Established facts, assumptions, and uncertainties",
          level: 2,
          body: [
            { p: "An established fact is something the evidence clearly shows. An assumption is something people treat as true without having checked it. An uncertainty is something nobody yet knows." },
            { p: "Assumptions are the dangerous ones, because they feel like facts. Ask whether each one can be checked before anyone has to act, and ask what each person is in a position to know." },
          ],
        },
        {
          title: "The two-answers test",
          level: 2,
          body: [
            { p: "Imagine two different answers to a missing fact. If the decision would flip, that is the fact to go and find." },
            { p: "If it wouldn’t, ask whether the answer would still change how soon you must act, how confident you can be, what precautions you take, or what you owe someone. If it changes none of these, it can wait." },
          ],
        },
        {
          title: "Kinds of disagreement",
          level: 2,
          body: [
            {
              table: {
                head: ["Kind", "What it is about", "How it is settled"],
                rows: [
                  ["Fact", "What is true", "Finding out: asking, testing, checking records"],
                  ["Word", "What someone means", "Asking the speaker what he meant"],
                  ["Rules: whether the rule applies here", "Both accept a rule, but disagree about whether this case meets its conditions", "Checking the rule’s conditions; more facts may settle it"],
                  ["Rules: whether the rule is right", "Whether the rule itself should be accepted", "Giving the rule its backing"],
                  ["Rules: which reason should win", "Both agree the rule applies, but disagree about which reason has priority", "Weighing the reasons"],
                  ["Who decides", "Whose choice it is", "Finding out what the law or policy says, then asking whether it is right"],
                ],
              },
            },
            { p: "Only the last two forms of rules disagreement are true clashes of values. Before you argue about priority, make sure you aren’t really arguing about a fact or a word." },
          ],
        },
        {
          title: "A first diagnosis",
          level: 2,
          body: [{ p: "Name the kind of disagreement as a working guess. Laying out the arguments may confirm it or change it." }],
        },
      ],
    },
    {
      id: "q3",
      number: 3,
      title: "What reasons are being given, and what rule connects them to the conclusion?",
      tools: [
        {
          title: "Where reasons hide",
          level: 1,
          body: [
            { p: "A moral reason joins a fact in the case to a principle. To find reasons, ask:" },
            {
              ul: [
                "Could anyone be harmed or helped?",
                "Are people’s own choices being respected?",
                "Is anyone being treated unfairly?",
                "Does someone have a duty because of a job, a promise, or a relationship?",
                "Could trust be strengthened or damaged?",
              ],
            },
            { p: "These are prompts, not a checklist. Running through them often turns up a reason nobody had mentioned." },
          ],
        },
        {
          title: "Four principles as rules",
          level: 1,
          body: [
            { p: "In medicine, these are the most common rules linking facts to conclusions. Each one tells you which facts count as reasons." },
            {
              table: {
                head: ["Principle", "The rule", "Makes these facts count"],
                rows: [
                  ["Respect for autonomy", "Adults able to decide may make choices about their own bodies and lives, based on their own values", "The patient’s informed wishes"],
                  ["Nonmaleficence", "Don’t cause harm, or risk it, without a good reason", "Risks and harms"],
                  ["Beneficence", "Act for the person’s good: prevent and remove harms, and weigh benefits against burdens", "Benefits"],
                  ["Justice", "Treat similar cases alike, and share benefits, burdens, and scarce resources fairly", "How others are treated"],
                ],
              },
            },
            { p: "Naming a principle isn’t enough. Name the fact that gives the reason its weight here, because circumstances, not principles, set how much a reason counts." },
          ],
        },
        {
          title: "Claim, grounds, and warrant",
          level: 2,
          body: [
            { p: "The claim is what someone wants you to accept or do. The grounds are the facts offered in support. The warrant is the rule that connects them, often left unsaid." },
            { p: "“Take an umbrella” (claim), “the forecast says 80 percent chance of rain” (grounds), “when rain is likely and you don’t want to get wet, bring an umbrella” (warrant). Doubting the grounds is a question for evidence. Doubting the warrant needs an argument about when the rule applies." },
          ],
        },
        {
          title: "Finding an unstated warrant",
          level: 2,
          body: [
            { p: "Ask what rule someone would have to accept for those grounds to support that claim. Then state it in words the speaker would recognize as her own." },
            { p: "The same grounds can support very different claims, and some need a much harder rule to defend than others." },
          ],
        },
        {
          title: "Whose words?",
          level: 2,
          body: [
            { p: "Keep three things apart: quoting what someone said, guessing what she means (and letting her correct you), and building the strongest argument you can for her side. The third may be a good argument, but it is yours, not hers." },
          ],
        },
        {
          title: "Backing",
          level: 2,
          body: [
            { p: "The deeper reasons for accepting a warrant. Ask: someone accepts every fact but doubts the rule; what would persuade her?" },
            { p: "Try answering without the principle’s name, since “because he has autonomy” only names what she is asking you to defend." },
          ],
        },
        {
          title: "The “unless”",
          level: 2,
          body: [
            { p: "The conditions under which an argument would stop working. Finish the sentence “___ should happen unless ___.”" },
            { p: "When two opposing arguments’ “unless” clauses point at the same fact, you have found the center of the disagreement." },
          ],
        },
      ],
    },
    {
      id: "q4",
      number: 4,
      title: "What’s the strongest case for the other side, and where could each argument break?",
      tools: [
        {
          title: "The strongest version",
          level: 2,
          body: [
            { p: "State each side as its best defender would. The test: would the people who hold the view say, “Yes, that’s exactly why I believe it”? If you only answer a weak version, you haven’t tested your own view." },
          ],
        },
        {
          title: "Repair before you answer",
          level: 2,
          body: [{ p: "Most weak arguments reach for a real concern and state it badly. Find the stronger version of the concern and respond to that." }],
        },
        {
          title: "Three places an argument can break",
          level: 3,
          body: [
            {
              ol: [
                "The grounds. Is a fact wrong? An argument can look powerful because it rests on a shaky assumption. Challenging the fact doesn’t reject the value behind it.",
                "The warrant. Does the rule really apply here? A sound rule can still fail to fit the case. Check it by comparing with clear cases.",
                "Consistency. Would the same reasoning hold up in similar cases? A reason that commits you to conclusions you can’t accept elsewhere has to be narrowed, explained, or dropped.",
              ],
            },
          ],
        },
        {
          title: "The clear-case check",
          level: 1,
          body: [
            { p: "A clear case is one whose answer almost everyone accepts." },
            {
              ol: [
                "Name the clear case you are comparing with, and its answer.",
                "Say what made it clear: which feature settled the answer.",
                "Check whether that feature is present in the hard case.",
              ],
            },
            { p: "Surface resemblance is the most common trap. If two cases differ in the feature that settled the clear one, the comparison fails, however much else they share." },
          ],
        },
        {
          title: "Lining up cases",
          level: 3,
          body: [{ p: "Start from a clear case and move step by step toward the hard one. Watch which circumstance changes the answer while the rule stays the same." }],
        },
        {
          title: "Change one fact at a time",
          level: 1,
          body: [
            { p: "If your judgment wouldn’t change, check whether your confidence or precautions would. If nothing changes, the fact isn’t doing much work." },
            { p: "Don’t change two facts at once, or you may remove the very thing that makes the case hard." },
          ],
        },
        {
          title: "Redescribe the case",
          level: 3,
          body: [{ p: "Ask whether another accurate description would call up different clear cases. “Taking a car without permission” and “acting in an emergency” can describe the same event." }],
        },
        {
          title: "Weak-argument patterns",
          level: 2,
          body: [
            { p: "Each is a problem with the grounds, the warrant, or the question." },
            {
              table: {
                head: ["Pattern", "What goes wrong", "What to ask"],
                rows: [
                  ["False choice", "Two options presented as the only ones", "What else could be done?"],
                  ["Attacking the person", "Answers who made the argument, not what it says", "Are the grounds accurate and the warrant sound, whoever offers them?"],
                  ["Slippery slope", "Claims one step leads to something terrible through a chain of steps", "What evidence supports each link, and what would stop it?"],
                  ["Appeal to what is usual", "Treats a common practice as automatically right", "What problem was the practice meant to solve, and does it still solve it?"],
                  ["Hasty generalization", "Builds a rule from too few cases", "Can one case settle this, or only raise the question?"],
                  ["Loaded words", "Slips a conclusion into the description", "Does the argument still work in neutral words?"],
                ],
              },
            },
          ],
        },
        {
          title: "Cautions about clear cases",
          level: 3,
          body: [
            { p: "Judgments nearly everyone shares can still be wrong; agreement isn’t proof. And almost any hard case resembles several clear ones. Ask what someone who disagrees with you would choose as the clear case." },
          ],
        },
      ],
    },
    {
      id: "q5",
      number: 5,
      title: "What should be done, what is still owed, and what would change my mind?",
      tools: [
        {
          title: "Questions for weighing",
          level: 3,
          body: [
            { p: "These are questions for judgment, not a scoring system. Asking each one keeps you from skipping one." },
            {
              table: {
                head: ["Consideration", "Question to ask"],
                rows: [
                  ["Seriousness", "How large is the harm or benefit at stake, and how long would it last?"],
                  ["Likelihood", "How likely is it to happen?"],
                  ["Reversibility", "Could the decision, or the harm it causes, be undone if it turns out to be wrong?"],
                  ["Alternatives", "Can the competing reasons both be honored, or the same goal be reached with less harm?"],
                  ["Distribution", "Who gets the benefit, and who pays for it?"],
                  ["Authority", "Who has authority over the choice?"],
                  ["Vulnerability", "Who is least able to protect their own interests?"],
                  ["Burden of proof", "If a fact is missing, which side has to show it, and how much evidence is enough?"],
                ],
              },
            },
          ],
        },
        {
          title: "Saying why one reason wins",
          level: 3,
          body: [
            { p: "Try: “Although ___ gives us a serious reason to ___, it is outweighed here by ___ because ___. It would win instead if ___.” Most of the work is in the “because.”" },
            { p: "A useful sentence: “That concern is legitimate, but it doesn’t justify this action in these circumstances.”" },
          ],
        },
        {
          title: "Presumption and burden of proof",
          level: 3,
          body: [
            { p: "When a fact that would settle the case can’t be found in time, decide which way to lean. A presumption is what you go with unless there is enough reason to change course. The burden of proof is the job of showing there is; the side that carries it loses if the evidence runs out." },
            { p: "How much evidence is enough depends on how serious each possible mistake would be, who would bear it, and whether it could be put right. Say where you put the burden, why, and how much evidence it takes." },
          ],
        },
        {
          title: "Seven ways to answer the other side",
          level: 2,
          body: [
            {
              table: {
                head: ["Move", "What it does", "Fits a disagreement about"],
                rows: [
                  ["Refute", "Shows that one of its facts is false", "Fact"],
                  ["Undercut", "Shows that its facts, even if true, don’t support its conclusion", "Whether a rule applies"],
                  ["Distinguish", "Shows that this case differs, in a way that matters, from the case it relies on", "Whether a rule applies"],
                  ["Qualify", "Accepts its concern, but shows where that concern’s limits lie", "Whether a rule applies"],
                  ["Outweigh", "Grants that it offers a real reason, and explains why a different reason deserves priority here", "Which reason should win"],
                  ["Accommodate", "Finds an option that meets both concerns", "Almost any kind"],
                  ["Concede", "Admits that the objection succeeds, and changes your view", "Any kind"],
                ],
              },
            },
            { p: "None of the seven settles who decides; that is settled by the law or policy, then by arguing about whether it is right. Know which move you are making. If you say you refuted an argument when you only outweighed it, you have claimed more than you showed." },
          ],
        },
        {
          title: "A complete recommendation",
          level: 3,
          body: [
            {
              ol: [
                "Says what should be done, by whom, and when.",
                "Gives your strongest reasons, tied to the facts.",
                "Explains why the strongest argument on the other side doesn’t lead to a better conclusion, and which move you make against it, or changes your position if it does.",
                "Says what the decision still owes the side it goes against. A reason that loses doesn’t simply vanish; it still asks something.",
                "Says what would change your mind: the smallest change to the facts that would lead you to a different judgment. If you can’t think of one, your judgment may not be responding to the facts.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
