// Chapter: Rhetorical synthesis (Reading and Writing, Unit 2: Expression of Ideas, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site; the library, its town, its architect and the researcher are invented.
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
  minutes: 16,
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
<p>That's why reading the notes carefully first is a trap. You spend a minute learning facts you don't need, and then every choice seems reasonable because every choice is true. Start from the goal and the question becomes a quick checklist.</p>`,
      more: `<p><b>Where you'll meet them.</b> Rhetorical synthesis questions usually come near the end of each Reading and Writing module, after the transition questions. A module typically has several of them. The notes run from about four to six bullets, often about a scientist, an artist, a historical event or a study.</p>
<p><b>Why they're worth getting right.</b> Unlike reading questions, they don't need any interpretation. The goal is stated in plain words, and the answer either does it or doesn't. That makes them some of the most dependable points in the section, if you use the method instead of reading every bullet.</p>`
    },
    {
      id: "goals", title: "The goals you'll see",
      short: "A short list of goal types covers almost every question. Each one tells you exactly what the right sentence must contain.",
      body: `${GOALS}
<p>Underline the key words in the goal. Small words carry the meaning: <i>emphasize</i> means the point should be the main focus of the sentence, not tucked in at the end. <i>Contrast how they live</i> means a difference about living, not any difference. <i>An audience unfamiliar with</i> means the sentence must make sense to a stranger.</p>`,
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
          ["Choice about the finding.", "\"The fertilized field produced 18% more grain.\" This is the finding. ✓"]] }
    },
    {
      id: "audience", title: "Audience goals",
      short: "An unfamiliar audience needs context: what or who the thing is. A familiar audience doesn't.",
      body: `<p>When the goal names an audience <b>unfamiliar</b> with a topic, the right sentence explains it. Look for an identifying phrase: <i>the Hollins Library, a public library in Ashford</i>; <i>Edith Marlowe, an architect</i>. Choices that use \"the studio\", \"the dome\" or a last name alone assume the reader already knows, so they fail.</p>
<p>When the goal names an audience <b>already familiar</b> with something, the reverse holds: the sentence can skip the background and focus on what's new.</p>`,
      trap: { title: "Trap: the true but off-goal choice", html: `<p>The most detailed choice is often wrong. A sentence packed with facts from the notes still fails if it doesn't do what the goal asks. Length and detail are not points in a choice's favor.</p>` }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Half-right choices, goals with two parts, and choices that are true but emphasize the wrong thing.",
      body: `<p><b>Half the goal.</b> \"Contrast the two species\" needs both species. A choice describing only one, even a striking fact, fails.</p>
<p><b>The wrong emphasis.</b> Two choices may contain the same facts in a different order. \"Although X, Y\" emphasizes Y. If the goal is to emphasize X, the choice that ends on Y is wrong.</p>
<p><b>Similar but different goals.</b> \"Present the finding\" and \"explain the significance of the finding\" are different jobs. The second needs a why or a so what.</p>
<p><b>Timing.</b> These look long, but with the goal-first method they take 40 to 60 seconds. Never read every bullet in detail before you look at the goal.</p>`,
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
    { lvl: "Easy", passage: LIB, stem: Q("emphasize how the library has kept up with the times."), choices: ["Although the Hollins Library opened in 1911, it now offers a free recording studio that patrons have booked over 3,000 times.", "The Hollins Library, which architect Edith Marlowe designed, first opened its doors to the public in the town of Ashford in the year 1911.", "The reading room of the Hollins Library is topped by a large glass dome that is 18 meters wide.", "Edith Marlowe designed the Hollins Library, whose reading room has a glass dome that is 18 meters wide."], answer: 0,
      why: ["It pairs the old opening date with a modern addition.", "This gives history but nothing about keeping up with the times.", "This describes the building but shows no change.", "This also describes the original building only."] },
    { lvl: "Medium", passage: LIB, stem: Q("introduce the Hollins Library to an audience unfamiliar with it."), choices: ["The Hollins Library, a public library in Ashford designed by architect Edith Marlowe, opened in 1911.", "In 2022, the studio was added, and since then it has been booked more than 3,000 times.", "Marlowe's glass dome, which stretches 18 meters across, remains the reading room's best-known feature to this day.", "Since 2022, patrons have reserved the free studio more than 3,000 times."], answer: 0,
      why: ["It says what the library is, where it is and when it opened.", "\"The studio\" assumes readers already know about it.", "\"Marlowe\" and \"the reading room\" assume readers know who and what these are.", "This never explains what the library is."] },
    { lvl: "Medium", passage: BEES, stem: Q("emphasize a similarity between the two species."), choices: ["Both the blue orchard bee and the honeybee pollinate apple and cherry trees.", "Blue orchard bees are solitary, while honeybees live in colonies of tens of thousands.", "Each female blue orchard bee builds and stocks a nest of her own.", "Honeybees live in colonies that can include tens of thousands of bees."], answer: 0,
      why: ["It names both species and what they share.", "This is a difference, not a similarity.", "This mentions only one species.", "This mentions only one species."] },
    { lvl: "Hard", passage: BEES, stem: Q("contrast how the two species live."), choices: ["While each female blue orchard bee builds her own nest, honeybees live together in colonies of tens of thousands.", "Blue orchard bees and honeybees both pollinate apple and cherry trees in the spring.", "Blue orchard bees are active for only a few weeks each spring, when apple and cherry trees bloom.", "Like honeybees, blue orchard bees pollinate apple and cherry trees, though blue orchard bees are active for only a few weeks each spring."], answer: 0,
      why: ["It contrasts living alone with living in huge colonies.", "This is a similarity.", "This mentions only one species and isn't about how it lives.", "This leads with a similarity and doesn't contrast how they live."] },
    { lvl: "Easy", passage: ROOFS, stem: Q("state the aim of Wrona's study."), choices: ["Wrona wanted to find out whether white roofs help keep houses cooler indoors in summer.", "Wrona painted the roofs of 20 houses white and left 20 similar roofs unpainted.", "Wrona measured indoor temperatures in 40 houses every afternoon from June through August.", "Houses with white-painted roofs were, on average, 2.5°C cooler indoors than the others."], answer: 0,
      why: ["It states what Wrona set out to learn.", "That's part of the method.", "That's also the method.", "That's the finding."] },
    { lvl: "Medium", passage: ROOFS, stem: Q("describe the methodology of Wrona's study."), choices: ["Wrona painted 20 roofs white, left 20 similar roofs unpainted, and measured indoor heat each afternoon.", "Wrona found that the houses with white roofs were, on average, about 2.5°C cooler indoors during the summer.", "Wrona wanted to learn whether white roofs could lower indoor temperatures during the summer.", "Wrona's study took place in a city in southern Spain, where the summers are long, dry and very hot every year."], answer: 0,
      why: ["It explains what Wrona did and how he measured it.", "That's the finding, not the method.", "That's the aim.", "This gives only the setting, and adds a detail that isn't in the notes."] },
    { lvl: "Hard", passage: ROOFS, stem: Q("present the study's finding to an audience unfamiliar with Wrona's research."), choices: ["In a study in southern Spain, researcher Tomasz Wrona found that houses with white roofs stayed about 2.5°C cooler indoors in summer.", "The houses with white roofs averaged 2.5°C cooler indoors, which confirmed what Wrona had hoped to learn about roofs and summer heat.", "Wrona measured the temperatures in all 40 houses every afternoon from June through August, comparing the painted and the unpainted roofs.", "Wrona wanted to learn whether painting the roofs of houses white would lower the temperature inside them during the hot summer months."], answer: 0,
      why: ["It introduces Wrona and the study, then gives the finding.", "\"The houses\" and \"Wrona\" assume readers already know the study.", "That's the method, not the finding.", "That's the aim, not the finding."] }
  ],
  takeaway: "Read the goal first and split it into parts. The right choice meets every part, for the audience named; true facts that miss the goal are wrong, however detailed they are. Read the notes only to settle a tie."
};
