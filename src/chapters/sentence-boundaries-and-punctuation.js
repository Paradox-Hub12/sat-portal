// Chapter: Sentence boundaries and punctuation (Reading and Writing, Unit 1: Standard English Conventions, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const SE = "Which choice completes the text so that it conforms to the conventions of Standard English?";

const WAYS = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Way to join two sentences</th><th scope="col">Example</th><th scope="col">OK?</th></tr></thead>
<tbody>
<tr><th scope="row">Period</th><td style="text-align:left">The bell rang. The students left.</td><td>✓</td></tr>
<tr><th scope="row">Semicolon</th><td style="text-align:left">The bell rang; the students left.</td><td>✓</td></tr>
<tr><th scope="row">Comma + and, but, or, nor, for, so, yet</th><td style="text-align:left">The bell rang, so the students left.</td><td>✓</td></tr>
<tr><th scope="row">Colon (2nd explains 1st)</th><td style="text-align:left">The room emptied fast: the bell had rung.</td><td>✓</td></tr>
<tr><th scope="row">Comma alone</th><td style="text-align:left">The bell rang, the students left.</td><td>✗ splice</td></tr>
<tr><th scope="row">Nothing</th><td style="text-align:left">The bell rang the students left.</td><td>✗ run-on</td></tr>
<tr><th scope="row">Comma + however</th><td style="text-align:left">The bell rang, however, the students stayed.</td><td>✗ splice</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Sentence boundaries and punctuation",
  unit: "Reading and Writing · Unit 1: Standard English Conventions · Chapter 1",
  minutes: 22,
  lesson: "boundaries",
  next: ["subject-verb-agreement-and-tense", "Subject-verb agreement and verb tense"],
  intro: "This is the full chapter: what a sentence boundary is, every legal way to join or split ideas, how colons, dashes and commas really work, and the tricks the SAT uses to hide a comma splice. Boundary questions are the most common grammar questions on the test, so this chapter pays off more than any other in the unit.",
  inShort: [
    "Almost every boundary question comes down to one test: cover the blank and ask whether each side could stand alone as a sentence.",
    "Two complete sentences can be joined by a period, a semicolon, a comma plus and/but/or/nor/for/so/yet, or a colon when the second explains the first. A comma alone is an error.",
    "Words like however, therefore and for example don't join sentences. Between two sentences they need a semicolon or period in front.",
    "A colon or a single dash must follow a complete sentence. Extra information needs matching marks on both sides."
  ],
  keys: [
    { big: "Can it stand alone?", t: "The one test", d: "Check the words on each side of the blank separately." },
    { big: ". ; , + and", t: "Legal joins", d: "Period, semicolon, or comma plus a joining word." },
    { big: ", … ,", t: "Matching pairs", d: "Extra information opens and closes with the same mark." }
  ],
  sections: [
    {
      id: "why", title: "What a sentence boundary is",
      short: "A boundary is the point where one complete thought ends and the next begins. Punctuation has to mark it correctly.",
      body: `<p>A complete sentence (also called an <b>independent clause</b>) has a subject, a main verb and a finished thought: <i>The orchestra tuned up.</i> When you put two of these side by side, the reader needs a signal that one thought has ended and another is starting. That signal is the boundary.</p>
<p>Get it wrong in one direction and you have a <b>run-on</b> or <b>comma splice</b>: two sentences crammed together with nothing, or only a comma, between them. Get it wrong in the other direction and you have a <b>fragment</b>: a piece of a sentence cut off and left standing alone, like <i>Because the hall was cold.</i></p>
<p>The SAT tests this constantly because it's easy to write a question where all four choices look reasonable at a glance. The good news is that one habit solves most of them: <b>cover the blank and read each side on its own.</b> If a side could be its own sentence, say \"complete\". If it couldn't, say \"incomplete\". Then the rules below tell you which punctuation fits.</p>
<p><b>Read the structure, not the rhythm.</b> Many students drop a comma wherever their voice would slow down. The SAT doesn't care about pauses; it cares what kind of word group sits on each side of the mark. Split the sentence at the blank, size up each half on its own, and the marks fall into three groups by what they allow:</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Group</th><th scope="col">Marks</th><th scope="col">Left side</th><th scope="col">Right side</th></tr></thead><tbody>
<tr><th scope="row">Separate two sentences</th><td>. &nbsp; ; &nbsp; , + and / but / so…</td><td>Complete</td><td>Complete</td></tr>
<tr><th scope="row">Introduce what follows</th><td>: &nbsp; — (one dash)</td><td>Complete</td><td>Anything that explains or lists</td></tr>
<tr><th scope="row">Attach a part</th><td>, (comma alone) &nbsp; or nothing</td><td>Anything</td><td>Anything, but never complete + complete</td></tr>
</tbody></table></div>
<p>A question mark or an exclamation point also ends a sentence, so it belongs in the first group, but SAT boundary questions almost always use periods and semicolons.</p>
<p>Adding a word like <i>when</i>, <i>because</i> or <i>until</i> to the front of a complete sentence makes it incomplete: <i>The kettle boils</i> is a sentence; <i>Until the kettle boils</i> is waiting for the rest.</p>`,
      more: `<p><b>Why a comma isn't strong enough.</b> Commas have lots of jobs: separating items in a list, setting off extra information, following an introduction. Because a comma is so common, it can't tell the reader \"a whole new sentence starts here\". Periods and semicolons only ever do that job, so they can. A comma can join two sentences only with help from a joining word like <i>and</i> or <i>but</i>.</p>`,
      labs: [ { type: "sort", title: "Complete or incomplete?",
        intro: "Could each group of words stand alone as a sentence?", bins: ["Complete", "Incomplete"],
        items: [
          ["The divers mapped the sunken harbor wall", 0, "Subject (divers), verb (mapped), finished thought."],
          ["Until the divers mapped the sunken harbor wall", 1, "\"Until\" makes it wait for a main clause."],
          ["To finish the mural before the fair", 1, "No subject and no main verb: \"to finish\" isn't a main verb."],
          ["Most of the samples, however, were too damaged to test", 0, "\"However\" is an interrupter; remove it and the sentence still stands."],
          ["Which surprised everyone in the lab", 1, "A \"which\" clause must attach to something before it."],
          ["Rising slowly over the hills", 1, "A description with no subject doing a main verb."],
          ["Few people expected the result", 0, "Subject (people), verb (expected), finished thought."],
          ["The town's oldest bridge, built in 1840 and repaired twice since", 1, "A long subject with a description, but no main verb for the bridge."]
        ], end: "Once you can sort these quickly, every boundary question becomes: which group of marks fits?" } ]
    },
    {
      id: "join", title: "Joining two complete sentences",
      short: "Period, semicolon, comma plus a joining word, or a colon when the second part explains the first.",
      body: `<p>When both sides of the blank are complete, you have four standard options (a single dash can also do a colon's job) and several wrong ones:</p>${WAYS}
<p>The seven joining words, often remembered as <b>FANBOYS</b> (for, and, nor, but, or, yet, so), are the only words that can join two sentences with just a comma. Everything else that sounds like a joining word (<i>however, therefore, moreover, meanwhile, for example, as a result, then</i>) is really an adverb. It can move around inside a sentence, so it can't hold two sentences together. Between two sentences it needs a semicolon or a period before it, and usually a comma after it.</p>
<p><b>Pick the joining word by direction.</b> <i>And</i> and <i>so</i> keep going the same way (more of the same, or a result); <i>but</i> and <i>yet</i> turn against what came before. <i>The bakery opened early, so the line was short</i> follows; <i>The bakery opened early, yet the line was long</i> surprises.</p>
<p><b>Not every \", and\" joins two sentences.</b> In <i>The club sells pies, rents bikes, and runs a small library</i>, the comma before <i>and</i> only separates the last item of a list. Nothing after it could stand alone.</p>
<p><b>However inside one sentence.</b> When <i>however</i> interrupts a single sentence instead of sitting between two, it takes a comma on both sides: <i>The plan, however, still needs funding.</i> That's correct, because neither \"The plan\" nor \"still needs funding\" is a sentence by itself.</p>
<p>A period and a semicolon do the same job between two complete sentences. On the SAT, if two choices differ only by period vs semicolon and both would work, neither can be the single right answer: cross out both and decide between the other two.</p>`,
      lab: { type: "steps", title: "Test the two halves",
        intro: "Cover the blank and check each side.",
        sets: [
          { name: "Semicolon or comma?", steps: [
            ["The museum closed at five ___ the guards locked every door.", "Read the left side alone."],
            ["\"The museum closed at five\" is complete.", "Now read the right side alone."],
            ["\"the guards locked every door\" is complete too.", "Two sentences: use a period, a semicolon, or comma + joiner."],
            ["The museum closed at five; the guards locked every door.", "A comma alone would be a splice."]] },
          { name: "However", steps: [
            ["The forecast called for rain ___ the sky stayed clear all day.", "Both sides are complete sentences."],
            ["Options: \", however,\" or \"; however,\"", "However is not a joining word."],
            ["The forecast called for rain; however, the sky stayed clear all day.", "Semicolon before, comma after."]] },
          { name: "One side incomplete", steps: [
            ["When the ferry finally docked ___ the passengers cheered.", "Read the left side alone."],
            ["\"When the ferry finally docked\" is not complete.", "The word when leaves you waiting for the rest."],
            ["So a period or semicolon is wrong.", "Either would leave a fragment."],
            ["When the ferry finally docked, the passengers cheered.", "An opening dependent clause takes a comma."]] }
        ] },
      trap: { title: "Trap: the however splice", html: `<p><span class="ch-no">Wrong:</span> <i>The tickets sold out in an hour, however, the band added a second show.</i> Both sides are complete, and however can't join them. <span class="ch-yes">Right:</span> <i>…in an hour; however, the band added a second show.</i></p>` },
      labs: [ { type: "views", title: "Boundary explorer",
        intro: "Pick what's on each side of the line. The legal marks follow automatically.",
        views: [
          { name: "Complete | Complete", html: `<p class="ch-tapbox">The ferry timetable hadn't changed in years <b>|</b> riders still checked it every morning.</p><p class="ch-read"><span class="ok">. or ;</span><span class="ok">, but / , yet</span><span class="ok">: or — (if the second explains the first)</span><span class="bad">, alone (comma splice)</span><span class="bad">nothing (run-on)</span></p>` },
          { name: "Complete | List or explanation", html: `<p class="ch-tapbox">The soup needs only three spices <b>|</b> cumin, paprika and black pepper.</p><p class="ch-read"><span class="ok">:</span><span class="ok">—</span><span class="bad">; (right side isn't complete)</span><span class="bad">. (fragment)</span></p><p>A colon or dash works because the left side is complete and the right side spells out what it promised.</p>` },
          { name: "Incomplete | Complete", html: `<p class="ch-tapbox">Since the library started opening on Sundays <b>|</b> weekend visits have doubled.</p><p class="ch-read"><span class="ok">,</span><span class="bad">; (left isn't complete)</span><span class="bad">: (left isn't complete)</span><span class="bad">. (fragment)</span></p>` },
          { name: "Verb | its object", html: `<p class="ch-tapbox">The report compared <b>|</b> ticket prices and wait times.</p><p class="ch-read"><span class="ok">nothing</span><span class="bad">,</span><span class="bad">:</span><span class="bad">;</span></p><p>A verb and its object belong together. Any mark between them breaks the sentence.</p>` }
        ] } ]
    },
    {
      id: "dependent", title: "Dependent clauses and fragments",
      short: "A clause starting with because, although, when, if, since, while, which or who can't stand alone. Attach it; don't wall it off with a period.",
      body: `<p>Words like <i>because, although, when, while, if, since, unless, after, before, which, who</i> and <i>that</i> make a clause <b>dependent</b>. It has a subject and verb, but it can't stand alone. Attach it to a complete sentence:</p>
<ul><li><b>Dependent first:</b> use a comma. <i>Although the soup was cold, the guests ate every bite.</i></li>
<li><b>Dependent last:</b> usually no comma before because, when, if or since. <i>The guests ate every bite because they were starving.</i> Clauses starting with although, though or whereas usually do take a comma.</li>
<li><b>Never</b> put a period or semicolon in front of a dependent clause. <span class="ch-no">Wrong:</span> <i>The guests ate every bite. Because they were starving.</i></li></ul>
<p>The SAT's favorite fragment trick is a period or semicolon before <i>which</i>: <i>The town built a new library<b>;</b> which opened in May.</i> The part after the semicolon can't stand alone, so it needs a comma instead.</p>`,
      worked: { title: "Worked example: spot the fragment",
        stem: "The glacier has retreated almost two kilometers since ______ scientists measure each summer using drones. (Choices: 1950; a distance that / 1950. A distance that / 1950, a distance that / 1950 a distance, that)",
        steps: [
          ["Read the left side.", "\"The glacier has retreated almost two kilometers since 1950\" is a complete sentence."],
          ["Read the right side.", "\"a distance that scientists measure each summer using drones\" has no main verb of its own: \"that scientists measure\" only describes the distance. It can't stand alone."],
          ["Test the semicolon and the period.", "Both need a complete sentence on each side, so \"1950; a distance that\" and \"1950. A distance that\" leave a fragment."],
          ["Test the last two.", "\"1950 a distance, that\" has no break before the added phrase and puts a comma between \"distance\" and the \"that\" clause it needs. \"1950, a distance that\" adds the phrase as extra information about the distance."],
          ["Answer.", "…since 1950, a distance that scientists measure each summer using drones."]] }
    },
    {
      id: "colon", title: "Colons and dashes",
      short: "A colon or single dash must follow a complete sentence and introduces a list, an example or an explanation.",
      body: `<p>Think of a colon as an arrow that says \"here's what I mean\". The part before it must be a complete sentence. The part after it can be almost anything: a single word, a list, or another complete sentence that explains the first.</p>
<ul><li><i>The kit includes three tools: a hammer, a level and a tape measure.</i> ✓</li>
<li><i>She had one weakness: chocolate.</i> ✓</li>
<li><i>The game was canceled: the field had flooded overnight.</i> ✓ (the second part explains why)</li></ul>
<p><span class="ch-no">Wrong:</span> <i>The kit includes: a hammer, a level and a tape measure.</i> The words before the colon (\"The kit includes\") aren't complete, because includes needs its object. The same goes for colons after <i>such as, including, like, are, is</i> and other verbs or prepositions.</p>
<p>A <b>single dash</b> works like a colon: <i>She had one weakness—chocolate.</i> A <b>pair of dashes</b> works like a pair of commas around extra information. Don't mix them: an interruption that opens with a dash must close with a dash.</p>`,
      trap: { title: "Trap: the colon after a verb", html: `<p>If the words before the colon don't make a complete sentence, the colon is wrong. Watch for colons right after <i>is</i>, <i>includes</i>, <i>such as</i>, <i>measured</i> or <i>contains</i>. Most of the time, the right answer there is no punctuation at all.</p>` }
    },
    {
      id: "extra", title: "Extra information and matching pairs",
      short: "If you can lift a phrase out and the sentence still works, set it off with a matching pair of commas, dashes or parentheses.",
      body: `<p><i>Ilse Brandt, a chemist who grew up in Hamburg, now runs a laboratory in Chicago.</i> Lift out the middle and you still have a full sentence: <i>Ilse Brandt now runs a laboratory in Chicago.</i> So the middle is extra (nonessential) information and needs a comma on <b>both</b> sides.</p>
<p>Some information isn't extra; the sentence needs it to say which one. <i>The student who won the spelling bee read the morning announcements.</i> Without \"who won the spelling bee\" you don't know which student, so no commas. The same goes for a name after a title: <i>the poet Juana Ruiz</i> takes no commas, because \"the poet\" alone doesn't say who.</p>
<p>Two more rules the SAT tests again and again:</p>
<ul><li><b>No single comma between a subject and its verb.</b> <span class="ch-no">Wrong:</span> <i>The students in the back row, laughed.</i></li>
<li><b>No comma between a verb and its object.</b> <span class="ch-no">Wrong:</span> <i>The survey measured, rainfall and wind speed.</i></li></ul>
<p><b>The lift-out test.</b> Lift the phrase out. If the sentence still stands and still points to the same person or thing, the phrase is removable: wrap it in a matching pair of commas, dashes or parentheses. If lifting it out breaks the grammar or leaves you unsure which one is meant, the phrase is needed: no commas.</p>
<p><b>At the start or the end.</b> A removable phrase that opens or closes the sentence needs only one comma, on the side that touches the rest: <i>A chemist by training, Brandt now runs the lab.</i> / <i>Brandt now runs the lab, a job she took in 2019.</i></p>
<p><b>The one comma allowed before a verb.</b> A comma can sit right before the verb when it <b>closes a pair</b> that opened earlier: <i>The old ferry, after forty years of daily crossings, retired last June.</i> Lift out the middle and \"The old ferry retired last June\" is left. What's never allowed is a lone comma with no partner.</p>
<p><b>Quick reminders:</b> (1) However long a subject gets (<i>The list of every bird species spotted on the island last spring</i>), it runs into its verb with no lone comma. (2) A <i>that</i> clause never takes commas; a <i>which</i> clause that adds a side note does. (3) A pair closes with the mark it opened with: dash with dash, comma with comma.</p>`,
      lab: { type: "steps", title: "Essential or extra?",
        intro: "Decide whether the middle part needs commas.",
        sets: [
          { name: "Extra", steps: [
            ["My mother ___ who taught for forty years ___ still grades my essays.", "Can you lift the middle out?"],
            ["\"My mother still grades my essays\" works, and you have only one mother, so it's clear who is meant.", "So the middle is extra."],
            ["My mother, who taught for forty years, still grades my essays.", "A comma on both sides."]] },
          { name: "Essential", steps: [
            ["The bike ___ that has a flat tire ___ belongs to Omar.", "Can you lift the middle out?"],
            ["\"The bike belongs to Omar\" loses which bike.", "The phrase identifies the bike, so it's essential."],
            ["The bike that has a flat tire belongs to Omar.", "No commas."]] }
        ] },
      labs: [ { type: "views", title: "Lift-out tester",
        intro: "Pull the highlighted part out. Does the sentence still stand and still mean the same thing?",
        views: [
          { name: "Description after a name", html: `<p class="ch-tapbox">Mae Okonjo<span class="ch-hl">, the club's only left-handed pitcher,</span> threw the final inning.</p><button class="btn ghost ch-small" type="button" data-reveal>Lift it out</button><div class="ch-hide">\"Mae Okonjo threw the final inning.\" Still complete, and the name already says who. <b>Removable: commas on both sides.</b></div>` },
          { name: "which clause", html: `<p class="ch-tapbox">The old mill<span class="ch-hl">, which closed in 1952,</span> is now a museum.</p><button class="btn ghost ch-small" type="button" data-reveal>Lift it out</button><div class="ch-hide">\"The old mill is now a museum.\" Complete, same meaning. <b>Removable: a pair of commas.</b></div>` },
          { name: "that clause", html: `<p class="ch-tapbox">The paintings <span class="ch-hl">that hang in the east wing</span> are copies.</p><button class="btn ghost ch-small" type="button" data-reveal>Lift it out</button><div class="ch-hide">\"The paintings are copies.\" Now it sounds like all the paintings are copies. The clause tells you which ones. <b>Needed: no commas.</b></div>` },
          { name: "Long subject", html: `<p class="ch-tapbox"><span class="ch-hl">The list of every bird species spotted on the island last spring</span> fills four pages.</p><button class="btn ghost ch-small" type="button" data-reveal>Lift it out</button><div class="ch-hide">\"…fills four pages.\" No subject left. The whole highlighted part is the subject, so <b>no comma before \"fills\"</b>, however long it gets.</div>` },
          { name: "Comma before the verb", html: `<p class="ch-tapbox">The old ferry<span class="ch-hl">, after forty years of daily crossings,</span> retired last June.</p><button class="btn ghost ch-small" type="button" data-reveal>Lift it out</button><div class="ch-hide">\"The old ferry retired last June.\" Removable. The comma right before \"retired\" is correct because it <b>closes the pair</b> that opened after \"ferry\". Drop it and the side note never ends.</div>` },
          { name: "Dash pair", html: `<p class="ch-tapbox">The festival<span class="ch-hl">—now in its fortieth year—</span>drew record crowds.</p><button class="btn ghost ch-small" type="button" data-reveal>Lift it out</button><div class="ch-hide">\"The festival drew record crowds.\" Removable. It opened with a dash, so it must close with a dash, not a comma.</div>` }
        ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Long sentences, look-alike choices, and transition words that pretend to join sentences.",
      body: `<p><b>Long sentences.</b> The SAT stretches each side with extra phrases so you lose track of whether it's complete. Shrink each side to its subject and verb before you decide.</p>
<p><b>Choices that differ by one mark.</b> When the four choices are the same word with different punctuation, the question is purely about boundaries. Run the cover-the-blank test, decide \"complete / incomplete\" for each side, and the right mark follows.</p>
<p><b>Twin answers.</b> If two choices would both be correct for the same reason (a period and a semicolon between two complete sentences, say), the test can't have two answers. Cross out both twins and decide between the other two choices.</p>
<p><b>Timing.</b> These are quick questions. With practice, aim for 20 to 40 seconds each and bank the time for reading questions.</p>
<p><b>Five traps to watch for.</b></p><ul>
<li><b>A semicolon before a tail.</b> A semicolon before <i>which…</i>, <i>allowing…</i> or a prepositional phrase is wrong, because the right side isn't complete: <i>The trail ends at a waterfall<b>;</b> which freezes solid in January.</i> Use a comma.</li>
<li><b>A lone comma before the verb.</b> <i>The bakery on the corner of Fifth and Main<b>,</b> sells out by noon</i> is wrong: nothing opened a pair for that comma to close. A comma before the verb is fine only when it closes a pair, as in <i>The bakery, which opened in 1990, sells out by noon.</i></li>
<li><b>A comma before <i>however</i>.</b> <i>The museum raised ticket prices, however, attendance kept climbing</i> is a splice: both sides are complete, and <i>however</i> can't join them. Write <i>…ticket prices; however, attendance kept climbing.</i></li>
<li><b>A colon after a verb.</b> A list doesn't automatically earn a colon. <i>The festival menu offered: tacos, dumplings and soup</i> is wrong because \"The festival menu offered\" isn't complete.</li>
<li><b>Period and semicolon twins.</b> If two choices differ only by a period versus a semicolon, they do the same job, so neither is the answer, and the blank probably doesn't sit between two complete sentences.</li></ul>`,
      worked: { title: "Worked example: four look-alike choices",
        stem: "Kiri Tane grew up on a sheep farm far from the ocean ______ she studies how sea ice forms near Antarctica. (Choices: ocean, now / ocean now / ocean. Now, / ocean now,)",
        steps: [
          ["Left side.", "\"Kiri Tane grew up on a sheep farm far from the ocean\" is complete."],
          ["Right side.", "\"now she studies how sea ice forms near Antarctica\" is complete too."],
          ["Rule.", "Two complete sentences need a period, semicolon or comma + joiner."],
          ["Check the choices.", "\"ocean, now\" and \"ocean now,\" are comma splices: a comma alone sits between the two sentences. \"ocean now\" is a run-on, with nothing between them. \"ocean. Now,\" is correct."]] }
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>The trail climbs steeply for the first two ______ the final stretch to the summit is nearly flat.</p>", stem: SE, choices: ["miles, but", "miles, but,", "miles", "miles,"], answer: 0,
      why: ["A comma plus but correctly joins two complete sentences.", "No comma belongs after but here.", "With nothing between them, the two sentences run together.", "A comma alone between two sentences is a comma splice."] },
    { lvl: "Easy", passage: "<p>After months of training, the relay team had just one ______ to finish the race in under four minutes.</p>", stem: SE, choices: ["goal:", "goal;", "goal, which", "goal, and"], answer: 0,
      why: ["A complete sentence comes before the colon, and what follows explains the goal.", "A semicolon needs a complete sentence after it.", "\"Which to finish the race\" has no verb, so the clause doesn't work.", "\"And to finish\" doesn't connect to the sentence."] },
    { lvl: "Easy", passage: "<p>Volunteers spent three weekends repairing the old stone ______ which had been closed to visitors since a storm damaged its roof.</p>", stem: SE, choices: ["chapel,", "chapel;", "chapel.", "chapel:"], answer: 0,
      why: ["A comma attaches the which clause as extra information about the chapel.", "A semicolon would leave the which clause standing alone as a fragment.", "A period would also leave the which clause as a fragment.", "A colon must be followed by an explanation or list, and a which clause can't stand alone after it."] },
    { lvl: "Medium", passage: "<p>The museum's oldest artifact—a bone flute carved roughly 40,000 years ______ was found in a cave in southern Germany.</p>", stem: SE, choices: ["ago—", "ago,", "ago", "ago;"], answer: 0,
      why: ["The extra information opened with a dash, so it must close with one.", "A comma can't close information that opened with a dash.", "Without a closing mark, the extra information never ends.", "A semicolon can't close extra information."] },
    { lvl: "Medium", passage: "<p>Most spiders catch their food by spinning sticky webs and waiting for insects to fly ______ wolf spiders chase down their prey on the ground, relying on speed and sharp eyesight.</p>", stem: SE, choices: ["in; however,", "in, however,", "in however", "in, however"], answer: 0,
      why: ["Two complete sentences, with however as a transition: semicolon before, comma after.", "Commas alone can't join two sentences, even with however.", "With no punctuation, the sentences run together.", "This is still a comma splice, and however needs a comma after it."] },
    { lvl: "Medium", passage: "<p>For her study of the Ardel River, ecologist Mina Okafor ______ the water temperature, the speed of the current and the number of fish per kilometer at forty sites.</p>", stem: SE, choices: ["recorded", "recorded:", "recorded—", "recorded;"], answer: 0,
      why: ["The verb needs its objects right after it, with no punctuation.", "A colon can't come between a verb and its objects.", "A dash would cut the verb off from its objects.", "The words before the semicolon aren't a complete sentence."] },
    { lvl: "Medium", passage: "<p>The new express bus cut the trip downtown from forty minutes to ______ ridership on the route doubled within a year.</p>", stem: "Which choice completes the text so that it is logical and conforms to the conventions of Standard English?", choices: ["fifteen, so", "fifteen, yet", "fifteen so", "fifteen, so,"], answer: 0,
      why: ["A comma plus so joins two complete sentences, and so fits: the doubling is a result of the faster trip.", "Yet signals a contrast, but more riders after a faster trip is what you'd expect, not a surprise.", "Without a comma before so, the two sentences run together.", "No comma belongs after so; it splits the joining word from the sentence it introduces."] },
    { lvl: "Hard", passage: "<p>The lighthouse on Carrow Point, which keepers tended by hand until ______ fully automated in 1987 and now runs on solar power.</p>", stem: SE, choices: ["1961, was", "1961 was", "1961; was", "1961—was"], answer: 0,
      why: ["The comma closes the pair that opened after \"Point\"; lift out the which clause and \"The lighthouse on Carrow Point was fully automated\" remains.", "Without a closing comma, the which clause never ends, and \"1961 was\" reads as if the year were automated.", "A semicolon needs a complete sentence on each side, and the left side has no main verb.", "A side note that opens with a comma must close with a comma, not a dash."] },
    { lvl: "Hard", passage: "<p>The team of engineers that designed the city's new tidal flood ______ will present its findings at a public meeting next month.</p>", stem: SE, choices: ["barriers", "barriers,", "barriers;", "barriers—"], answer: 0,
      why: ["The subject (team … barriers) runs straight into its verb (will present), so no punctuation belongs here.", "A single comma can't separate a subject from its verb.", "A semicolon needs a complete sentence on each side, and the left side has no main verb.", "A single dash would cut the subject off from its verb."] }
  ],
  takeaway: "Cover the blank and test each side. Two complete sentences need a period, a semicolon, or a comma plus and/but/or/nor/for/so/yet; however and therefore can't join them. Dependent clauses attach with a comma, colons and dashes follow complete sentences, extra information gets matching marks, and nothing goes between a subject and its verb."
};
