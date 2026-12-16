// Chapter: Transitions (Reading and Writing, Unit 2: Expression of Ideas, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const TQ = "Which choice completes the text with the most logical transition?";

const DIRS = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Direction</th><th scope="col">What idea 2 does</th><th scope="col">Common transitions</th></tr></thead>
<tbody>
<tr><th scope="row">Same way: add</th><td style="text-align:left">Adds another point of the same kind</td><td style="text-align:left">moreover, in addition, furthermore, also, besides</td></tr>
<tr><th scope="row">Same way: example</th><td style="text-align:left">Shows one case of the general idea</td><td style="text-align:left">for example, for instance, specifically</td></tr>
<tr><th scope="row">Same way: restate</th><td style="text-align:left">Says the same idea more plainly</td><td style="text-align:left">in other words, that is, put simply</td></tr>
<tr><th scope="row">Same way: similar</th><td style="text-align:left">Points out something alike</td><td style="text-align:left">similarly, likewise, in the same way</td></tr>
<tr><th scope="row">Same way: stronger</th><td style="text-align:left">Pushes the idea further or corrects an understatement</td><td style="text-align:left">in fact, indeed, even</td></tr>
<tr><th scope="row">Turn: contrast</th><td style="text-align:left">Goes against idea 1 or sets up a difference</td><td style="text-align:left">however, by contrast, on the other hand, yet</td></tr>
<tr><th scope="row">Turn: concession</th><td style="text-align:left">Admits a problem, then goes ahead anyway</td><td style="text-align:left">even so, still, nevertheless, nonetheless</td></tr>
<tr><th scope="row">Turn: replacement</th><td style="text-align:left">Says what happened in place of idea 1</td><td style="text-align:left">instead, rather</td></tr>
<tr><th scope="row">Result</th><td style="text-align:left">Is caused by idea 1, or follows from it</td><td style="text-align:left">therefore, as a result, consequently, thus, so</td></tr>
<tr><th scope="row">Time</th><td style="text-align:left">Comes before, after or at the same time</td><td style="text-align:left">then, later, afterward, finally, meanwhile, previously</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Transitions",
  unit: "Reading and Writing · Unit 2: Expression of Ideas · Chapter 1",
  minutes: 18,
  lesson: "transitions",
  next: ["rhetorical-synthesis", "Rhetorical synthesis"],
  intro: "This is the full chapter: what transition questions really test, the handful of relationships every transition belongs to, a method you can use on every question, and the close calls that separate a good score from a great one. Short on time? The quick lesson covers the core in 10 minutes.",
  inShort: [
    "A transition shows how two ideas are connected. All four choices are usually grammatical, so the question is about logic, not grammar.",
    "Hide the choices. Read the sentence before the blank and the full sentence with the blank, then say the relationship in plain words.",
    "Every transition goes one of four ways: the same way, a turn, a result, or a time step. Pick the direction first, then the exact word.",
    "If two choices mean the same thing, neither can be the answer. That one rule often cuts the choices to two."
  ],
  keys: [
    { big: "Logic, not grammar", t: "What is tested", d: "Every choice fits the sentence. Only one fits the meaning." },
    { big: "Cover the choices", t: "Predict first", d: "Name the relationship before you look, or the choices will talk you into one." },
    { big: "4 directions", t: "Same way, turn, result, time", d: "Find the direction, then the exact shade inside it." }
  ],
  sections: [
    {
      id: "why", title: "What a transition really does",
      short: "A transition is a signpost. It tells the reader what kind of idea is coming next before they read it.",
      body: `<p>Read these two sentences: <i>The museum lowered its ticket prices. Attendance doubled.</i> You can guess they're related, but the reader has to work it out. Now add a transition: <i>The museum lowered its ticket prices. <b>As a result,</b> attendance doubled.</i> The two words tell you, before you reach the second idea, that it was caused by the first.</p>
<p>Change the transition and the meaning changes: <i>The museum lowered its ticket prices. <b>However,</b> attendance doubled.</i> Now the writer is telling you the doubling was surprising, as if cheaper tickets should have hurt attendance. That reads as nonsense, and that is exactly what the SAT is checking: whether the signpost points the same way as the ideas.</p>
<p>This is why grammar rules won't help here. <i>As a result</i>, <i>however</i>, <i>for example</i> and <i>similarly</i> can all sit in the same spot with the same comma. The only way to choose is to understand how the two ideas connect.</p>`,
      more: `<p><b>Where the blank sits.</b> Most blanks start a sentence, so the link is between the previous sentence and this one. Some blanks sit in the middle of a sentence, after a semicolon or between commas. Then the link is between the part of the sentence before the blank and the part after it, and the earlier sentences are just background. Always check which two ideas the blank sits between.</p>`
    },
    {
      id: "directions", title: "The four directions",
      short: "Every transition either keeps going the same way, turns, gives a result, or moves in time.",
      body: `<p>There are dozens of transition words, but they fall into a few families. Learn the families and you don't need to memorize every word.</p>${DIRS}
<p><b>Same way.</b> Idea 2 keeps going in the direction of idea 1. It might add another point (<i>The trail is short. <b>Moreover,</b> it is shaded the whole way.</i>), give an example (<i>Some birds use tools. <b>For instance,</b> certain crows bend twigs into hooks.</i>) or restate it more simply (<i>The plan is revenue-neutral. <b>In other words,</b> it neither raises nor lowers the town's income.</i>).</p>
<p><b>Turn.</b> Idea 2 pushes against idea 1. A plain contrast sets up a difference (<i>Most of the team trained indoors. <b>By contrast,</b> the captain ran outside every day.</i>). A concession admits a problem and carries on (<i>The new road will cost more than planned. <b>Even so,</b> the council still supports it.</i>). A replacement says what happened in place of something (<i>The club didn't cancel the show. <b>Instead,</b> it moved the show indoors.</i>).</p>
<p><b>Result.</b> Idea 2 happens because of idea 1 (<i>The bridge was closed for repairs. <b>Therefore,</b> drivers took the long way around.</i>). Test it with \"because\": <i>drivers took the long way <u>because</u> the bridge was closed</i> makes sense, so a result word fits.</p>
<p><b>Time.</b> Idea 2 comes after, before or at the same moment as idea 1 (<i>The players warmed up. <b>Afterward,</b> the coach announced the lineup.</i>).</p>`
    },
    {
      id: "method", title: "The three-step method",
      short: "1. Hide the choices and read the two ideas. 2. Say the link in plain words. 3. Match the direction, then the exact shade.",
      body: `<p><b>Step 1: Read without the choices.</b> Read the sentence before the blank and the whole sentence that has the blank. If the choices are visible, your brain starts testing each one and every one sounds a little bit right.</p>
<p><b>Step 2: Say the link in plain words.</b> Use a simple phrase like \"but\", \"so\", \"also\", \"for example\" or \"after that\". You don't need the fancy word yet, just the direction.</p>
<p><b>Step 3: Match and eliminate.</b> Cross out every choice going the wrong direction. If two choices are left, look at the exact shade: is it a plain contrast or a concession? An example or an addition?</p>`,
      lab: { type: "steps", title: "Method walkthrough",
        intro: "Step through each text. Name the link before you look at the answer.",
        sets: [
          { name: "Result", steps: [
            ["The river flooded the only road into the village. ___ supplies had to arrive by boat.", "Step 1: read both ideas, no choices."],
            ["Plain words: the road flooded, so supplies came by boat.", "Step 2: the word \"so\" works, which means a result."],
            ["Result words: therefore, as a result, consequently.", "Step 3: cross out however, for example, similarly."],
            ["As a result, supplies had to arrive by boat.", "Check with \"because\": supplies came by boat because the road flooded. ✓"]] },
          { name: "Contrast", steps: [
            ["Everyone expected the exam to be long and difficult. ___ most students finished it early.", "Step 1: read both ideas."],
            ["Plain words: they expected it to be hard, but most finished early.", "Step 2: \"but\" works, so it's a turn."],
            ["Turn words: however, yet, instead.", "Step 3: cross out therefore and for example."],
            ["However, most students finished it early.", "The second idea goes against what was expected."]] },
          { name: "Example", steps: [
            ["Several cities have turned old rail lines into parks. ___ a disused elevated track in one city now carries gardens and walking paths.", "Step 1: read both ideas."],
            ["Plain words: here's one of those cities.", "Step 2: \"for example\" works, so it's an example."],
            ["Example words: for example, for instance, specifically.", "Step 3: cross out moreover (that would add a different point)."],
            ["For instance, a disused elevated track ... now carries gardens.", "The second sentence is one case of the first."]] }
        ] },
      worked: { title: "Worked example: the mid-sentence blank",
        stem: "Most clocks in the station ran on time; the one above platform 4, ______ was always ten minutes fast.",
        steps: [
          ["Find the two ideas.", "The blank is inside the second half of the sentence. The two ideas are \"most clocks ran on time\" and \"this one was ten minutes fast\"."],
          ["Say the link.", "Most were right, but this one was wrong: a turn."],
          ["Pick the shade.", "This is a plain difference, not a problem being admitted. \"However\" fits."],
          ["Answer.", "… the one above platform 4, however, was always ten minutes fast."]] }
    },
    {
      id: "close", title: "Close calls inside a direction",
      short: "Once you know the direction, these pairs decide the hard questions.",
      body: `<ul>
<li><b>However vs even so.</b> <i>However</i> sets two ideas against each other. <i>Even so</i> (and <i>still</i>, <i>nevertheless</i>) first admits something that should have stopped the second idea, then says the second idea happened anyway. <i>The hike was long. <b>Even so,</b> the children enjoyed it</i> works because a long hike could have spoiled the day.</li>
<li><b>For example vs moreover.</b> <i>For example</i> gives one case of the idea just stated. <i>Moreover</i> adds a <b>new</b> point. If sentence 2 is an instance of sentence 1, it's an example; if it's a separate reason, it's an addition.</li>
<li><b>In fact vs moreover.</b> <i>In fact</i> makes the first idea stronger or more exact: <i>The café is popular. <b>In fact,</b> it sells out of pastries by nine every morning.</i></li>
<li><b>Instead vs however.</b> <i>Instead</i> needs something that didn't happen, then what happened in its place. <i>The team didn't fly. <b>Instead,</b> it took the overnight train.</i></li>
<li><b>Similarly vs in contrast.</b> These are opposites, so look at what the two subjects actually do. Same behavior: <i>similarly</i>. Different behavior: <i>in contrast</i>.</li>
<li><b>Meanwhile.</b> Two things happening at the same time, often in different places: <i>The chefs prepared the meal. <b>Meanwhile,</b> the servers set the tables.</i></li>
</ul>`,
      trap: { title: "Trap: the twin choices", html: `<p>If two choices mean the same thing, like <i>therefore</i> and <i>consequently</i>, or <i>however</i> and <i>by contrast</i> when two things are compared, they can't both be right, and the test only has one answer. So both are wrong. Cross them out together.</p>` }
    },
    {
      id: "traps", title: "How the SAT makes it harder",
      short: "Long sentences, links to the wrong idea, and choices that sound impressive but point the wrong way.",
      body: `<p><b>The impressive word.</b> <i>Furthermore</i> and <i>consequently</i> sound academic, so they feel right in a formal passage. Ignore how a word sounds and check its direction.</p>
<p><b>The wrong pair of ideas.</b> In a three-sentence text, the blank links the sentence it's in to the one just before it, unless it sits mid-sentence. Don't connect it to the first sentence because that's the one you remember best.</p>
<p><b>The hidden turn.</b> Sometimes the turn is quiet. <i>The first study found no effect. A larger study ___ found a clear one.</i> No word like \"but\" appears, yet the second result goes against the first, so a turn word fits.</p>
<p><b>Timing.</b> These questions are among the fastest on the test. With the method, aim for about 30 to 45 seconds each, and spend the time you save on the longer reading questions.</p>`,
      worked: { title: "Worked example: result or example?",
        stem: "Honeybees can learn to recognize individual human faces. ______ bees in one study learned to fly toward a photo of a particular person to get a sugar reward.",
        steps: [
          ["Read both ideas.", "Idea 1: bees can recognize faces. Idea 2: in one study, bees learned to pick out a person's photo."],
          ["Say the link.", "Idea 2 is evidence for idea 1, one case that shows it: \"for example\"."],
          ["Check the tempting choice.", "\"Therefore\" would mean recognizing faces caused the study's result. The study shows the ability; it isn't caused by it."],
          ["Answer.", "For example, bees in one study learned to fly toward a photo …"]] }
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Ostriches are the largest living birds, and their small wings cannot lift their heavy bodies off the ground. ______ ostriches can run at speeds of up to 70 kilometers per hour, faster than any other bird on land.</p>", stem: TQ, choices: ["However,", "Therefore,", "For example,", "Similarly,"], answer: 0,
      why: ["Not flying, but running fast: the second idea turns against the first.", "Fast running isn't caused by being unable to fly.", "Running fast isn't an example of being unable to fly.", "The two ideas aren't alike."] },
    { lvl: "Easy", passage: "<p>Early Saturday morning, both of the bakery's ovens stopped working, and the repair technician could not arrive until Monday. ______ the bakery sold no bread that weekend.</p>", stem: TQ, choices: ["As a result,", "In contrast,", "For instance,", "Nevertheless,"], answer: 0,
      why: ["The broken ovens caused the bakery to sell no bread.", "Selling no bread doesn't contrast with broken ovens.", "It's not an example of the ovens breaking.", "\"Nevertheless\" would mean the bakery sold bread anyway."] },
    { lvl: "Easy", passage: "<p>The orchestra's first concert of the season opened with a short piece by a living composer. ______ the musicians played a symphony written more than two hundred years ago.</p>", stem: TQ, choices: ["Afterward,", "In other words,", "For example,", "Consequently,"], answer: 0,
      why: ["One piece came first and the symphony came next: a time step.", "The symphony doesn't restate the short piece.", "The symphony isn't an example of the short piece.", "The first piece didn't cause the second."] },
    { lvl: "Medium", passage: "<p>Some animals change their appearance with the seasons, which helps them stay hidden from predators. The snowshoe hare of North America, ______ grows a white coat each winter, when the ground is covered in snow, and a brown coat each summer.</p>", stem: TQ, choices: ["for example,", "however,", "in contrast,", "nonetheless,"], answer: 0,
      why: ["The snowshoe hare is one animal that changes with the seasons: an example.", "Nothing here goes against the first idea.", "The hare does the same thing, not something different.", "There's no problem being admitted and then set aside."] },
    { lvl: "Medium", passage: "<p>Novelist Priya Raman spent eleven years writing her first book, revising each chapter dozens of times. ______ she finished the sequel in just eighteen months, drafting most of it during a single winter.</p>", stem: TQ, choices: ["By contrast,", "Likewise,", "Consequently,", "In addition,"], answer: 0,
      why: ["Eleven years versus eighteen months: a contrast.", "The two writing times aren't alike.", "Spending eleven years on one book didn't cause a fast sequel.", "The sequel's speed doesn't add a new point; it differs from the first."] },
    { lvl: "Medium", passage: "<p>The town council had planned to tear down the old train depot to make room for a parking lot. ______ after hearing from residents, it voted to restore the building as a public market.</p>", stem: TQ, choices: ["Instead,", "Similarly,", "For instance,", "In other words,"], answer: 0,
      why: ["The plan didn't happen; something else happened in its place.", "Restoring isn't similar to tearing down.", "Restoring isn't an example of the plan.", "The second idea doesn't restate the first."] },
    { lvl: "Hard", passage: "<p>The proposed bus route would add about six minutes to the average rider's commute. ______ city planners expect ridership to rise, because the new route would link two neighborhoods that currently have no direct service.</p>", stem: TQ, choices: ["Even so,", "Therefore,", "In other words,", "Similarly,"], answer: 0,
      why: ["The text admits a cost, then says planners expect success anyway: concession.", "A longer commute wouldn't cause ridership to rise.", "The second sentence doesn't restate the first.", "The two ideas aren't alike."] },
    { lvl: "Hard", passage: "<p>Early surveys suggested that only a few hundred of the rare orchids remained in the valley. A more careful count last spring showed that the orchids were not merely holding on; ______ they had spread to three hillsides where the plant had never been recorded.</p>", stem: TQ, choices: ["in fact,", "however,", "meanwhile,", "as a result,"], answer: 0,
      why: ["\"Not merely holding on\" is pushed further: they had actually spread. \"In fact\" makes the idea stronger.", "Spreading doesn't go against \"not merely holding on\"; it backs it up.", "Nothing describes two things happening at the same time.", "Spreading isn't caused by \"not merely holding on\"; it's what that phrase means."] }
  ],
  takeaway: "Transition questions test logic, not grammar. Hide the choices, say the link in plain words, pick the direction (same way, turn, result or time), then the exact shade. Rule out twin choices together, and check which two ideas the blank really sits between."
};
