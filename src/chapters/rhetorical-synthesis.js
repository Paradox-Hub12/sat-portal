// Chapter: Rhetorical synthesis (Reading and Writing, Unit 2: Expression of Ideas, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site; the library, its town, its architect, the researcher, the festivals and the stream survey are invented.
// The pot-in-pot cooler and vacuum flask notes are simplified real facts.
const LIB = `<p>While researching a topic, a student has taken the following notes:</p><ul>
<li>The Hollins Library in the town of Ashford opened in 1911.</li>
<li>It was designed by architect Edith Marlowe.</li>
<li>Its reading room is topped by a glass dome 18 meters wide.</li>
<li>In 2022, the library added a recording studio that patrons can reserve for free.</li>
<li>The studio has been booked more than 3,000 times.</li></ul>`;
const BEES = `<p>While researching a topic, a student has taken the following notes:</p><ul>
<li>The blue orchard bee and the honeybee both pollinate apple and cherry trees.</li>
<li>The blue orchard bee is a solitary species: each female builds and stocks her own nest.</li>
<li>Honeybees live in colonies that can include tens of thousands of bees.</li>
<li>Blue orchard bees are active for only a few weeks each spring.</li></ul>`;
const ROOFS = `<p>While researching a topic, a student has taken the following notes:</p><ul>
<li>Researcher Tomasz Wrona wanted to learn whether painting roofs white lowers indoor temperatures in summer.</li>
<li>In a city in southern Spain, he painted the roofs of 20 houses white and left the roofs of 20 similar houses unpainted.</li>
<li>He measured indoor temperatures in all 40 houses every afternoon from June through August.</li>
<li>Houses with white roofs were, on average, 2.5°C cooler indoors.</li></ul>`;
const FLASK = `<p>While researching a topic, a student has taken the following notes:</p><ul>
<li>A vacuum flask has two walls, with the air pumped out of the narrow space between them.</li>
<li>Heat can pass through solids and air, but it can cross an empty space only as radiation.</li>
<li>The inner surfaces of the walls are often coated with a shiny layer that reflects that radiation back toward the drink.</li>
<li>Scottish scientist James Dewar invented the vacuum flask in 1892.</li>
<li>Flasks made for home use went on sale in Germany in 1904.</li></ul>`;
const FEST = `<p>While researching a topic, a student has taken the following notes:</p><ul>
<li>The Lantern Walk in the town of Brisa and Candle Night in the town of Oskar Bay are both winter festivals that light up a town's streets after dark.</li>
<li>The Lantern Walk began in 1952.</li>
<li>Candle Night began in 2009.</li>
<li>At the Lantern Walk, residents carry paper lanterns that they make themselves.</li>
<li>At Candle Night, the town hands out battery-powered candles to visitors.</li></ul>`;
const Q = (goal) => `The student wants to ${goal} Which choice most effectively uses relevant information from the notes to accomplish this goal?`;

