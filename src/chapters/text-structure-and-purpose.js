// Chapter: Text structure and purpose (Reading and Writing, Unit 3: Craft and Structure, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people and towns named in them are invented.
module.exports = {
  h1: "Text structure and purpose",
  unit: "Reading and Writing · Unit 3: Craft and Structure · Chapter 2",
  minutes: 10,
  lesson: "text-structure-and-purpose",
  next: ["cross-text-connections", "Cross-text connections"],
  intro: "Purpose and structure questions ask what a text is doing, not what it says. Think like the writer: why is this sentence here, and what job does the whole text do?",
  inShort: [
    "Main purpose: sum up the whole text's job in a few words (challenge a belief, explain a process, describe a finding).",
    "Function of a sentence: say how it connects to the sentences around it.",
    "Check the verb in each choice. A text that describes can't be one that argues, and illustrate is not the same as challenge."
  ],
  keys: [
    { big: "why?", t: "The writer's job", d: "Not what it says, but what it does." },
    { big: "← →", t: "Neighbors", d: "A sentence's role depends on what's around it." },
    { big: "verbs", t: "Read the verbs", d: "Argue, describe, explain, challenge." }
  ],
  sections: [
    {
      id: "purpose", title: "Main purpose",
      short: "Ask: if the writer had one sentence to say why they wrote this, what would it be?",
      body: `<p>A text that says \"many people think X, but a new study shows Y\" has the purpose <i>to present a finding that challenges a common belief</i>. A text that walks through steps has the purpose <i>to explain a process</i>.</p>`,
      trap: { title: "Trap: true but too narrow", html: `<p>A choice can describe one detail accurately and still be wrong, because the question asks about the <b>whole</b> text.</p>` }
    },
    {
      id: "function", title: "Function of one sentence",
      short: "Look at what comes before and after. Is the sentence a claim, an example, a contrast, a setup or a conclusion?",
      body: `<p>Common jobs: introduces a view the text will challenge; gives an example of a claim; sets up a problem the rest of the text solves; concludes with an implication.</p>`,
      lab: { type: "steps", title: "Function walkthrough",
        intro: "Text: The festival began as a small gathering of local musicians. <u>By its tenth year, it drew visitors from six countries.</u> That growth soon strained the town's roads and hotels.",
        sets: [
          { name: "Find the job", steps: [
            ["Before: the festival started small.", "After: growth caused strain."],
            ["The underlined sentence shows how big it got.", "It links the small start to the problems."],
            ["Function: shows the festival's growth, which leads to the problem in the next sentence.", "Not \"explains why it began\"."]] }
        ] }
    },
    {
      id: "structure", title: "Overall structure",
      short: "Describe the text in two or three moves: first …, then ….",
      body: `<p>Common patterns: a view, then evidence against it; a problem, then a solution; a claim, then an example; an event, then its effects. Match the order as well as the moves.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Many people assume that octopuses live alone and avoid one another. But at a few sites in a bay off eastern Australia, divers have found more than a dozen octopuses sharing dens, signaling to one another with color changes, and sometimes competing for space. These sites suggest that octopus social life may be more complex than scientists once believed.</p>", stem: "Which choice best states the main purpose of the text?", choices: ["To present observations that challenge a common assumption about octopuses", "To explain how octopuses use color changes to hide from predators", "To describe the dangers that divers face while exploring a bay off the coast of eastern Australia", "To argue that octopus dens should be protected from human visitors"], answer: 0,
      why: ["It starts with an assumption and then gives evidence against it.", "Color changes are one detail, and the text says they're used for signaling.", "The text doesn't discuss dangers to divers.", "The text makes no argument about protection."] },
    { lvl: "Medium", passage: "<p>The harbor town of Port Alden built a concrete seawall in 1975 to protect its fishing docks. <u>For decades, the wall worked as intended, keeping storm waves away from the boats.</u> But as sea levels rose, waves began spilling over the top during even moderate storms, and in 2020 the town voted to replace it.</p>", stem: "Which choice best describes the function of the underlined sentence in the text as a whole?", choices: ["It establishes the wall's early success before the text describes a problem that emerged later.", "It explains why the town decided to build a concrete seawall to protect its fishing docks in the first place.", "It presents evidence that the replacement wall will be more effective than the old one.", "It describes the damage that storms caused to the town's docks before 1975."], answer: 0,
      why: ["It shows the wall worked, which the next sentence contrasts with.", "The reason for building it comes in the first sentence.", "The text says nothing about how well the new wall will work.", "The sentence describes protection, not damage."] },
    { lvl: "Medium", passage: "<p>Some historians have argued that early printed material spread new ideas mainly among the wealthy, who could afford books. Historian Ana Ferreira disagrees. She points to cheap pamphlets that sold for less than a loaf of bread, and to records showing that workers often read them aloud in taverns to listeners who could not read.</p>", stem: "Which choice best describes the overall structure of the text?", choices: ["It presents a view held by some historians, then describes a scholar's evidence against that view.", "It describes an early invention, then explains in detail how later inventors improved it over the following centuries.", "It compares two historians who agree about how printed material spread.", "It presents a problem faced by workers, then proposes a solution to it."], answer: 0,
      why: ["A view, then Ferreira's evidence against it.", "The text says nothing about improving an invention.", "Ferreira disagrees with the other historians.", "The text isn't about solving a problem."] },
    { lvl: "Hard", passage: "<p>Botanist Lucía Reyes expected wildflowers to take several years to return to a hillside burned by wildfire. Within a single spring, however, the slope was covered in fire poppies, a plant whose seeds can lie dormant in the soil for decades and sprout only after a fire. Reyes now uses patches of fire poppies to estimate how recently an area has burned.</p>", stem: "Which choice best states the main purpose of the text?", choices: ["To describe an unexpected observation and explain how a researcher now makes use of it", "To argue that wildfires do more good than harm to hillside ecosystems and should not always be put out", "To explain why the seeds of most wildflowers can't survive a wildfire", "To compare how quickly several kinds of plants regrow after a fire"], answer: 0,
      why: ["A surprise (fast regrowth), then how Reyes uses it.", "The text doesn't weigh good against harm.", "It describes one plant whose seeds do survive.", "Only one kind of plant is discussed."] }
  ],
  takeaway: "For purpose, sum up the whole text's job. For a single sentence, look at its neighbors. For structure, list the moves in order. In every case, check the verb in each choice."
};
