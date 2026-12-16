// Chapter: Text structure and purpose (Reading and Writing, Unit 3: Craft and Structure, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people and towns named in them are invented.
const VERBS = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Verb in a choice</th><th scope="col">What the text must actually do</th></tr></thead>
<tbody>
<tr><th scope="row">argue, advocate, criticize</th><td style="text-align:left">Take a side and try to persuade</td></tr>
<tr><th scope="row">describe, present, recount</th><td style="text-align:left">Lay out what something is or what happened</td></tr>
<tr><th scope="row">explain</th><td style="text-align:left">Show how or why something works or happened</td></tr>
<tr><th scope="row">challenge, dispute, question</th><td style="text-align:left">Push back on an idea someone holds</td></tr>
<tr><th scope="row">qualify</th><td style="text-align:left">Agree in part, but add a limit</td></tr>
<tr><th scope="row">illustrate, exemplify</th><td style="text-align:left">Give an example of a broader point</td></tr>
<tr><th scope="row">compare, contrast</th><td style="text-align:left">Set two things side by side</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Text structure and purpose",
  unit: "Reading and Writing · Unit 3: Craft and Structure · Chapter 2",
  minutes: 16,
  lesson: "text-structure-and-purpose",
  next: ["cross-text-connections", "Cross-text connections"],
  intro: "This is the full chapter on questions that ask what a text is doing rather than what it says: its main purpose, the job of one sentence, and its overall structure. You'll learn to read like the writer, a short list of patterns that covers most texts, and how to use the verbs in the choices to rule answers out fast.",
  inShort: [
    "Main purpose: sum up the whole text's job in a few words, such as challenge a belief, explain a process or describe a finding.",
    "Function of a sentence: say how it connects to the sentences before and after it.",
    "Overall structure: list the text's moves in order, like \"a view, then evidence against it\".",
    "Read the verb in each choice first. A text that describes can't be one that argues, and illustrate is not the same as challenge."
  ],
  keys: [
    { big: "Why?", t: "The writer's job", d: "Not what it says, but what it does." },
    { big: "← →", t: "Neighbors", d: "A sentence's role depends on what's around it." },
    { big: "Verbs", t: "Read the verbs", d: "Argue, describe, explain, challenge, qualify." }
  ],
  sections: [
    {
      id: "why", title: "Reading like the writer",
      short: "Every sentence is in the text for a reason. These questions ask you to name that reason.",
      body: `<p>Most reading questions ask <i>what</i> a text says. Purpose and structure questions ask <i>why</i> it says it, and in what order. To answer them, imagine you're the writer planning the paragraph: what were you trying to get the reader to understand, and what does each sentence add?</p>
<p>A short science text might open with what people used to believe, then describe a new study, then state what the study suggests. Each sentence has a job: setting up a belief, presenting evidence, and drawing a conclusion. Once you can label the jobs, purpose and structure questions become a matching exercise.</p>
<p>The biggest mistake on these questions is answering from the content. A choice can describe something that's in the text and still be wrong, because it names a detail instead of the job the whole text does.</p>`
    },
    {
      id: "patterns", title: "Common patterns",
      short: "Most SAT texts follow one of a few shapes. Recognize the shape and the purpose follows.",
      body: `<ul>
<li><b>Belief, then challenge.</b> \"Many people assume X. But a study shows Y.\" Purpose: to present evidence that challenges a common belief.</li>
<li><b>Problem, then solution.</b> \"Farmers lose crops to frost. A new cover keeps plants above freezing.\" Purpose: to describe a solution to a problem.</li>
<li><b>Claim, then example.</b> \"Some birds use tools. One crow bends wire into a hook.\" Purpose: to illustrate a claim with an example.</li>
<li><b>Question, then research.</b> \"Why do cats purr? One team measured…\" Purpose: to describe research into a question.</li>
<li><b>Expectation, then surprise.</b> \"The team expected X. Instead they found Y.\" Purpose: to report an unexpected result.</li>
<li><b>Event, then effects.</b> \"The dam was built in 1960. Since then, the river has…\" Purpose: to explain the consequences of an event.</li></ul>
<p>Literary texts have their own patterns: a character's feelings changing, a contrast between how things seem and how they are, or a scene that reveals something about a relationship. The same question applies: what does this passage show the reader?</p>`,
      more: `<p><b>Labeling a whole text.</b> Try it on this one: <i>(1) City planners once assumed that people choose a bus route mainly by speed. (2) A survey of 5,000 riders in one city found otherwise. (3) Riders cared more about how often buses came than about how fast they traveled. (4) The city has since added buses to its busiest routes instead of building express lanes.</i></p>
<ul><li>Sentence 1: an old assumption.</li><li>Sentence 2: introduces evidence that disagrees.</li><li>Sentence 3: the finding.</li><li>Sentence 4: a practical effect of the finding.</li></ul>
<p>Main purpose: to describe research that overturned an assumption and changed a city's plans. Structure: assumption → research → finding → result. With the labels written down, any purpose, function or structure question on this text is quick.</p>`
    },
    {
      id: "purpose", title: "Main purpose questions",
      short: "Ask: if the writer had one sentence to say why they wrote this, what would it be?",
      body: `<p>Say the purpose in your own words before you look. Then read the <b>verb</b> at the start of each choice and check it against the text:</p>${VERBS}
<p>Cross out choices with the wrong verb first. A neutral, informative text can't have the purpose \"to argue\". A text that agrees with an idea can't \"challenge\" it. Then check that the rest of the choice covers the whole text, not just one detail.</p>`,
      trap: { title: "Trap: true but too narrow", html: `<p>A choice can describe one detail accurately and still be wrong, because the question asks about the <b>whole</b> text. If a choice matches only one sentence, it's a detail, not a purpose.</p>` }
    },
    {
      id: "function", title: "Function of one sentence",
      short: "Look at what comes before and after. Is the sentence a claim, an example, a contrast, a setup or a conclusion?",
      body: `<p>When a question underlines one sentence and asks for its function, read the sentence before and the sentence after. The underlined sentence's job is defined by its neighbors.</p>
<p>Common jobs: <b>introduces</b> a view the text will challenge; <b>gives an example</b> of a claim; <b>sets up a problem</b> that the rest of the text solves; <b>provides background</b> for what follows; <b>presents a finding</b>; <b>concludes</b> with an implication; <b>shifts</b> from one idea to its opposite.</p>`,
      lab: { type: "steps", title: "Function walkthrough",
        intro: "Text: The festival began as a small gathering of local musicians. <u>By its tenth year, it drew visitors from six countries.</u> That growth soon strained the town's roads and hotels.",
        sets: [
          { name: "Find the job", steps: [
            ["Before: the festival started small.", "After: growth caused strain."],
            ["The underlined sentence shows how big it got.", "It links the small start to the problems."],
            ["Function: shows the festival's growth, which leads to the problem in the next sentence.", "Not \"explains why it began\"."]] }
        ] },
      worked: { title: "Worked example: the turning sentence",
        stem: "Text: For years, scientists thought the lake's fish fed mostly on insects. <u>Stomach samples from 300 fish told a different story.</u> Most contained tiny shrimp, not insects. Which choice best describes the function of the underlined sentence?",
        steps: [
          ["Before.", "An old belief: fish eat insects."],
          ["After.", "The evidence: most ate shrimp."],
          ["The underlined sentence.", "It signals that new evidence disagrees with the old belief."],
          ["Answer.", "It introduces evidence that challenges the belief described in the first sentence."]] }
    },
    {
      id: "structure", title: "Overall structure",
      short: "Describe the text in two or three moves, in order: first …, then ….",
      body: `<p>Structure questions want the sequence of moves. Write it as a short chain: <i>view → evidence against it</i>; <i>problem → solution → limitation</i>; <i>event → two effects</i>. Then match.</p>
<p>Wrong choices often have the right moves in the wrong order, or one move that isn't in the text at all. Check each piece of the choice against the text, in order. If any piece is missing or extra, cross it out.</p>`,
      worked: { title: "Worked example: right moves, wrong order",
        stem: "A text first describes a museum's plan to move a famous mural, then quotes an artist who objects, then reports that the plan was dropped. Which structure is right?",
        steps: [
          ["List the moves.", "Plan → objection → plan dropped."],
          ["Choice: \"An objection, then a plan that answers it.\"", "The plan came first. Wrong order."],
          ["Choice: \"A plan, an objection to it, and the plan's outcome.\"", "All three moves, in order. ✓"],
          ["Choice: \"A plan, then reasons the plan succeeded.\"", "The plan was dropped, so this misstates the outcome."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Choices that are half right, verbs that are slightly too strong, and literary passages where the purpose is a feeling.",
      body: `<p><b>Half right.</b> \"It presents a problem and proposes a solution\" fails if the text only presents the problem. Every part of a choice must be true.</p>
<p><b>Too strong.</b> \"To argue that…\" or \"to criticize…\" for a text that only reports. Watch for strong verbs when the writer stays neutral.</p>
<p><b>Literary purpose.</b> In a story excerpt, the purpose is usually to show a character's feelings or a relationship. \"To describe the kitchen\" is rarely right; \"to show the character's nervousness through the details she notices\" might be.</p>
<p><b>Timing.</b> About 60 seconds. Spend most of it on the text, then go through the choices quickly by their verbs.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Many people assume that octopuses live alone and avoid one another. But at a few sites in a bay off eastern Australia, divers have found more than a dozen octopuses sharing dens, signaling to one another with color changes, and sometimes competing for space. These sites suggest that octopus social life may be more complex than scientists once believed.</p>", stem: "Which choice best states the main purpose of the text?", choices: ["To present observations that challenge a common assumption about octopuses", "To explain how octopuses use color changes to hide from predators", "To describe the dangers that divers face while exploring a bay off the coast of eastern Australia", "To argue that octopus dens should be protected from human visitors"], answer: 0,
      why: ["It starts with an assumption and then gives evidence against it.", "Color changes are one detail, and the text says they're used for signaling.", "The text doesn't discuss dangers to divers.", "The text makes no argument about protection."] },
    { lvl: "Medium", passage: "<p>The harbor town of Port Alden built a concrete seawall in 1975 to protect its fishing docks. <u>For decades, the wall worked as intended, keeping storm waves away from the boats.</u> But as sea levels rose, waves began spilling over the top during even moderate storms, and in 2020 the town voted to replace it.</p>", stem: "Which choice best describes the function of the underlined sentence in the text as a whole?", choices: ["It establishes the wall's early success before the text describes a problem that emerged later.", "It explains why the town decided to build a concrete seawall to protect its fishing docks in the first place.", "It presents evidence that the replacement wall will be more effective than the old one.", "It describes the damage that storms caused to the town's docks before 1975."], answer: 0,
      why: ["It shows the wall worked, which the next sentence contrasts with.", "The reason for building it comes in the first sentence.", "The text says nothing about how well the new wall will work.", "The sentence describes protection, not damage."] },
    { lvl: "Medium", passage: "<p>Some historians have argued that early printed material spread new ideas mainly among the wealthy, who could afford books. Historian Ana Ferreira disagrees. She points to cheap pamphlets that sold for less than a loaf of bread, and to records showing that workers often read them aloud in taverns to listeners who could not read.</p>", stem: "Which choice best describes the overall structure of the text?", choices: ["It presents a view held by some historians, then describes a scholar's evidence against that view.", "It describes an early invention, then explains in detail how later inventors improved it over the following centuries.", "It compares two historians who agree about how printed material spread.", "It presents a problem faced by workers, then proposes a solution to it."], answer: 0,
      why: ["A view, then Ferreira's evidence against it.", "The text says nothing about improving an invention.", "Ferreira disagrees with the other historians.", "The text isn't about solving a problem."] },
    { lvl: "Medium", passage: "<p>Botanist Lucía Reyes expected wildflowers to take several years to return to a hillside burned by wildfire. Within a single spring, however, the slope was covered in fire poppies, a plant whose seeds can lie dormant in the soil for decades and sprout only after a fire. Reyes now uses patches of fire poppies to estimate how recently an area has burned.</p>", stem: "Which choice best states the main purpose of the text?", choices: ["To describe an unexpected observation and explain how a researcher now makes use of it", "To argue that wildfires do more good than harm to hillside ecosystems and should not always be put out", "To explain why the seeds of most wildflowers can't survive a wildfire", "To compare how quickly several kinds of plants regrow after a fire"], answer: 0,
      why: ["A surprise (fast regrowth), then how Reyes uses it.", "The text doesn't weigh good against harm.", "It describes one plant whose seeds do survive.", "Only one kind of plant is discussed."] },
    { lvl: "Easy", passage: "<p>Farmers in cold valleys can lose an entire fruit crop to a single spring frost. Engineer Elena Ruiz designed a low-cost fan that mixes warmer air from higher up with the cold air near the ground. In field tests, orchards using her fans lost far fewer blossoms on frosty nights.</p>", stem: "Which choice best states the main purpose of the text?", choices: ["To describe a solution to a problem that farmers face", "To argue that farmers should stop growing fruit in cold valleys", "To explain why cold air settles near the ground at night", "To compare several methods of protecting crops from frost"], answer: 0,
      why: ["A problem (frost) and a solution (Ruiz's fan).", "The text doesn't argue against growing fruit.", "The text mentions cold air but doesn't explain why it settles.", "Only one method is described."] },
    { lvl: "Medium", passage: "<p>The old clock tower in the center of Wexley had been silent for forty years. <u>When volunteers finally repaired its gears, the first chime brought shoppers out of every store on the square.</u> Within a month, the town council had voted to restore the tower's crumbling stone face as well.</p>", stem: "Which choice best describes the function of the underlined sentence in the text as a whole?", choices: ["It describes a reaction that helps explain the council's later decision.", "It explains why the clock tower stopped working forty years earlier.", "It describes the damage that years of neglect caused to the tower's stone face.", "It presents a complaint that shoppers made about the noise of the restored clock."], answer: 0,
      why: ["The town's excited reaction leads into the council's vote to restore more.", "The text never says why the clock stopped.", "The stone face is mentioned later, and the sentence is about the chime.", "Shoppers came out to listen; nothing suggests a complaint."] },
    { lvl: "Medium", passage: "<p>The following text is from a short story. Solveig has just moved to a new city.</p><p>Solveig unpacked only the kettle and two mugs. The rest of the boxes stayed taped shut, stacked against the wall like a second wall. Each evening she made tea, drank it at the window, and told herself she would open one box tomorrow.</p>", stem: "Which choice best describes the main purpose of the text?", choices: ["To suggest Solveig's reluctance to settle into her new home", "To explain why Solveig decided to move to a new city alone", "To describe the layout and furniture of Solveig's new apartment", "To show that Solveig prefers tea to other drinks"], answer: 0,
      why: ["Boxes left taped and a promise she keeps putting off show she isn't ready to settle in.", "The text never says why she moved.", "Only the boxes and the window are mentioned; this isn't a description of the layout.", "The tea is part of her routine, not the point of the passage."] }
  ],
  takeaway: "Read like the writer. For purpose, name the whole text's job; for a sentence's function, look at its neighbors; for structure, list the moves in order. Check the verb in every choice, and cross out any choice that's half right or too strong."
};