const GOALS = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">If the goal says…</th><th scope="col">The answer must…</th></tr></thead>
<tbody>
<tr><th scope="row">emphasize a similarity</th><td style="text-align:left">name both things and what they share</td></tr>
<tr><th scope="row">emphasize a difference / contrast</th><td style="text-align:left">name both things and how they differ, on the point asked</td></tr>
<tr><th scope="row">introduce X to an unfamiliar audience</th><td style="text-align:left">say what or who X is, without assuming the reader knows</td></tr>
<tr><th scope="row">present the aim / the method / the finding</th><td style="text-align:left">give that part of the study, not another part</td></tr>
<tr><th scope="row">explain the significance</th><td style="text-align:left">say why it matters, not just what happened</td></tr>
<tr><th scope="row">give an example of a general claim</th><td style="text-align:left">name one specific case that fits the claim</td></tr>
<tr><th scope="row">make a generalization</th><td style="text-align:left">state the broad point the specifics support</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Rhetorical synthesis",
  unit: "Reading and Writing · Unit 2: Expression of Ideas · Chapter 2",
  minutes: 20,
  lesson: "rhetorical-synthesis",
  intro: "This is the full chapter on the \"student notes\" questions: what they really test, the handful of goals they ask for, a method that works on all of them, and the traps hidden in choices that are completely true. These are some of the most reliable points in Reading and Writing once you stop reading the notes first.",
  inShort: [
    "You get a list of notes and a goal. Every choice is true, so accuracy can't decide the answer. Only the goal can.",
    "Read the goal first. It's the last sentence of the question, and it tells you what the right choice must do.",
    "Break the goal into parts: emphasize a similarity needs both items and what they share. A choice that meets only half the goal is wrong.",
    "Audience goals matter: for readers unfamiliar with a topic, the answer must explain what it is."
  ],
  keys: [
    { big: "Goal first", t: "Start at the end", d: "The last sentence of the question decides everything." },
    { big: "All parts", t: "Check each part", d: "Both items? The right relationship? The right audience?" },
    { big: "True ≠ right", t: "Accuracy is a given", d: "Every choice uses the notes; only one meets the goal." }
  ],
  sections: [
    {
      id: "why", title: "What these questions really test",
      short: "You're the writer, choosing one sentence for a specific job. The notes are your raw material; the goal is the job.",
      body: `<p>Imagine you're writing a report and you have a page of notes. You can't use everything in one sentence, so you pick what serves the point you're making right now. If you're comparing two things, you pull the facts that compare them. If you're introducing a person, you pull who they are. That's the whole skill.</p>
<p>The SAT sets this up as a bulleted list of notes, then a question that ends: <i>The student wants to [goal]. Which choice most effectively uses relevant information from the notes to accomplish this goal?</i> All four choices are built from the notes, and none of them contains a factual error. They differ only in <b>what job they do</b>.</p>
<p>That's why reading the notes carefully first is a trap. You spend a minute learning facts you don't need, and then every choice seems reasonable because every choice is true. Start from the goal and the question becomes a quick checklist.</p>
<p><b>Where they sit and why speed matters.</b> These questions usually come near the end of each Reading and Writing module, after the transition questions, so you often reach them when time is short. A module typically has several. Each gives four to six bullet notes, often about a scientist, an artist, an event or a study, and usually only two or three of the notes matter for the goal. Read the goal first; with that habit, most of these take about 40 to 60 seconds.</p>`,
      more: `<p><b>Why they're worth getting right.</b> Unlike reading questions, they don't need any interpretation. The goal is stated in plain words, and the answer either does it or doesn't. That makes them some of the most dependable points in the section, if you use the method instead of reading every bullet.</p>`,
      labs: [ { type: "views", title: "Start with the notes or the goal?",
        intro: "The same five notes, read three ways. Notice how little you need once the goal is set.",
        views: [
          { name: "No goal yet", html: `<ul><li><b>N1</b> A pot-in-pot cooler is one clay pot set inside a larger clay pot, with wet sand packed between them.</li><li><b>N2</b> As water in the sand evaporates through the outer pot, it carries heat away from the inner pot.</li><li><b>N3</b> In a hot, dry climate, vegetables kept at room temperature may spoil within two or three days.</li><li><b>N4</b> In some reports, tomatoes stored in a pot-in-pot cooler stayed fresh for up to three weeks.</li><li><b>N5</b> In the 1990s, a teacher in northern Nigeria began promoting the cooler to farmers in his region.</li></ul><p>No goal yet, so every detail seems worth remembering: the sand, the evaporation, the three weeks, the 1990s, the teacher. That's half a minute spent on things most questions won't ask about.</p>` },
          { name: "Goal: contrast", html: `<p class="note">The student wants to contrast how long vegetables last with and without the cooler.</p><ul><li style="opacity:.45"><b>N1</b> A pot-in-pot cooler is one clay pot set inside a larger clay pot, with wet sand packed between them.</li><li style="opacity:.45"><b>N2</b> As water in the sand evaporates through the outer pot, it carries heat away from the inner pot.</li><li><span class="ch-hl"><b>N3</b> In a hot, dry climate, vegetables kept at room temperature may spoil within two or three days.</span></li><li><span class="ch-hl"><b>N4</b> In some reports, tomatoes stored in a pot-in-pot cooler stayed fresh for up to three weeks.</span></li><li style="opacity:.45"><b>N5</b> In the 1990s, a teacher in northern Nigeria began promoting the cooler to farmers in his region.</li></ul><p>Two notes do the job: without the cooler, vegetables may spoil in two or three days (N3); in it, tomatoes have lasted up to three weeks (N4). A good answer: <i>While vegetables kept at room temperature in a hot, dry climate may spoil within days, tomatoes stored in a pot-in-pot cooler have stayed fresh for up to three weeks.</i></p>` },
          { name: "Goal: newcomers", html: `<p class="note">The student wants to introduce the pot-in-pot cooler to readers unfamiliar with it.</p><ul><li><span class="ch-hl"><b>N1</b> A pot-in-pot cooler is one clay pot set inside a larger clay pot, with wet sand packed between them.</span></li><li><span class="ch-hl"><b>N2</b> As water in the sand evaporates through the outer pot, it carries heat away from the inner pot.</span></li><li style="opacity:.45"><b>N3</b> In a hot, dry climate, vegetables kept at room temperature may spoil within two or three days.</li><li style="opacity:.45"><b>N4</b> In some reports, tomatoes stored in a pot-in-pot cooler stayed fresh for up to three weeks.</li><li style="opacity:.45"><b>N5</b> In the 1990s, a teacher in northern Nigeria began promoting the cooler to farmers in his region.</li></ul><p>A newcomer needs to know what the cooler is (N1) and how it works (N2). The decade and the teacher (N5) are exactly the kind of detail a trap choice leads with.</p>` }
        ] } ]
    },
    {
      id: "goals", title: "The goals you'll see",
      short: "A short list of goal types covers almost every question. Each one tells you exactly what the right sentence must contain.",
      body: `${GOALS}
<p>Underline the key words in the goal. Small words carry the meaning: <i>emphasize</i> means the point should be the main focus of the sentence, not tucked in at the end. <i>Contrast how they live</i> means a difference about living, not any difference. <i>An audience unfamiliar with</i> means the sentence must make sense to a stranger.</p>
<p><b>A question to ask for each kind of goal.</b></p>
<ul><li><b>Similarity or difference:</b> are both things in the sentence, and does the sentence itself say how they relate? Two facts sitting next to each other, with no <i>both</i>, <i>like</i>, <i>but</i> or <i>while</i> to join them, leave the comparison to the reader.</li>
<li><b>Emphasis on a result or feature:</b> if you deleted everything except the main clause, would that result or feature still be there? Names, dates and places belong in the background.</li>
<li><b>Introduction:</b> picture a reader who has never heard of the subject. After this one sentence, could they say what it is?</li>
<li><b>How or why something works:</b> does the sentence show the steps that lead to the result, and not just the result? \"The flask keeps drinks hot\" says what happens; the goal wants the reason.</li></ul>`,
      more: `<p><b>One set of notes, many goals.</b> Imagine notes about two painters: Marta Quell painted harbors in oil; Teo Marsh painted harbors in watercolor; both lived in the same port town; Quell's work hangs in a national museum. Watch how the goal changes the answer:</p>
<ul><li><i>Emphasize a similarity:</i> \"Both Quell and Marsh painted the harbors of the port town where they lived.\"</li>
<li><i>Emphasize a difference:</i> \"Quell painted the town's harbors in oil, while Marsh used watercolor.\"</li>
<li><i>Introduce Quell to a new audience:</i> \"Marta Quell, a painter whose harbor scenes hang in a national museum, worked in oil.\"</li></ul>
<p>Same facts, three different right answers. That's why the goal, not the notes, is where you start.</p>`
    },
    {
      id: "method", title: "The method",
      short: "1. Read the goal. 2. Split it into parts. 3. Check each choice against every part. Read the notes only to confirm.",
      body: `<p><b>Step 1: read the goal and say what the answer needs.</b> \"Emphasize a similarity between the two species\" needs: both species, plus something they have in common.</p>
<p><b>Step 2: check each choice against every part.</b> Cross out any choice that names only one species, or that names both but states a difference. Usually only one choice survives.</p>
<p><b>Step 3: skim the notes only if two choices seem to tie.</b> Even then, you're checking the goal, not the facts.</p>`,
      lab: { type: "steps", title: "Goal walkthrough",
        intro: "Goal: emphasize how long the Hollins Library has served its town.",
        sets: [
          { name: "Check the parts", steps: [
            ["Key words: how long … served", "The answer needs a time span."],
            ["\"The library's dome is 18 meters wide.\"", "No time span. Out."],
            ["\"Architect Edith Marlowe designed the library.\"", "No time span. Out."],
            ["\"Since opening in 1911, the Hollins Library has served Ashford for more than a century.\"", "Time span and the town. This meets the goal."]] }
        ] },
      worked: { title: "Worked example: aim, method or finding?",
        stem: "A student's notes describe a study: its aim (whether a new fertilizer helps wheat grow), its method (two fields, one fertilized, measured for a season) and its finding (the fertilized field produced 18% more grain). The goal: present the study's finding.",
        steps: [
          ["What does the goal need?", "The result of the study, not why it was done or how."],
          ["Choice about the aim.", "\"Researchers wanted to know whether the fertilizer helps wheat grow.\" That's the aim. Out."],
          ["Choice about the method.", "\"Researchers fertilized one field and left another unfertilized.\" That's the method. Out."],
          ["Choice about the finding.", "\"The fertilized field produced 18% more grain.\" This is the finding. ✓"]] },
      labs: [ { type: "tap", title: "Filter the notes",
        intro: "One set of notes, three different goals. For each goal, tap the notes you'd actually use.",
        rolesBtn: "Show the answer",
        sets: [ { name: "Introduce", ask: "Goal: <b>introduce beaver dam analogs to readers who have never heard of them.</b> Tap every note you'd need.", parts: [["<b>N1</b> A beaver dam analog is a row of wooden posts woven with branches, built across a small stream to imitate a real beaver dam.", "Use", true, "It says what the structure is and what it imitates: exactly what a newcomer needs."], ["<br>"], ["<b>N2</b> Workers drive the posts into the stream bed about a meter apart and weave branches between them, so the water slows and spreads onto the banks.", "Skip", false, "Post spacing and weaving are too detailed for a first introduction."], ["<br>"], ["<b>N3</b> A stream without dams usually runs fast through a narrow channel, carrying soil away from its banks.", "Skip", false, "Undammed streams aren't needed to say what the structure is."], ["<br>"], ["<b>N4</b> A survey of 15 restored streams found that plants along the banks grew back about twice as fast as along similar streams without the structures.", "Skip", false, "Survey results come after the reader knows what the thing is."], ["<br>"], ["<b>N5</b> In 2019, a high school science class built three beaver dam analogs on a creek near its town.", "Skip", false, "One class project is an example, not an introduction."], ["<br>"]], done: "An introduction needs the what, so mostly N1. A choice that opens with the survey's results fails this goal even though it's accurate." },
{ name: "Contrast", ask: "Goal: <b>contrast a stream with a beaver dam analog and a stream without one.</b> Tap every note you'd need.", parts: [["<b>N1</b> A beaver dam analog is a row of wooden posts woven with branches, built across a small stream to imitate a real beaver dam.", "Skip", false, "Defines the structure but says nothing about streams without one."], ["<br>"], ["<b>N2</b> Workers drive the posts into the stream bed about a meter apart and weave branches between them, so the water slows and spreads onto the banks.", "Use", true, "What the structure does to the water: it slows and spreads onto the banks."], ["<br>"], ["<b>N3</b> A stream without dams usually runs fast through a narrow channel, carrying soil away from its banks.", "Use", true, "What happens without a dam: fast water in a narrow channel, soil carried away. Now you have both sides."], ["<br>"], ["<b>N4</b> A survey of 15 restored streams found that plants along the banks grew back about twice as fast as along similar streams without the structures.", "Use", true, "Also works: it compares the two kinds of stream directly on results (plants grew back about twice as fast)."], ["<br>"], ["<b>N5</b> In 2019, a high school science class built three beaver dam analogs on a creek near its town.", "Skip", false, "One project, no comparison."], ["<br>"]], done: "A contrast needs both sides on the same point: N2 (slow water spreading out) against N3 (fast water in a narrow channel), or N4, which compares results directly." },
{ name: "Result", ask: "Goal: <b>present the main finding about what the structures do for stream banks.</b> Tap every note you'd need.", parts: [["<b>N1</b> A beaver dam analog is a row of wooden posts woven with branches, built across a small stream to imitate a real beaver dam.", "Skip", false, "Background, not a finding."], ["<br>"], ["<b>N2</b> Workers drive the posts into the stream bed about a meter apart and weave branches between them, so the water slows and spreads onto the banks.", "Skip", false, "The method, not the result."], ["<br>"], ["<b>N3</b> A stream without dams usually runs fast through a narrow channel, carrying soil away from its banks.", "Skip", false, "Background on streams without dams."], ["<br>"], ["<b>N4</b> A survey of 15 restored streams found that plants along the banks grew back about twice as fast as along similar streams without the structures.", "Use", true, "The finding: bank plants grew back about twice as fast."], ["<br>"], ["<b>N5</b> In 2019, a high school science class built three beaver dam analogs on a creek near its town.", "Skip", false, "An example project, with no result reported."], ["<br>"]], done: "Present the finding = N4. A choice about how the posts are placed or about the class project is accurate but off-goal." } ] },
        { type: "sort", title: "Which goal does it meet?",
        intro: "Four sentences built from the beaver-dam notes. Three meet a goal cleanly; one bends the notes.",
        bins: ["Introduce", "Contrast", "Explain the method", "Bends the notes"],
        items: [
          ["A beaver dam analog is a row of branch-woven wooden posts built across a small stream to imitate a real beaver dam.", 0, "It tells a newcomer what the structure is."],
          ["Unlike an undammed stream, which runs fast through a narrow channel, a stream with a beaver dam analog slows down and spreads onto its banks.", 1, "Both kinds of stream, one point of difference, and a contrast word (unlike)."],
          ["To build a beaver dam analog, workers drive posts into the stream bed and weave branches between them, so the water slows and spreads out.", 2, "Action (drive posts, weave branches) and what it does to the water."],
          ["Beaver dam analogs always make bank plants grow back twice as fast, so every stream should have one.", 3, "The survey found \"about twice as fast\" on 15 streams. \"Always\" and the advice about every stream go beyond the notes."]
        ], end: "All four sentences draw on real notes. Only the goal decides which one is right." }
      ]
    },
    {
      id: "audience", title: "Audience goals",
      short: "An unfamiliar audience needs context: what or who the thing is. A familiar audience doesn't.",
      body: `<p>When the goal names an audience <b>unfamiliar</b> with a topic, the right sentence explains it. Look for an identifying phrase: <i>the Hollins Library, a library in Ashford</i>; <i>Edith Marlowe, an architect</i>. Choices that use \"the studio\", \"the dome\" or a last name alone assume the reader already knows, so they fail.</p>
<p>When the goal names an audience <b>already familiar</b> with something, the reverse holds: the sentence can skip the background and focus on what's new.</p>
<p><b>Four ways a true choice still fails.</b> Wrong choices are rarely made-up facts. They are real notes put to the wrong use:</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Trap</th><th scope="col">How to recognize it</th><th scope="col">What to ask</th></tr></thead><tbody>
<tr><th scope="row">True but off-goal</th><td style="text-align:left">Accurate and often impressive, such as the biggest number in the notes</td><td style="text-align:left">Does it do the job the goal names?</td></tr>
<tr><th scope="row">Half the goal</th><td style="text-align:left">Both subjects appear, but nothing joins them</td><td style="text-align:left">Where does the sentence say how they relate?</td></tr>
<tr><th scope="row">Bends the notes</th><td style="text-align:left">Slips in <i>always</i>, <i>proves</i>, a cause, or a claim the notes never make</td><td style="text-align:left">Could you point to a note for every claim?</td></tr>
<tr><th scope="row">Wrong level of detail</th><td style="text-align:left">Right facts, but too technical or too general for the audience and goal</td><td style="text-align:left">A newcomer needs the basics first; a goal about one study needs its numbers</td></tr>
</tbody></table></div>`,
      trap: { title: "Trap: the true but off-goal choice", html: `<p>The most detailed choice is often wrong. A sentence packed with facts from the notes still fails if it doesn't do what the goal asks. Length and detail are not points in a choice's favor.</p>` }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Half-right choices, goals with two parts, and choices that are true but emphasize the wrong thing.",
      body: `<p><b>Half the goal.</b> \"Contrast the two species\" needs both species. A choice describing only one, even a striking fact, fails.</p>
<p><b>The wrong emphasis.</b> Two choices may contain the same facts in a different order. \"Although X, Y\" emphasizes Y. If the goal is to emphasize X, the choice that ends on Y is wrong.</p>
<p><b>Similar but different goals.</b> \"Present the finding\" and \"explain the significance of the finding\" are different jobs. The second needs a why or a so what.</p>
<p><b>Timing.</b> These look long, but if you read the goal before the notes they take about 40 to 60 seconds. Never read every bullet in detail before you look at the goal.</p>`,
      worked: { title: "Worked example: where the emphasis falls",
        stem: "Goal: emphasize that the blue orchard bee is active for only a short time. Two choices use the same facts: (1) \"Although blue orchard bees are active for only a few weeks each spring, they pollinate apple and cherry trees.\" (2) \"Blue orchard bees pollinate apple and cherry trees, but they are active for only a few weeks each spring.\"",
        steps: [
          ["Find the main clause.", "In a sentence with although or but, the main point is the part that isn't softened."],
          ["Choice 1.", "\"Although\" softens the short season; the main point is pollinating trees. Wrong emphasis."],
          ["Choice 2.", "\"But\" turns to the short season and ends on it. That's the emphasis the goal asks for."],
          ["Answer.", "Choice 2."]] }
    }
  ],
  check: [
    { lvl: "Easy", passage: BEES, stem: Q("emphasize a similarity between the two species."), choices: ["Both the blue orchard bee and the honeybee pollinate apple and cherry trees.", "Blue orchard bees are solitary, while honeybees live in colonies of tens of thousands.", "Each female blue orchard bee builds and stocks a nest of her own.", "Honeybees live in colonies that can include tens of thousands of bees."], answer: 0,
      why: ["It names both species and what they share.", "This is a difference, not a similarity.", "This mentions only one species.", "This mentions only one species."] },
    { lvl: "Easy", passage: ROOFS, stem: Q("state the aim of Wrona's study."), choices: ["Wrona wanted to find out whether white roofs help keep houses cooler indoors in summer.", "Wrona painted the roofs of 20 houses white and left 20 similar roofs unpainted.", "Wrona measured indoor temperatures in 40 houses every afternoon from June through August.", "Houses with white-painted roofs were, on average, 2.5°C cooler indoors than the others."], answer: 0,
      why: ["It states what Wrona set out to learn.", "That's part of the method.", "That's also the method.", "That's the finding."] },
    { lvl: "Medium", passage: LIB, stem: Q("introduce the Hollins Library to an audience unfamiliar with it."), choices: ["The Hollins Library, a library in Ashford designed by architect Edith Marlowe, opened in 1911.", "In 2022, the studio was added, and since then it has been booked more than 3,000 times.", "Marlowe's glass dome, which stretches 18 meters across, tops the Hollins Library's reading room.", "Since 2022, patrons have reserved the free studio more than 3,000 times."], answer: 0,
      why: ["It says what the library is, where it is and when it opened.", "\"The studio\" assumes readers already know about it.", "\"Marlowe\" and \"the reading room\" assume readers know who and what these are.", "This never explains what the library is."] },
    { lvl: "Medium", passage: BEES, stem: Q("contrast how the two species live."), choices: ["While each female blue orchard bee builds her own nest, honeybees live together in colonies of tens of thousands.", "Blue orchard bees and honeybees both pollinate apple and cherry trees in the spring.", "Blue orchard bees are active for only a few weeks each spring, when apple and cherry trees bloom.", "Like honeybees, blue orchard bees pollinate apple and cherry trees, though blue orchard bees are active for only a few weeks each spring."], answer: 0,
      why: ["It contrasts living alone with living in huge colonies.", "This is a similarity.", "This mentions only one species and isn't about how it lives.", "This leads with a similarity and doesn't contrast how they live."] },
    { lvl: "Medium", passage: ROOFS, stem: Q("describe the methodology of Wrona's study."), choices: ["Wrona painted 20 roofs white, left 20 similar roofs unpainted, and measured indoor heat each afternoon.", "Wrona found that the houses with white roofs were, on average, about 2.5°C cooler indoors during the summer.", "Wrona wanted to learn whether white roofs could lower indoor temperatures during the summer.", "Wrona's study took place in a city in southern Spain during the summer."], answer: 0,
      why: ["It explains what Wrona did and how he measured it.", "That's the finding, not the method.", "That's the aim.", "This gives only the setting, not what Wrona did."] },
    { lvl: "Medium", passage: FLASK, stem: Q("explain how a vacuum flask keeps a drink hot."), choices: ["A vacuum flask keeps a drink hot because heat can't cross the empty space between its walls except as radiation, which a shiny coating reflects back.", "The vacuum flask, which the Scottish scientist James Dewar invented in 1892, first went on sale for use in homes in Germany in 1904.", "A vacuum flask has two walls, and the air between them has been pumped out, leaving a narrow empty space.", "Heat can pass through solids and through air, but it can cross an empty space only in the form of radiation."], answer: 0,
      why: ["It traces the steps: the empty space stops most heat, and the coating turns back the radiation, so the drink stays hot.", "History only: it says nothing about how the flask works.", "It describes the flask's structure but never says how that keeps a drink hot.", "It states the general principle but never connects it to the flask or the drink."] },
    { lvl: "Hard", passage: ROOFS, stem: Q("present the study's finding to an audience unfamiliar with Wrona's research."), choices: ["In a study in southern Spain, researcher Tomasz Wrona found that houses with white roofs stayed about 2.5°C cooler indoors in summer.", "The houses with white roofs averaged 2.5°C cooler indoors, which confirmed what Wrona had hoped to learn about roofs and summer heat.", "Wrona measured the temperatures in all 40 houses every afternoon from June through August, comparing the painted and the unpainted roofs.", "Wrona wanted to learn whether painting the roofs of houses white would lower the temperature inside them during the hot summer months."], answer: 0,
      why: ["It introduces Wrona and the study, then gives the finding.", "\"The houses\" and \"Wrona\" assume readers already know the study, and the notes never say the result \"confirmed what Wrona had hoped\".", "That's the method, not the finding.", "That's the aim, not the finding."] },
    { lvl: "Hard", passage: FEST, stem: Q("present a similarity between the two festivals and a difference in how they light the streets."), choices: ["Both festivals light up a town's streets in winter, but Lantern Walk residents carry homemade paper lanterns, while Candle Night visitors get battery-powered candles.", "The Lantern Walk in Brisa and Candle Night in Oskar Bay are both winter festivals that light up a town's streets after dark.", "The Lantern Walk began in 1952, while Candle Night is much newer, having begun in 2009, more than fifty years later.", "At the Lantern Walk, residents carry paper lanterns that they make themselves, while at Candle Night the town hands out battery-powered candles."], answer: 0,
      why: ["It gives the shared feature (winter festivals that light the streets) and the difference in lighting the goal asks for.", "Similarity only: the goal also asks for a difference in how the streets are lit.", "A difference, but in age, not in how the streets are lit, and there's no similarity.", "The right difference, but the goal also asks for a similarity, and this choice gives none."] }
  ],
  takeaway: "Read the goal first and split it into parts. The right choice meets every part, for the audience named; true facts that miss the goal are wrong, however detailed they are. Read the notes only to settle a tie."
};
