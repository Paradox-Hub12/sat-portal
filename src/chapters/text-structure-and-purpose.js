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
  minutes: 22,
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
<p>The biggest mistake on these questions is answering from the content. A choice can describe something that's in the text and still be wrong, because it names a detail instead of the job the whole text does.</p>
<p><b>Six jobs a sentence can do.</b> As you read, tag each sentence with one of these. It takes a few seconds per sentence, and every question in this chapter builds on those tags.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Job</th><th scope="col">What the sentence is for</th><th scope="col">Clues you might see</th></tr></thead><tbody>
<tr><th scope="row">Setup</th><td style="text-align:left">Gives background, a problem, or a view the text will deal with</td><td style="text-align:left">a date or place, Traditionally…, It is widely thought…</td></tr>
<tr><th scope="row">Support</th><td style="text-align:left">Backs a point with data, an observation or a single case</td><td style="text-align:left">numbers, In a 2019 trial…, One village…</td></tr>
<tr><th scope="row">Reasoning</th><td style="text-align:left">Lays out how or why something happens</td><td style="text-align:left">so that, which lets…, the reason is…</td></tr>
<tr><th scope="row">Turn</th><td style="text-align:left">Moves against what came before</td><td style="text-align:left">But, Yet, Surprisingly, That was not the case</td></tr>
<tr><th scope="row">Limit</th><td style="text-align:left">Grants a drawback, an exception or a point for the other side</td><td style="text-align:left">Granted, only in…, Even so, does not mean…</td></tr>
<tr><th scope="row">Payoff</th><td style="text-align:left">Says what it all adds up to</td><td style="text-align:left">Taken together…, This means…, may help explain…</td></tr>
</tbody></table></div>`,
      labs: [ { type: "tap", title: "Tag the sentences",
        intro: "Tap each sentence to see its job, then find the one the question asks for.",
        rolesBtn: "Show all four jobs",
        sets: [
          { name: "Boardwalk", ask: "Find the sentence that explains <b>how</b> the new planks resist damage.", parts: [
            ["The wooden boardwalks in one wetland park rotted within a few years of being built.", "Setup", false, "This sets out the problem the rest of the text responds to."],
            [" "], ["In a three-year test, a stretch built from planks of recycled plastic mixed with rice husks showed no rot at all.", "Support", false, "This is the result of a test. It shows that the planks work, not how."],
            [" "], ["The husks stiffen the planks so they don't sag in summer heat, while the plastic keeps water from soaking in.", "Reasoning", true, "Yes. This lays out the mechanism: each ingredient does a different job."],
            [" "], ["Even so, the new planks cost twice as much as wood, so the park is replacing only its wettest sections.", "Limit", false, "This grants a drawback that keeps the change small."]],
            done: "A purpose question about this text would want: to describe a new building material, how it works, and a limit on its use." },
          { name: "Market", ask: "Find the sentence that <b>admits a limit</b>.", parts: [
            ["Weekly farmers' markets have helped many small towns keep their main streets busy.", "Setup", false, "The view the text starts from."],
            [" "], ["In one county, shops near the market reported a fifth more customers on market days.", "Support", false, "Data backing up the opening claim."],
            [" "], ["Admittedly, the effect faded in towns where the market met on weekday mornings, when most people were at work.", "Limit", true, "Yes. \"Admittedly\" grants a limit: the benefit depends on when the market meets."],
            [" "], ["Timing, it seems, matters as much as the market itself.", "Payoff", false, "What the text adds up to, shaped by the limit."]] }
        ] } ]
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
<p>Literary texts have their own patterns: a character's feelings changing, a contrast between how things seem and how they are, or a scene that reveals something about a relationship. The same question applies: what does this passage show the reader?</p>
<p>Two more patterns show up often on hard questions:</p>
<ul><li><b>Effect, then the reason behind it.</b> "Some lakes glow blue at night. This happens because tiny algae light up when the water moves." Purpose: <i>to explain the cause of a surprising effect</i>.</li>
<li><b>Rule, then exception.</b> "Most birds lay eggs in spring. In the far south, however, one penguin lays in midwinter." Purpose: <i>to note an exception to a general pattern</i>. This is a <b>qualification</b>, not a rejection: the rule still holds for most birds.</li></ul>`,
      more: `<p><b>Labeling a whole text.</b> Try it on this one: <i>(1) City planners once assumed that people choose a bus route mainly by speed. (2) A survey of 5,000 riders in one city found otherwise. (3) Riders cared more about how often buses came than about how fast they traveled. (4) The city has since added buses to its busiest routes instead of building express lanes.</i></p>
<ul><li>Sentence 1: an old assumption.</li><li>Sentence 2: introduces evidence that disagrees.</li><li>Sentence 3: the finding.</li><li>Sentence 4: a practical effect of the finding.</li></ul>
<p>Main purpose: to describe research that overturned an assumption and changed a city's plans. Structure: assumption → research → finding → result. With the labels written down, any purpose, function or structure question on this text is quick.</p>`,
      labs: [ { type: "views", title: "From shape to action word",
        intro: "Five of the shapes above, each with a fresh mini-text. Guess the action word a right answer would open with, then reveal it.",
        views: [
          { name: "Problem → fix", html: `<p><b>An obstacle</b> → <b>a method and its result</b></p><p>"Rural clinics struggled to keep vaccines cold. An engineer designed a clay cooler that needs no electricity, and it kept doses safe for a week."</p><button class="btn ghost ch-small" type="button" data-reveal>Reveal the action words</button><div class="ch-hide"><b>describe, present.</b> A right answer: <i>to describe a low-cost answer to a practical problem</i>. Nobody is being argued with, so <i>argue</i> doesn't fit.</div>` },
          { name: "Claim → case", html: `<p><b>General point</b> → <b>one specific case</b></p><p>"Writers often hide clues to a story's ending in its first pages. In one mystery novel, the murderer is the first person to wish the detective good morning."</p><button class="btn ghost ch-small" type="button" data-reveal>Reveal the action words</button><div class="ch-hide"><b>illustrate, give an example of.</b> A right answer: <i>to illustrate a general claim with a specific case</i>.</div>` },
          { name: "Puzzle → reason", html: `<p><b>Something surprising</b> → <b>how or why it happens</b></p><p>"Some sand dunes hum loudly. The sound comes from grains sliding down the slope in step with each other."</p><button class="btn ghost ch-small" type="button" data-reveal>Reveal the action words</button><div class="ch-hide"><b>explain, account for.</b> A right answer: <i>to explain what produces an unusual sound</i>.</div>` },
          { name: "Rule → exception", html: `<p><b>A general pattern</b> → <b>except when…</b></p><p>"Metals usually expand when they warm up. Below a certain temperature, however, one alloy shrinks as it warms."</p><button class="btn ghost ch-small" type="button" data-reveal>Reveal the action words</button><div class="ch-hide"><b>qualify, note an exception.</b> The general rule still holds for most metals, so a choice that says <i>refute</i> goes too far.</div>` },
          { name: "Old view → new evidence", html: `<p><b>Old view</b> → <b>However</b> → <b>new finding</b></p><p>"Historians long thought the canal was dug in ten years. However, newly read records show the work took almost forty."</p><button class="btn ghost ch-small" type="button" data-reveal>Reveal the action words</button><div class="ch-hide"><b>challenge, correct.</b> A right answer: <i>to present records that overturn an earlier estimate</i>.</div>` }
        ] } ]
    },
    {
      id: "purpose", title: "Main purpose questions",
      short: "Ask: if the writer had one sentence to say why they wrote this, what would it be?",
      body: `<p>Say the purpose in your own words before you look. Then read the <b>verb</b> at the start of each choice and check it against the text:</p>${VERBS}
<p>Cross out choices with the wrong verb first. A neutral, informative text can't have the purpose \"to argue\". A text that agrees with an idea can't \"challenge\" it. Then check that the rest of the choice covers the whole text, not just one detail.</p>
<p><b>Start with the action word.</b> A purpose choice opens with what the text does: <i>To challenge…</i>, <i>To illustrate…</i>, <i>To explain…</i>. The words after it usually come straight from the passage, so they look familiar whether the choice is right or not. The action word can't hide like that. If the writer never takes a side, every choice that opens with <i>To argue</i> is out, however well its other words match.</p>`,
      trap: { title: "Trap: true but too narrow", html: `<p>A choice can describe one detail accurately and still be wrong, because the question asks about the <b>whole</b> text. If a choice matches only one sentence, it's a detail, not a purpose.</p>` },
      labs: [ { type: "views", title: "Action-word groups",
        intro: "Pick a group to see its words, when it fits, and the slip to watch for.",
        views: [
          { name: "Partly agree", html: `<p class="ch-read"><span class="k1">qualify</span><span class="k1">complicate</span><span class="k1">limit</span><span class="k1">concede</span></p><p><b>Fits when</b> the writer keeps part of a claim but adds a condition, an exception or a second factor.</p><p><b>Watch for:</b> <i>refute</i>, <i>disprove</i> or <i>reject</i>. If any part of the original claim survives, those words overshoot.</p>` },
          { name: "Persuade", html: `<p class="ch-read"><span class="k1">argue</span><span class="k1">advocate</span><span class="k1">recommend</span><span class="k1">criticize</span></p><p><b>Fits when</b> the writer takes a side and wants you to agree, often with words like <i>should</i> or <i>must</i>.</p><p><b>Watch for:</b> a text that reports someone else's argument (\"Dr. Lin argues…\"). The text itself is describing, not arguing.</p>` },
          { name: "Push back", html: `<p class="ch-read"><span class="k1">challenge</span><span class="k1">question</span><span class="k1">dispute</span><span class="k1">undermine</span></p><p><b>Fits when</b> new evidence or reasoning goes against a view someone holds.</p><p><b>Watch for:</b> whose view it is. A choice can name the wrong target, such as \"scientists\" when the text challenges a popular belief.</p>` },
          { name: "Show by example", html: `<p class="ch-read"><span class="k1">illustrate</span><span class="k1">exemplify</span><span class="k1">demonstrate</span></p><p><b>Fits when</b> one case or finding is there to back up a broader point.</p><p><b>Watch for:</b> a choice that makes the example the main point. The case serves the general claim, not the other way round.</p>` },
          { name: "Explain", html: `<p class="ch-read"><span class="k1">explain</span><span class="k1">account for</span><span class="k1">trace</span><span class="k1">clarify</span></p><p><b>Fits when</b> the text shows how or why something works or happened.</p><p><b>Watch for:</b> <i>recommend</i> or <i>evaluate</i>. Showing how something works is not the same as saying what to do about it.</p>` },
          { name: "Report", html: `<p class="ch-read"><span class="k1">describe</span><span class="k1">present</span><span class="k1">outline</span><span class="k1">introduce</span></p><p><b>Fits when</b> the text sets out a situation, an event or a study without taking a side.</p><p><b>Watch for:</b> choices that slip in a judgment (<i>best</i>, <i>should</i>, <i>wrongly</i>) that the text never makes.</p>` }
        ] },
        { type: "choices", title: "Pick the exact action",
        intro: "Mini-text: Earlier research found that playing music to dairy cows made no difference to how much milk they gave. A new study agrees for most herds, with one exception: cows kept indoors all winter gave slightly more milk when slow music was played.",
        sets: [ { name: "Which action?", stem: `<p>What does the new study do to the earlier research?</p>`, choices: [
          ["It shows the earlier research was wrong.", false, "Overshoots. The new study agrees with the earlier result for most herds."],
          ["It accepts the earlier result but adds an exception.", true, "It keeps \"no difference\" for most cows and limits it: indoor winter herds are the exception. That's qualifying."],
          ["It repeats the earlier result in new words.", false, "It adds something the earlier research didn't find, so it is more than a restatement."]] } ] }
      ]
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
<p>Wrong choices often have the right moves in the wrong order, or one move that isn't in the text at all. Check each piece of the choice against the text, in order. If any piece is missing or extra, cross it out.</p>
<p><b>How far to zoom.</b></p>
<ul><li><b>Main purpose</b> is the widest view. Hold each choice up against the whole passage; a choice that fits only one sentence is out.</li>
<li><b>Overall structure</b> is a numbered list. Number the text's moves, then check that the choice has the same moves in the same order, with nothing added or missing.</li>
<li><b>Function of one sentence</b> is a close-up that keeps the neighbours in frame. Say what the sentence does for the sentence just before or after it.</li></ul>`,
      worked: { title: "Worked example: right moves, wrong order",
        stem: "A text first describes a museum's plan to move a famous mural, then quotes an artist who objects, then reports that the plan was dropped. Which structure is right?",
        steps: [
          ["List the moves.", "Plan → objection → plan dropped."],
          ["Choice: \"An objection, then a plan that answers it.\"", "The plan came first. Wrong order."],
          ["Choice: \"A plan, an objection to it, and the plan's outcome.\"", "All three moves, in order. ✓"],
          ["Choice: \"A plan, then reasons the plan succeeded.\"", "The plan was dropped, so this misstates the outcome."]] },
      labs: [ { type: "views", title: "One text, three questions",
        intro: "The same four sentences, asked about in the three ways the SAT uses.",
        views: [
          { name: "Main purpose", html: `<p class="ch-tapbox">Beekeepers in the Tarrow Valley noticed that hives near the new lavender farms filled with honey weeks earlier than hives elsewhere. A survey by the valley's growers traced the difference to timing: lavender blooms in early June, a month before the clover that most hives depend on. Several beekeepers have since moved their hives closer to the farms. The farms, in turn, report bigger harvests now that more bees visit their fields.</p><p><b>Which choice best states the main purpose?</b></p><p>Model answer: <i>To describe how an early-blooming crop changed beekeepers' habits, to the benefit of both beekeepers and farmers.</i> It takes in the observation, its cause, the response and the payoff, not just one of them.</p>` },
          { name: "Structure", html: `<p class="ch-tapbox">Beekeepers in the Tarrow Valley noticed that hives near the new lavender farms filled with honey weeks earlier than hives elsewhere. A survey by the valley's growers traced the difference to timing: lavender blooms in early June, a month before the clover that most hives depend on. Several beekeepers have since moved their hives closer to the farms. The farms, in turn, report bigger harvests now that more bees visit their fields.</p><p><b>Which choice best describes the overall structure?</b></p><p>Model answer: <i>It reports an observation, identifies its cause, and then describes a response and what followed from it.</i> Four moves, in the text's order.</p>` },
          { name: "Function", html: `<p class="ch-tapbox">Beekeepers in the Tarrow Valley noticed that hives near the new lavender farms filled with honey weeks earlier than hives elsewhere. A survey by the valley's growers traced the difference to timing: lavender blooms in early June, a month before the clover that most hives depend on. <u>Several beekeepers have since moved their hives closer to the farms.</u> The farms, in turn, report bigger harvests now that more bees visit their fields.</p><p><b>What is the function of the underlined sentence?</b></p><p>Model answer: <i>It describes a practical response to the survey's finding, which sets up the benefit reported in the final sentence.</i> The words \"since\" and \"in turn\" tie it to the sentences on either side.</p>` }
        ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Choices that are half right, verbs that are slightly too strong, and literary passages where the purpose is a feeling.",
      body: `<p><b>Half right.</b> \"It presents a problem and proposes a solution\" fails if the text only presents the problem. Every part of a choice must be true.</p>
<p><b>Too strong.</b> \"To argue that…\" or \"to criticize…\" for a text that only reports. Watch for strong verbs when the writer stays neutral.</p>
<p><b>Literary purpose.</b> In a story excerpt, the purpose is usually to show a character's feelings or a relationship. \"To describe the kitchen\" is rarely right; \"to show the character's nervousness through the details she notices\" might be.</p>
<p><b>Timing.</b> About 60 seconds. Spend most of it on the text, then go through the choices quickly by their verbs.</p>
<p><b>Four ways a choice goes wrong.</b></p>
<ul><li><b>One detail:</b> something the text really says, but only in one sentence, dressed up as the point of the whole passage.</li>
<li><b>Bad ending:</b> it starts well, then tacks on a comparison, a cause or a result that the passage never gives. One unsupported phrase is enough to sink it.</li>
<li><b>Overreach:</b> it stretches a single test or case into something certain or universal. Words like <i>always</i>, <i>every</i> and <i>prove</i> are warning signs.</li>
<li><b>Wrong action:</b> familiar words from the passage, joined to an action the writer doesn't take, such as <i>refute</i> when the writer only adds a limit.</li></ul>`,
      labs: [ { type: "choices", title: "Clause-by-clause X-ray",
        intro: "Tap each choice. The feedback names which part works and which part breaks.",
        sets: [ { name: "Main purpose", stem: `<p>Hospitals in one hot, rural district regularly lost donated blood when power cuts shut down their refrigerators. In 2021, engineers fitted the district's blood banks with ice packs kept frozen by solar panels. Over the next two years, the number of spoiled blood units fell by half, though the packs still ran out during the longest outages. The district is now testing larger batteries to close that gap.</p><p><b>Which choice best states the main purpose of the text?</b></p>`, choices: [
          ["To describe an attempt to solve a problem and report how well it has worked so far", true, "Every part holds: an attempt (solar-frozen ice packs), a problem (spoiled blood), how well it worked (halved, with a remaining gap)."],
          ["To argue that every hospital should replace its refrigerators with solar-charged ice packs", false, "Overreach and wrong action. The text reports one district's results; it never tells all hospitals what to do."],
          ["To explain why donated blood spoils when it is not kept cold", false, "One detail, and not even explained: spoiling is the background problem, and the text never says why it happens."],
          ["To describe a solution that ended blood losses in a rural district", false, "Bad ending: losses fell by half, and the packs still ran out in long outages. \"Ended\" is not true."]] } ] } ]
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Many people assume that octopuses live alone and avoid one another. But at a few sites in a bay off eastern Australia, divers have found more than a dozen octopuses sharing dens, signaling to one another with color changes, and sometimes competing for space. These sites suggest that octopus social life may be more complex than scientists once believed.</p>", stem: "Which choice best states the main purpose of the text?", choices: ["To present observations that challenge a common assumption about octopuses", "To explain how octopuses use color changes to hide from predators", "To describe the dangers that divers face while exploring a bay off the coast of eastern Australia", "To argue that octopus dens should be protected from human visitors"], answer: 0,
      why: ["It starts with an assumption and then gives evidence against it.", "Color changes are one detail, and the text says they're used for signaling.", "The text doesn't discuss dangers to divers.", "The text makes no argument about protection."] },
    { lvl: "Easy", passage: "<p>Farmers in cold valleys can lose an entire fruit crop to a single spring frost. Engineer Elena Ruiz designed a low-cost fan that mixes warmer air from higher up with the cold air near the ground. In field tests, orchards using her fans lost far fewer blossoms on frosty nights.</p>", stem: "Which choice best states the main purpose of the text?", choices: ["To describe a solution to a problem that farmers face", "To argue that farmers should stop growing fruit in cold valleys", "To explain why cold air settles near the ground at night", "To compare several methods of protecting crops from frost"], answer: 0,
      why: ["A problem (frost) and a solution (Ruiz's fan).", "The text doesn't argue against growing fruit.", "The text mentions cold air but doesn't explain why it settles.", "Only one method is described."] },
    { lvl: "Medium", passage: "<p>The harbor town of Port Alden built a concrete seawall in 1975 to protect its fishing docks. <u>For decades, the wall worked as intended, keeping storm waves away from the boats.</u> But as sea levels rose, waves began spilling over the top during even moderate storms, and in 2020 the town voted to replace it.</p>", stem: "Which choice best describes the function of the underlined sentence in the text as a whole?", choices: ["It establishes the wall's early success before the text describes a problem that emerged later.", "It explains why the town decided to build a concrete seawall to protect its fishing docks in the first place.", "It presents evidence that the replacement wall will be more effective than the old one.", "It describes the damage that storms caused to the town's docks before 1975."], answer: 0,
      why: ["It shows the wall worked, which the next sentence contrasts with.", "The reason for building it comes in the first sentence.", "The text says nothing about how well the new wall will work.", "The sentence describes protection, not damage."] },
    { lvl: "Medium", passage: "<p>Some historians have argued that early printed material spread new ideas mainly among the wealthy, who could afford books. Historian Ana Ferreira disagrees. She points to cheap pamphlets that sold for less than a loaf of bread, and to records showing that workers often read them aloud in taverns to listeners who could not read.</p>", stem: "Which choice best describes the overall structure of the text?", choices: ["It presents a view held by some historians, then describes a scholar's evidence against that view.", "It presents a view held by some historians, then explains why that view became popular among scholars.", "It describes evidence about cheap pamphlets, then presents a view that this evidence supports.", "It presents two historians' competing views, then explains why each is partly correct."], answer: 0,
      why: ["A view, then Ferreira's evidence against it.", "The first half fits, but the text never says why the view became popular; it moves straight to evidence against it.", "Wrong order and wrong direction: the view comes first, and the pamphlet evidence goes against it.", "Only one side gets evidence, and the text never says the earlier view is partly correct."] },
    { lvl: "Medium", passage: "<p>Botanist Lucía Reyes expected wildflowers to take several years to return to a hillside burned by wildfire. Within a single spring, however, the slope was covered in fire poppies, a plant whose seeds can lie dormant in the soil for decades and sprout only after a fire. Reyes now uses patches of fire poppies to estimate how recently an area has burned.</p>", stem: "Which choice best states the main purpose of the text?", choices: ["To describe an unexpected observation and explain how a researcher now makes use of it", "To argue that wildfires do more good than harm to hillside ecosystems and should not always be put out", "To explain why the seeds of most wildflowers can't survive a wildfire", "To compare how quickly several kinds of plants regrow after a fire"], answer: 0,
      why: ["A surprise (fast regrowth), then how Reyes uses it.", "The text doesn't weigh good against harm.", "It describes one plant whose seeds do survive.", "Only one kind of plant is discussed."] },
    { lvl: "Medium", passage: "<p>The old clock tower in the center of Wexley had been silent for forty years. <u>When volunteers finally repaired its gears, the first chime brought shoppers out of every store on the square.</u> Within a month, the town council had voted to restore the tower's crumbling stone face as well.</p>", stem: "Which choice best describes the function of the underlined sentence in the text as a whole?", choices: ["It describes a reaction that helps explain the council's later decision.", "It explains why the clock tower stopped working forty years earlier.", "It describes the damage that years of neglect caused to the tower's stone face.", "It presents a complaint that shoppers made about the noise of the restored clock."], answer: 0,
      why: ["The town's excited reaction leads into the council's vote to restore more.", "The text never says why the clock stopped.", "The stone face is mentioned later, and the sentence is about the chime.", "Shoppers came out to listen; nothing suggests a complaint."] },
    { lvl: "Medium", passage: "<p>The following text is from a short story. Solveig has just moved to a new city.</p><p>Solveig unpacked only the kettle and two mugs. The rest of the boxes stayed taped shut, stacked against the wall like a second wall. Each evening she made tea, drank it at the window, and told herself she would open one box tomorrow.</p>", stem: "Which choice best states the main purpose of the text?", choices: ["To suggest Solveig's reluctance to settle into her new home", "To explain why Solveig decided to move to a new city alone", "To describe the layout and furniture of Solveig's new apartment", "To show Solveig growing comfortable with a new evening routine"], answer: 0,
      why: ["Boxes left taped and a promise she keeps putting off show she isn't ready to settle in.", "The text never says why she moved.", "Only the boxes and the window are mentioned; this isn't a description of the layout.", "Her routine repeats, but the still-taped boxes and the put-off promise show she hasn't grown comfortable."] },
    { lvl: "Hard", passage: "<p>Glassmakers in the town of Morra once guarded their recipes so closely that apprentices were forbidden to leave the town. Historians long assumed that this secrecy kept Morra's red glass unmatched for two centuries. A recent chemical analysis of glass from rival workshops, however, shows that several of them were making nearly identical red glass within a few decades. The analysis suggests that Morra's reputation rested less on secret recipes than on the town's skill at selling its glass abroad.</p>", stem: "Which choice best describes the overall structure of the text?", choices: ["It describes a practice and an assumption about its effect, then presents evidence against that assumption and offers another explanation.", "It describes a practice and an assumption about its effect, then presents evidence supporting that assumption and adds a further detail.", "It describes a practice and an assumption about its effect, then presents evidence against that assumption and reports that the practice was abandoned.", "It presents evidence about rival workshops, then describes a practice that those workshops adopted to compete with Morra."], answer: 0,
      why: ["Secrecy (practice), the historians' view (assumption), the analysis (evidence against), and selling abroad (another explanation): all four moves, in order.", "Wrong direction: rivals matching the glass goes against the idea that secrecy kept it unmatched.", "Bad ending: the first three moves fit, but the text never says Morra stopped guarding its recipes.", "Wrong order and invented content: the evidence comes third, and no rival is said to adopt Morra's practice."] }
  ],
  takeaway: "Read like the writer. For purpose, name the whole text's job; for a sentence's function, look at its neighbors; for structure, list the moves in order. Check the verb in every choice, and cross out any choice that's half right or too strong."
};
