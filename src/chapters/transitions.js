// Chapter: Transitions (Reading and Writing, Unit 2: Expression of Ideas, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const TQ = "Which choice completes the text with the most logical transition?";

const DIRS = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Direction</th><th scope="col">What idea 2 does</th><th scope="col">Common transitions</th></tr></thead>
<tbody>
<tr><th scope="row">Same way: add</th><td style="text-align:left">Adds another point of the same kind</td><td style="text-align:left">moreover, in addition, furthermore, also, besides</td></tr>
<tr><th scope="row">Same way: example</th><td style="text-align:left">Shows one case of the general idea</td><td style="text-align:left">for example, for instance, specifically</td></tr>
<tr><th scope="row">Same way: restate</th><td style="text-align:left">Says the same idea more plainly</td><td style="text-align:left">in other words, that is, put simply</td></tr>
<tr><th scope="row">Same way: similar</th><td style="text-align:left">Points out something alike</td><td style="text-align:left">similarly, likewise, in the same way</td></tr>
<tr><th scope="row">Same way: stronger or truer</th><td style="text-align:left">Pushes idea 1 further, or swaps a mistaken belief in idea 1 for the facts</td><td style="text-align:left">in fact, indeed, actually</td></tr>
<tr><th scope="row">Turn: contrast</th><td style="text-align:left">Goes against idea 1 or sets up a difference</td><td style="text-align:left">however, by contrast, on the other hand, yet</td></tr>
<tr><th scope="row">Turn: concession</th><td style="text-align:left">Admits a problem, then goes ahead anyway</td><td style="text-align:left">even so, still, nevertheless, nonetheless</td></tr>
<tr><th scope="row">Turn: replacement</th><td style="text-align:left">Says what happened in place of idea 1</td><td style="text-align:left">instead, rather</td></tr>
<tr><th scope="row">Result</th><td style="text-align:left">Is caused by idea 1, or follows from it</td><td style="text-align:left">therefore, as a result, consequently, thus, so</td></tr>
<tr><th scope="row">Time</th><td style="text-align:left">Comes before, after or at the same time</td><td style="text-align:left">then, later, afterward, finally, meanwhile, previously</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Transitions",
  unit: "Reading and Writing · Unit 2: Expression of Ideas · Chapter 1",
  minutes: 24,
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
<p>This is why grammar rules won't help here. <i>As a result</i>, <i>however</i>, <i>for example</i> and <i>similarly</i> can all sit in the same spot with the same comma. The only way to choose is to understand how the two ideas connect.</p>`
    },
    {
      id: "where", title: "Where transitions show up, and where the blank sits",
      short: "Transition questions come near the end of each Reading and Writing module. The blank can start the sentence or sit inside it, and that changes nothing about the link.",
      body: `<p>Each Reading and Writing module groups its questions by type, in the same order every time: words and structure first, then reading and evidence, then grammar, and near the end the <b>expression of ideas</b> questions. Transitions sit there, just after the grammar block and just before the questions built from a student's notes. Expect a few in every module.</p>
<p>The question is always worded the same way: <i>Which choice completes the text with the most logical transition?</i> That's useful. When you see it, switch off the grammar part of your brain. Almost every choice will be a word like <i>however</i> or <i>therefore</i> followed by a comma, and all of them would be correct English. The only thing that decides the answer is how the two ideas connect.</p>
<p><b>Where the blank sits.</b> Often the blank is the first thing in the second sentence. Just as often it is set off by a pair of commas a few words in, typically after the sentence's subject: <i>The axolotl, ____ can regrow a lost leg.</i> That placement tempts you to link the word only to its neighbours. Instead, picture the blank moved to the start: <i>____ the axolotl can regrow a lost leg.</i> Now you can see it joins all of sentence 2 to sentence 1.</p>
<p>One more case: if the blank follows a semicolon, the link is between the two halves of that sentence, and the sentence before it is only background.</p>`,
      lab: { type: "views", title: "Slide the blank to the front",
        intro: "Three texts with the blank in different places. In each, find the two ideas the word really joins.",
        views: [
          { name: "Blank at the start", html: `<p class="ch-tapbox"><span class="ch-hl2">Ticket sales for the spring play were slow during the first week.</span> <b class="ch-blank">However,</b> <span class="ch-hl">the final three shows sold out.</span></p><p>The blank sits right on the seam between the two ideas, so the link is easy to see: a slow start, then sold-out shows. That's a turn.</p>` },
          { name: "Blank mid-sentence", html: `<p class="ch-tapbox"><span class="ch-hl2">Many desert plants survive long droughts in surprising ways.</span> <span class="ch-hl">Some cactus seeds,</span> <b class="ch-blank">for example,</b> <span class="ch-hl">can wait in dry soil for decades before sprouting.</span></p><p>The blank sits after the subject, <i>Some cactus seeds</i>. Don't link it to those three words. Slide it forward: <i>For example, some cactus seeds can wait in dry soil for decades.</i> Sentence 2 is one case of sentence 1's general idea.</p><button class="btn ghost ch-small" type="button" data-reveal>Why not "however"?</button><div class="ch-hide">Nothing in sentence 2 goes against sentence 1. Waiting decades in dry soil is exactly the kind of surprising survival trick sentence 1 promised.</div>` },
          { name: "After a semicolon", html: `<p class="ch-tapbox">The museum opened a new wing last spring. <span class="ch-hl2">Most of its rooms were crowded on opening day;</span> <span class="ch-hl">the room of old maps,</span> <b class="ch-blank">by contrast,</b> <span class="ch-hl">stayed nearly empty.</span></p><p>The blank lives in the second half of the sentence, after the semicolon. It links <i>most rooms were crowded</i> to <i>the map room stayed empty</i>. The first sentence, about the new wing, is only background.</p>` }
        ] }
    },
    {
      id: "directions", title: "The four directions",
      short: "Every transition either keeps going the same way, turns, gives a result, or moves in time.",
      body: `<p>There are dozens of transition words, but they fall into a few families. Learn the families and you don't need to memorize every word.</p>${DIRS}
<p><b>Same way.</b> Idea 2 keeps going in the direction of idea 1. It might add another point (<i>The trail is short. <b>Moreover,</b> it is shaded the whole way.</i>), give an example (<i>Some birds use tools. <b>For instance,</b> certain crows bend twigs into hooks.</i>) or restate it more simply (<i>The plan is revenue-neutral. <b>In other words,</b> it neither raises nor lowers the town's income.</i>).</p>
<p><b>Turn.</b> Idea 2 pushes against idea 1. A plain contrast sets up a difference (<i>Most of the team trained indoors. <b>By contrast,</b> the captain ran outside every day.</i>). A concession admits a problem and carries on (<i>The new road will cost more than planned. <b>Even so,</b> the council still supports it.</i>). A replacement says what happened in place of something (<i>The club didn't cancel the show. <b>Instead,</b> it moved the show indoors.</i>).</p>
<p><b>Result.</b> Idea 2 happens because of idea 1 (<i>The bridge was closed for repairs. <b>Therefore,</b> drivers took the long way around.</i>). Test it with \"because\": <i>drivers took the long way <u>because</u> the bridge was closed</i> makes sense, so a result word fits.</p>
<p><b>Time.</b> Idea 2 comes after, before or at the same moment as idea 1 (<i>The players warmed up. <b>Afterward,</b> the coach announced the lineup.</i>).</p>`,
      labs: [ { type: "choices", title: "One text per family",
        intro: "Try every choice, right and wrong. The feedback says why each link fits the two ideas or doesn't.",
        sets: [
          { name: "Add", stem: `<p>Learning to read music takes patience, because every symbol has to become automatic. <span class="ch-blank">______</span> beginners must train their hands to keep a steady rhythm while their eyes read ahead.</p>`, choices: [
            ["Moreover,", true, "Reading symbols is one hard part; keeping rhythm while reading ahead is a second, separate hard part. A new point on the same side: addition."],
            ["By contrast,", false, "The second idea doesn't go against the first. Both describe what makes learning music hard."],
            ["As a result,", false, "Needing to keep a steady rhythm isn't caused by the symbols becoming automatic. It's simply another demand."]] },
          { name: "Turn", stem: `<p>For years, the tallest tree in the park was thought to be the old oak by the gate. <span class="ch-blank">______</span> a survey with a laser rangefinder found that a pine near the pond stood four meters taller.</p>`, choices: [
            ["Additionally,", false, "The survey doesn't add another point in favor of the oak. It overturns the belief."],
            ["However,", true, "Sentence 1 states a belief; sentence 2 brings evidence against it. That's a turn."],
            ["Therefore,", false, "The belief about the oak didn't cause the survey's result."]] },
          { name: "Result", stem: `<p>A late frost in April killed most of the blossoms in the region's apple orchards. <span class="ch-blank">______</span> the autumn harvest was less than half the usual size.</p>`, choices: [
            ["Nevertheless,", false, "That would mean the harvest was fine anyway. It wasn't."],
            ["For example,", false, "A small harvest isn't one example of a frost. It's what the frost caused."],
            ["Consequently,", true, "No blossoms means no apples: the frost caused the small harvest. Test it with \"because\": the harvest was small because the frost killed the blossoms. ✓"]] },
          { name: "Example or time", stem: `<p>Some birds time their migrations to the weather rather than the calendar. <span class="ch-blank">______</span> certain small songbirds wait on the coast until a cold front brings strong tailwinds before crossing open water.</p>`, choices: [
            ["Specifically,", true, "Sentence 1 states a general pattern; sentence 2 zooms into one group and its exact cue. That's an example."],
            ["In addition,", false, "The songbirds aren't a separate, new point. They are a case of the pattern already stated."],
            ["Meanwhile,", false, "Nothing here is happening at the same time as something else. The second idea illustrates the first."]] }
        ] } ]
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
            ["Turn words: however, yet.", "Step 3: cross out therefore and for example."],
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
          ["Pick the shade.", "Two subjects (most clocks, this clock) that behave differently, and no obstacle being overcome. A plain contrast word fits: \"however\" here, and \"by contrast\" would work just as well. A real question offers only one of them."],
          ["Answer.", "… the one above platform 4, however, was always ten minutes fast."]] },
      labs: [ { type: "choices", title: "Predict, then choose",
        intro: "The choices stay hidden until you name the direction. That's the habit the method builds.",
        sets: [
          { name: "Case 1", stem: `<p>Historians long believed that the town's first newspaper was founded in 1852. <span class="ch-blank">______</span> a copy dated 1847 was recently found inside the wall of an old print shop.</p><p class="note">Gist 1: historians thought 1852. Gist 2: a paper from 1847 turned up.</p>`,
            gate: { q: "Does idea 2 go the same way as idea 1, or push against it?", opts: [["Same way", false, "Look again: an 1847 copy proves the belief about 1852 wrong."], ["Push against", true, "The find contradicts what historians believed. You want a turn word."]] },
            choices: [["Similarly,", false, "Wrong direction. Nothing is alike here."], ["Therefore,", false, "The old belief didn't cause the copy to be found."], ["However,", true, "A belief, then evidence against it: a classic turn."], ["For instance,", false, "The 1847 copy isn't an example of the 1852 belief. It disproves it."]] },
          { name: "Case 2", stem: `<p>The new library has quickly become the busiest building on campus. <span class="ch-blank">______</span> more students pass through its doors each day than through the gym and the dining hall combined.</p><p class="note">Gist 1: library is very busy. Gist 2: it gets more visitors than two other big buildings put together.</p>`,
            gate: { q: "Same way, or push against?", opts: [["Same way", true, "The visitor count backs up \"busiest building\". Now decide which same-way job it does."], ["Push against", false, "Beating the gym and dining hall doesn't contradict a busy library. It supports it."]] },
            choices: [["Consequently,", false, "Being the busiest building doesn't cause the visitor count. The count is the proof that it's busiest, so this is emphasis, not result."], ["Indeed,", true, "Sentence 2 confirms sentence 1 with a striking comparison. That's emphasis."], ["Nevertheless,", false, "Wrong direction."], ["Likewise,", false, "\"Likewise\" needs a second subject doing something similar. There is only one library."]] },
          { name: "Case 3", stem: `<p>Most kinds of coral lose their color and begin to die when sea temperatures stay high for a few weeks. One coral found in a warm, shallow bay, <span class="ch-blank">______</span> keeps its color through summers that would bleach its neighbors.</p><p class="note">Slide the blank forward: "____ one coral found in a warm bay keeps its color."</p>`,
            gate: { q: "Same way, or push against?", opts: [["Same way", false, "Most corals die in heat; this one doesn't. That's a difference."], ["Push against", true, "Two subjects, opposite results. You want a contrast word."]] },
            choices: [["by contrast,", true, "Two subjects compared side by side, with different results: contrast."], ["for example,", false, "This coral is the exception, not an example of the rule."], ["similarly,", false, "Twin with \"likewise\", and both point the wrong way."], ["likewise,", false, "Means the same as \"similarly\". Two choices with one meaning can't both be right, so both go."]] }
        ] } ]
    },
    {
      id: "close", title: "Close calls inside a direction",
      short: "Once you know the direction, these pairs decide the hard questions.",
      body: `<ul>
<li><b>However vs even so.</b> <i>However</i> sets two ideas against each other. <i>Even so</i> (and <i>still</i>, <i>nevertheless</i>) first admits something that should have stopped the second idea, then says the second idea happened anyway. <i>The hike was long. <b>Even so,</b> the children enjoyed it</i> works because a long hike could have spoiled the day.</li>
<li><b>For example vs moreover.</b> <i>For example</i> gives one case of the idea just stated. <i>Moreover</i> adds a <b>new</b> point. If sentence 2 is an instance of sentence 1, it's an example; if it's a separate reason, it's an addition.</li>
<li><b>In fact vs moreover.</b> <i>In fact</i> makes the first idea stronger or more exact: <i>The café is popular. <b>In fact,</b> it sells out of pastries by nine every morning.</i></li>
<li><b>In fact as a correction.</b> <i>In fact</i> (or <i>actually</i>) can also replace a popular belief with the truth: <i>Many people think bulls charge at the colour red. <b>In fact,</b> bulls react to the cape's movement, not its colour.</i> Spot it by the setup: sentence 1 reports what people assume, and sentence 2 gives what is really so.</li>
<li><b>Instead vs however.</b> <i>Instead</i> needs something that didn't happen, then what happened in its place. <i>The team didn't fly. <b>Instead,</b> it took the overnight train.</i></li>
<li><b>Similarly vs in contrast.</b> These are opposites, so look at what the two subjects actually do. Same behavior: <i>similarly</i>. Different behavior: <i>in contrast</i>.</li>
<li><b>Meanwhile.</b> Two things happening at the same time, often in different places: <i>The chefs prepared the meal. <b>Meanwhile,</b> the servers set the tables.</i></li>
</ul>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Family</th><th scope="col">Words</th><th scope="col">Look for this in the text</th></tr></thead><tbody>
<tr><th scope="row">Same way: one more reason</th><td style="text-align:left">moreover, furthermore</td><td style="text-align:left">A second point that could stand alone and backs the same side</td></tr>
<tr><th scope="row">Same way: zoom in</th><td style="text-align:left">specifically, for instance</td><td style="text-align:left">Sentence 2 sits inside sentence 1: a number, a single case, a detail</td></tr>
<tr><th scope="row">Same way: push harder</th><td style="text-align:left">indeed, in fact</td><td style="text-align:left">Sentence 2 backs sentence 1 more strongly, or sets a wrong belief straight</td></tr>
<tr><th scope="row">Cause</th><td style="text-align:left">therefore, consequently</td><td style="text-align:left">\"Because\" fits between them: idea 2 happens or is true because of idea 1</td></tr>
<tr><th scope="row">Turn: in general</th><td style="text-align:left">however</td><td style="text-align:left">Idea 2 cuts against what idea 1 led you to expect</td></tr>
<tr><th scope="row">Turn: two things side by side</th><td style="text-align:left">in contrast, conversely</td><td style="text-align:left">Two subjects, groups or moments that behave differently</td></tr>
<tr><th scope="row">Turn: despite a setback</th><td style="text-align:left">nevertheless, even so</td><td style="text-align:left">Idea 1 names a setback; idea 2 happens regardless</td></tr>
</tbody></table></div>
<p>The hardest questions leave you with two or three choices from the same family. Then use the last column: is there a second subject for <i>in contrast</i>? A setback for <i>nevertheless</i>? A true cause for <i>therefore</i>? A separate point for <i>moreover</i>?</p>`,
      trap: { title: "Trap: the twin choices", html: `<p>If two choices mean the same thing, like <i>therefore</i> and <i>consequently</i>, <i>similarly</i> and <i>likewise</i>, or <i>moreover</i> and <i>furthermore</i>, they can't both be right, and the test has only one answer. So both are wrong. Cross them out together.</p>` },
      labs: [ { type: "choices", title: "Same direction, different job",
        intro: "Each pair below points the same way. The text decides which job is needed.",
        sets: [
          { name: "Two subjects", stem: `<p>In the school garden, the bed watered by hand produced 12 kilograms of beans. <span class="ch-blank">______</span> the bed on the drip line, planted the same week, produced 19 kilograms.</p>`, choices: [["In contrast,", true, "Two beds, measured the same way, with different results: a side-by-side difference."], ["Nevertheless,", false, "There's no setback being overcome. The drip-line bed isn't doing well despite the other bed's harvest."]] },
          { name: "Obstacle", stem: `<p>Thick fog held the ferry in port for two hours past its departure time. <span class="ch-blank">______</span> it docked at the island before the festival's opening parade began.</p>`, choices: [["In contrast,", false, "There's only one ferry here, so there's nothing to set side by side."], ["Nevertheless,", true, "A two-hour delay is a setback; arriving in time anyway is a concession."]] },
          { name: "Real cause", stem: `<p>The well had been pumped faster than rain could refill it for ten straight summers. <span class="ch-blank">______</span> it ran dry in the middle of the eleventh.</p>`, choices: [["Consequently,", true, "Years of over-pumping caused the well to run dry."], ["In fact,", false, "\"In fact\" would just restate the over-pumping more strongly. Running dry is a new event caused by it."]] },
          { name: "Stronger", stem: `<p>Night nurses on the ward handle a heavy workload. <span class="ch-blank">______</span> a single nurse may look after twelve patients on a busy shift.</p>`, choices: [["Therefore,", false, "The heavy workload doesn't cause the twelve patients; the twelve patients are the heavy workload."], ["Indeed,", true, "Sentence 2 confirms sentence 1 with a striking detail: emphasis."]] },
          { name: "New point", stem: `<p>Planting trees along city streets cools the pavement on hot days. <span class="ch-blank">______</span> the trees soak up rainwater that would otherwise flood the drains.</p>`, choices: [["Moreover,", true, "Cooling is one benefit, soaking up rain is a second, separate one: one more reason."], ["Specifically,", false, "Soaking up rain isn't a detail of how trees cool the pavement. It's a different benefit."]] },
          { name: "Detail", stem: `<p>Planting trees along city streets cools the pavement on hot days. <span class="ch-blank">______</span> shaded asphalt can stay up to 15 degrees cooler than asphalt in full sun.</p>`, choices: [["Moreover,", false, "This isn't a new benefit; it measures the cooling already mentioned."], ["Specifically,", true, "Sentence 2 zooms into sentence 1 with an exact number: a detail."]] }
        ] } ]
    },
    {
      id: "traps", title: "How the SAT makes it harder",
      short: "Long sentences, links to the wrong idea, and choices that sound impressive but point the wrong way.",
      body: `<p><b>The impressive word.</b> <i>Furthermore</i> and <i>consequently</i> sound academic, so they feel right in a formal passage. Ignore how a word sounds and check its direction.</p>
<p><b>The wrong pair of ideas.</b> In a three-sentence text, the blank links the sentence it's in to the one just before it, unless it sits after a semicolon inside the sentence. Don't connect it to the first sentence because that's the one you remember best.</p>
<p><b>The hidden turn.</b> Sometimes the turn is quiet. <i>The first study found no effect. A larger study ___ found a clear one.</i> No word like \"but\" appears, yet the second result goes against the first, so a turn word fits.</p>
<p><b>Joining words that break the sentence.</b> Once in a while a choice is a word such as <i>so</i>, <i>while</i> or <i>whereas</i>, which joins two clauses inside one sentence. Put <i>While</i> at the start of a new sentence and the sentence is left unfinished, so a choice like that can sometimes go on grammar alone, before you even think about meaning.</p>
<p><b>Timing.</b> These questions are among the fastest on the test. With the method, aim for about 30 to 45 seconds each, and spend the time you save on the longer reading questions.</p>
<p><b>Your routine, in three moves.</b></p><ul>
<li><b>Find the pair.</b> Locate the two ideas the blank joins. Mid-sentence blank: move it to the front. After a semicolon: use the two halves of that sentence.</li>
<li><b>Name it without the choices.</b> Use an everyday word (also, but, so, then) before you read any options.</li>
<li><b>Narrow it.</b> Strike every choice going the other way and any two that mean the same; if two different words survive, ask what each one needs the text to contain.</li>
</ul>`,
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
    { lvl: "Medium", passage: "<p>A camel's hump is often described as a storage tank for water that lets the animal cross deserts without drinking. ______ the hump holds fat, which the camel's body breaks down for energy when food is scarce.</p>", stem: TQ, choices: ["In fact,", "Similarly,", "For example,", "As a result,"], answer: 0,
      why: ["Sentence 1 gives a popular belief; sentence 2 replaces it with the truth (fat, not water). \"In fact\" brings in the correction.", "Fat for energy isn't similar to a water tank; it overturns that idea.", "Holding fat isn't an example of storing water; it contradicts it.", "The popular description didn't cause the hump to hold fat."] },
    { lvl: "Hard", passage: "<p>The proposed bus route would add about six minutes to the average rider's commute. ______ city planners expect ridership to rise, because the new route would link two neighborhoods that currently have no direct service.</p>", stem: TQ, choices: ["Even so,", "Therefore,", "In other words,", "Similarly,"], answer: 0,
      why: ["The text admits a cost, then says planners expect success anyway: concession.", "A longer commute wouldn't cause ridership to rise.", "The second sentence doesn't restate the first.", "The two ideas aren't alike."] },
    { lvl: "Hard", passage: "<p>Early surveys suggested that only a few hundred of the rare orchids remained in the valley. A more careful count last spring showed that the orchids were not merely holding on; ______ they had spread to three hillsides where the plant had never been recorded.</p>", stem: TQ, choices: ["in fact,", "however,", "meanwhile,", "as a result,"], answer: 0,
      why: ["\"Not merely holding on\" is pushed further: they had actually spread. \"In fact\" makes the idea stronger.", "Spreading doesn't go against \"not merely holding on\"; it backs it up.", "Nothing describes two things happening at the same time.", "Spreading isn't caused by \"not merely holding on\"; it's what that phrase means."] }
  ],
  takeaway: "Transition questions test logic, not grammar. Hide the choices, say the link in plain words, pick the direction (same way, turn, result or time), then the exact shade. Rule out twin choices together, and check which two ideas the blank really sits between."
};
