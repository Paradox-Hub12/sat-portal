// Chapter: Subjects, verbs and sentence parts (Reading and Writing basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
module.exports = {
  h1: "Subjects, verbs and sentence parts",
  unit: "Reading and Writing · Basics · Chapter 8",
  minutes: 18,
  next: ["sentence-boundaries-and-punctuation", "Sentence boundaries and punctuation"],
  intro: "Every grammar question on the SAT tests how sentence parts fit together. You don't need the grammar names for their own sake, but you do need to spot a subject, a verb and a complete thought quickly. This chapter builds that skill from zero: the parts of a sentence, clauses and phrases, tricky subjects, modifiers that land in the wrong place, and how the SAT turns all of it into questions.",
  inShort: [
    "A complete sentence needs a subject, a main verb, and a complete thought.",
    "An independent clause can stand alone. A dependent clause starts with a word like because, although or which, and can't.",
    "To find the subject, cross out prepositional phrases and extra information set off by commas."
  ],
  keys: [
    { big: "Who + does what", t: "Sentence core", d: "Subject plus main verb, and the thought is finished." },
    { big: "because, which, when", t: "Dependent words", d: "They turn a clause into one that can't stand alone." },
    { big: "of the…, in the…", t: "Phrases", d: "Cross them out; the subject is never inside one." }
  ],
  sections: [
    {
      id: "why", title: "Why sentence parts matter",
      short: "Grammar questions are really structure questions. Find the skeleton of the sentence and most answers become clear.",
      body: `<p>About a quarter of the Reading and Writing section tests Standard English conventions: punctuation, verb forms, agreement and sentence boundaries. Almost every one of those questions comes down to the same skill: finding the skeleton of the sentence underneath all the extra words.</p>
<p>A sentence's skeleton is its <b>subject</b> (who or what) and its <b>main verb</b> (what the subject does or is). Everything else, such as descriptions, phrases and side comments, hangs off that skeleton. Long SAT sentences are long on purpose, so that the skeleton is harder to see.</p>
<p>The quick kit of word types you need:</p>
<ul><li><b>Nouns</b> name things (<i>river, scientist, idea</i>). <b>Pronouns</b> stand in for them (<i>it, they, which</i>).</li>
<li><b>Verbs</b> show action or state (<i>runs, was, seemed</i>).</li>
<li><b>Modifiers</b> describe: adjectives describe nouns (<i>a <b>rusty</b> gate</i>), adverbs describe verbs (<i>moved <b>slowly</b></i>), and whole phrases can describe too (<i>a gate <b>with a loose latch</b></i>).</li>
<li><b>Conjunctions</b> join parts: <i>and, but, so</i> join equals; <i>because, although, when</i> make a clause dependent.</li></ul>`
    },
    {
      id: "core", title: "Subject and verb",
      short: "The subject is who or what the sentence is about. The main verb says what it does or is.",
      body: `<p>In <i>The volunteers planted forty trees</i>, the subject is <b>volunteers</b> and the main verb is <b>planted</b>. A verb can be an action (planted, measured) or a state (is, seems, became).</p>
<p>Words like <i>planting</i>, <i>to plant</i> and <i>having planted</i> look like verbs but can't be the main verb on their own. <i>The volunteers planting forty trees</i> is not a sentence: it never says what the volunteers did.</p>
<p><b>Core and extras.</b> Every sentence has a <b>core</b>: the subject plus its main verb, who is doing what. Everything else is an <b>extra</b>: a phrase that says where, when or which one, or a side comment. Find the core first; most grammar questions are about it.</p>
<p><b>Watch the -s.</b> On a noun, an <i>-s</i> ending usually signals more than one (<i>bridges</i>). On a present-tense verb it works the other way: the <i>-s</i> form goes with one subject (<i>the bridge sways</i>) and the plain form goes with several (<i>the bridges sway</i>). Not sure? Say the verb after <i>it</i> and after <i>they</i>: <i>it sways</i>, <i>they sway</i>.</p>
<p><b>Matching pairs.</b> Extras that interrupt the core come fenced in by a matching pair: two commas, two dashes, or a pair of parentheses. <i>The ferry—the oldest in the fleet—leaves at noon.</i> <i>The ferry (built in 1971) leaves at noon.</i> Lift out the pair and its contents, and the core still reads cleanly: <i>The ferry leaves at noon.</i></p>`,
      trap: { title: "Trap: the long subject", html: `<p>SAT sentences often put a long phrase between the subject and its verb. <i>The <b>set</b> of tools that the engineers brought from the coast <b>was</b> heavy.</i> The subject is set (singular), so the verb is was, not were.</p>` },
      labs: [ { type: "tap", title: "Find the core",
        intro: "Find the subject and main verb under the extras.", rolesBtn: "Show every label",
        sets: [ { name: "1", ask: "Tap the two parts of the core: the subject and the main verb.", parts: [["The key", "Subject", true, "The subject: key, singular."], [" to the lockers", "Extra", false, "A prepositional phrase. The subject is never inside one."], [" behind the gym", "Extra", false, "Another prepositional phrase."], [" "], ["was hanging", "Main verb", true, "The main verb. \"Key… was hanging\": singular."], [" by the office door."]], done: "Core: key was hanging. \"Lockers\" is plural, but it's an extra." },
{ name: "2", ask: "Tap the subject and the main verb.", parts: [["Several murals", "Subject", true, "The subject is \"murals\", with \"several\" in front."], [" in the old train station", "Extra", false, "Prepositional phrase."], [", painted by local students,", "Extra", false, "A side note between commas. \"Painted\" here describes the murals; it isn't the main verb."], [" "], ["were restored", "Main verb", true, "The main verb, plural to match \"murals\"."], [" last spring."]], done: "Core: murals were restored. \"Station\" and \"students\" sit closer to the verb, but they're extras." },
{ name: "3", ask: "Tap the subject and the main verb.", parts: [["Hoping to see the comet", "Extra", false, "An opening description, not the core. \"Hoping\" isn't a main verb."], [", "], ["the students", "Subject", true, "The subject: who's doing the main action?"], [" "], ["stayed", "Main verb", true, "The main verb."], [" on the roof", "Extra", false, "Prepositional phrase."], [" until midnight.", "Extra", false, "Prepositional phrase of time."]], done: "Core: students stayed. The opening phrase describes the students, which is why it must sit right before them." } ] },
        { type: "explore", title: "Strip-down workshop",
        intro: "Strip away one layer at a time. What's left must still be a complete sentence with an agreeing subject and verb.",
        toggles: [ { k: "a", label: "Strip the opening phrase" }, { k: "b", label: "Strip the phrases after the subject" }, { k: "c", label: "Strip the side note" } ],
        read: [],
        note: "${a?'<s>Stretching for three kilometers,</s>':'Stretching for three kilometers,'} the row${b?' <s>of lanterns along the river</s>':' of lanterns along the river'}${c?'<s>, which volunteers light each autumn,</s>':', which volunteers light each autumn,'} draws thousands of visitors.<br><br>${a&&b&&c?'<b>Core: the row draws thousands of visitors.</b> The subject is <i>row</i> (singular), so the verb is <i>draws</i>, not <i>draw</i>, even though lanterns and volunteers are both plural.':'Keep stripping until only the subject and main verb are left.'}" } ]
    },
    {
      id: "clauses", title: "Clauses and phrases",
      short: "A clause has its own subject and verb. A phrase doesn't. Only an independent clause can stand alone.",
      body: `<ul><li><b>Independent clause:</b> a subject and verb that make a complete thought. <i>The tide rose quickly.</i></li>
<li><b>Dependent clause:</b> a subject and verb that start with a word like <i>because, although, when, if, since, which, who</i> or <i>that</i>. <i>When the tide rose quickly</i> leaves you waiting for the rest.</li>
<li><b>Phrase:</b> a group of words without its own subject and verb. <i>Over the rocks</i>, <i>rising quickly</i>, <i>to reach the shore</i>.</li></ul>
<p>A <b>fragment</b> is a dependent clause or phrase posing as a sentence. A <b>run-on</b> is two independent clauses jammed together without the right punctuation. Most SAT punctuation questions are about keeping these two apart.</p>
<p><b>Sorting a word group.</b> First look for a subject with its own main verb. None? It's a phrase. Found one? Then ask whether the words make sense as a sentence by themselves: yes means independent, no means dependent.</p>
<ul><li><b>Phrase</b> (no subject with a main verb): <i>across the frozen lake</i>, <i>humming quietly</i>, <i>after lunch</i>.</li>
<li><b>Dependent clause</b> (subject and verb, but it can't stand alone): <i>after the rain stopped</i>, <i>since the bus was late</i>, <i>who painted the sign</i>.</li>
<li><b>Independent clause</b> (subject, verb, finished thought), even when it's two words: <i>Birds sang.</i></li></ul>
<p>Some openers look alike. The word after them tells you which block you have:</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Opener</th><th scope="col">Phrase</th><th scope="col">Dependent clause</th></tr></thead><tbody>
<tr><th scope="row">after</th><td style="text-align:left">after lunch</td><td style="text-align:left">after the rain stopped</td></tr>
<tr><th scope="row">despite / although</th><td style="text-align:left">despite the noise</td><td style="text-align:left">although the room was noisy</td></tr>
<tr><th scope="row">to / so that</th><td style="text-align:left">to catch the bus</td><td style="text-align:left">so that we could catch the bus</td></tr>
</tbody></table></div>`,
      lab: { type: "steps", title: "Strip the sentence to its core",
        intro: "Step through each sentence. Cross out the extras until only the subject and main verb are left.",
        sets: [
          { name: "Rings", steps: [
            ["The rings of the distant planet, first photographed in 1979, glitter faintly.", "Start. Look for prepositional phrases and extra information between commas."],
            ["The rings [of the distant planet], first photographed in 1979, glitter faintly.", "\"Of the distant planet\" is a prepositional phrase. The subject can't be inside it."],
            ["The rings [of the distant planet] [, first photographed in 1979,] glitter faintly.", "The part between the commas is extra information. Lift it out."],
            ["The rings … glitter faintly.", "Subject: rings (plural). Main verb: glitter (plural). They agree."]] },
          { name: "Dependent start", steps: [
            ["Although the bridge was finished in 1932, it did not open until 1933.", "Start. Look for a dependent word."],
            ["[Although the bridge was finished in 1932,] it did not open until 1933.", "\"Although\" makes the first clause dependent. It can't stand alone."],
            ["it did not open until 1933.", "This independent clause is the core. Subject: it. Verb: did open."],
            ["Dependent clause + comma + independent clause", "A comma after an opening dependent clause is standard."]] }
        ] },
      labs: [ { type: "sort", title: "Phrase or clause?",
        intro: "Phrase, dependent clause or independent clause?", bins: ["Phrase", "Dependent", "Independent"],
        items: [
          ["across the frozen lake", 0, "No subject and no verb."],
          ["after the rain stopped", 1, "Subject (rain) and verb (stopped), but \"after\" makes it wait for more."],
          ["Birds sang.", 2, "Two words, but a subject, a verb and a finished thought."],
          ["humming quietly to herself", 0, "\"Humming\" isn't a main verb, and there's no subject."],
          ["who painted the mural", 1, "Has a verb (painted), but \"who\" makes it a description that must attach to a person."],
          ["The ferry left without us.", 2, "Complete thought."],
          ["despite the long delay", 0, "\"Despite\" takes a noun, not a clause."],
          ["because the bridge was closed", 1, "Subject and verb, but \"because\" makes it dependent."]
        ] } ]
    },
    {
      id: "tricky", title: "Tricky subjects",
      short: "Inverted sentences, \"each\" and \"everyone\", \"or\" and \"nor\", and compound subjects all need a second look.",
      body: `<ul><li><b>Inverted order.</b> In <i>Behind the station <b>were</b> two old <b>buses</b></i>, the subject comes after the verb. Flip it to check: <i>two old buses were behind the station</i>. Sentences starting with <i>There is / There are</i> work the same way.</li>
<li><b>Compound subjects.</b> Two subjects joined by <i>and</i> are plural: <i>The map and the compass <b>are</b> in the drawer.</i></li>
<li><b>Or and nor.</b> The verb agrees with the subject <b>closer</b> to it: <i>Either the teachers or the principal <b>is</b> going</i>, but <i>Either the principal or the teachers <b>are</b> going.</i></li>
<li><b>Each, every, everyone, nobody.</b> These are singular: <i>Each of the paintings <b>was</b> restored.</i> \"Of the paintings\" is a phrase; the subject is <i>each</i>.</li>
<li><b>Collective nouns</b> such as <i>team, committee, flock</i> are usually singular on the SAT: <i>The committee <b>has</b> voted.</i></li></ul>`,
      labs: [ { type: "views", title: "Find the real subject",
        intro: "Each sentence hides its subject in a different way. Decide, then reveal.",
        views: [
          { name: "Inverted", html: `<p class="ch-tapbox">Under the old wooden bridge ______ a family of otters. (<i>lives</i> / <i>live</i>)</p><button class="btn ghost ch-small" type="button" data-reveal>Reveal</button><div class="ch-hide">Flip it: <i>a family of otters lives under the bridge.</i> The subject is <b>family</b> (singular), so <b>lives</b>. \"Otters\" is inside a phrase.</div>` },
          { name: "Or / nor", html: `<p class="ch-tapbox">Either the twins or their cousin ______ the dog every morning. (<i>walks</i> / <i>walk</i>)</p><button class="btn ghost ch-small" type="button" data-reveal>Reveal</button><div class="ch-hide">With <i>or</i>, match the closer subject: <b>cousin</b> (singular), so <b>walks</b>.</div>` },
          { name: "Each", html: `<p class="ch-tapbox">Each of the forty lockers ______ a new lock. (<i>needs</i> / <i>need</i>)</p><button class="btn ghost ch-small" type="button" data-reveal>Reveal</button><div class="ch-hide">The subject is <b>each</b> (singular); \"of the forty lockers\" is a phrase. So <b>needs</b>.</div>` },
          { name: "And", html: `<p class="ch-tapbox">The flashlight and the first-aid kit ______ in the trunk. (<i>belong</i> / <i>belongs</i>)</p><button class="btn ghost ch-small" type="button" data-reveal>Reveal</button><div class="ch-hide">Two things joined by <i>and</i> make a plural subject, so <b>belong</b>.</div>` },
          { name: "Group noun", html: `<p class="ch-tapbox">The orchestra ______ finished its spring tour. (<i>has</i> / <i>have</i>)</p><button class="btn ghost ch-small" type="button" data-reveal>Reveal</button><div class="ch-hide">One orchestra acting as a unit: singular, so <b>has</b>. Notice <i>its</i> agrees too.</div>` }
        ] } ]
    },
    {
      id: "modifiers", title: "Modifiers in the right place",
      short: "An opening descriptive phrase must be followed right away by the thing it describes.",
      body: `<p>A modifier describes whatever it sits next to. When it sits next to the wrong thing, the sentence says something silly.</p>
<div class="ch-worked"><p><b>Example.</b> <i>Covered in snow, the hikers photographed the peak.</i></p>
<p>The opening phrase <i>covered in snow</i> describes whatever comes right after the comma, so this says the hikers were covered in snow. If the peak was snowy, the peak must come next: <i>Covered in snow, the peak was photographed by the hikers</i>, or better, <i>The hikers photographed the snow-covered peak.</i></p></div>
<p>On the SAT, these questions give you an opening phrase and four ways to finish the sentence. Ask \"who or what is doing this?\" and pick the choice that names it <b>immediately</b> after the comma. A choice that starts with a possessive (<i>the hikers' camera</i>) usually fails, because the camera, not the hikers, becomes the thing described.</p>`
    },
    {
      id: "sat", title: "How the SAT tests this",
      short: "Questions ask you to pick the verb form, fix a fragment, or join two clauses correctly.",
      body: `<p>Three patterns cover most of these questions:</p>
<ol><li><b>Missing main verb.</b> If the sentence has no main verb, choose the option that gives it one (<i>comes</i> rather than <i>coming</i>).</li>
<li><b>Agreement.</b> Find the true subject, then match the verb: singular with singular, plural with plural.</li>
<li><b>Joining clauses.</b> Two independent clauses need a period, a semicolon, or a comma plus and, but, or, so. A dependent clause attaches with a comma or nothing.</li></ol>
<p>A fourth, smaller pattern is <b>tense that fits the time</b>. A date or time word in the sentence sets the tense: <i>In 1921, the town <b>built</b> its first library</i>, not <i>builds</i> or <i>will build</i>. If the rest of the passage is in the past, the blank usually is too.</p>
<p>The next chapter, on sentence boundaries and punctuation, builds on these parts.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Pattern</th><th scope="col">Legal joins</th><th scope="col">Illegal</th></tr></thead><tbody>
<tr><th scope="row">Independent + independent</th><td style="text-align:left">. &nbsp; ; &nbsp; , and / but / so</td><td style="text-align:left">comma alone, nothing</td></tr>
<tr><th scope="row">Dependent + independent</th><td style="text-align:left">comma</td><td style="text-align:left">; or .</td></tr>
<tr><th scope="row">Independent + dependent</th><td style="text-align:left">usually nothing (a comma before <i>which</i> or <i>although</i>)</td><td style="text-align:left">; or .</td></tr>
<tr><th scope="row">Independent + list or explanation</th><td style="text-align:left">: or —</td><td style="text-align:left">;</td></tr>
</tbody></table></div><p>The full rules are in the Sentence boundaries chapter.</p>`,
      labs: [ { type: "choices", title: "Join the blocks",
        intro: "Decide what kind of block sits on each side of the blank, then pick the join.",
        sets: [
          { name: "Two sentences", stem: `<p>The orchard lost half its blossoms to a late frost<span class="ch-blank">______</span> the harvest was still the best in ten years.</p>`, choices: [[", yet", true, "Both sides are independent, and a comma plus yet joins them (and signals the surprise)."], [",", false, "A comma alone between two independent clauses is a comma splice."], ["(nothing)", false, "With no mark at all, the two sentences run together."]] },
          { name: "Opening clause", stem: `<p>Because the river had flooded<span class="ch-blank">______</span> the race moved to higher ground.</p>`, choices: [[",", true, "A dependent clause first, then a comma, then the independent clause."], [";", false, "A semicolon needs an independent clause on both sides; \"Because the river had flooded\" isn't one."], [".", false, "A period would leave \"Because the river had flooded.\" as a fragment."]] },
          { name: "List after a sentence", stem: `<p>The kit has everything a beginner needs<span class="ch-blank">______</span> a sketchbook, three pencils and an eraser.</p>`, choices: [[":", true, "An independent clause, then a list that spells out \"everything\": a colon fits."], [";", false, "The list after the blank isn't an independent clause."], [".", false, "The list would be left as a fragment."]] },
          { name: "which clause", stem: `<p>The town repaved Elm Street in May<span class="ch-blank">______</span> which cut five minutes off the bus ride.</p>`, choices: [[",", true, "A which clause attaches to the sentence with a comma."], [";", false, "\"which cut five minutes off the bus ride\" can't stand alone, so a semicolon leaves a fragment."], [".", false, "A period leaves the which clause as a fragment."]] }
        ] } ]
    },
    {
      id: "timing", title: "Timing and a quick routine",
      short: "Read the whole sentence, cross out the extras, check the skeleton. About 30 seconds.",
      body: `<p>Grammar questions are the fastest in the section, so they bank time for the longer reading questions. A routine that works:</p>
<ol><li>Read the whole sentence, not just the blank.</li>
<li>Mentally cross out prepositional phrases and anything between commas.</li>
<li>Find the subject and main verb, and check whether the blank is part of the skeleton.</li>
<li>Pick the choice that keeps one complete, correctly joined sentence.</li></ol>
<p>If two choices both look grammatical, read each one in full. Often only one of them leaves the sentence with a main verb.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "Which choice is a complete sentence?", choices: ["Scientists measured the glacier's speed.", "Because the glacier moved faster each year.", "The glacier, which moved faster each year.", "Measuring the glacier's speed every spring."], answer: 0,
      why: ["Subject (scientists), main verb (measured), complete thought.", "\"Because\" makes this a dependent clause: a fragment.", "The \"which\" clause is extra information; the glacier never gets a main verb.", "\"Measuring\" can't be a main verb on its own, and there is no subject."] },
    { lvl: "Easy", stem: "What is the subject of this sentence? <i>A collection of old maps sits in the library's basement.</i>", choices: ["collection", "maps", "library", "basement"], answer: 0,
      why: ["Cross out \"of old maps\": a collection sits. The singular verb sits confirms it.", "\"Maps\" is inside the prepositional phrase \"of old maps\".", "\"Library's\" describes the basement.", "\"Basement\" is inside the phrase \"in the library's basement\"."] },
    { lvl: "Medium", stem: "The orchestra's newest violinist ______ from a small town in southern Chile.<br>Which choice completes the text so that it conforms to the conventions of Standard English?", choices: ["comes", "coming", "to come", "having come"], answer: 0,
      why: ["The sentence needs a main verb for the subject violinist. \"Comes\" is one.", "An -ing word can't be the main verb on its own.", "\"To come\" can't be a main verb.", "\"Having come\" can't be a main verb either; the sentence would be a fragment."] },
    { lvl: "Medium", stem: "Which choice is an independent clause?", choices: ["the tide rose quickly", "when the tide rose", "rising quickly over the rocks", "which rose quickly"], answer: 0,
      why: ["Subject (tide) and verb (rose), with no dependent word: it can stand alone.", "\"When\" makes it dependent.", "A phrase: no subject, and rising isn't a main verb.", "\"Which\" is its subject, but it makes this a dependent (relative) clause, so it can't stand alone."] },
    { lvl: "Medium", stem: "Behind the old barn ______ two rusted tractors.<br>Which choice completes the text so that it conforms to the conventions of Standard English?", choices: ["sit", "sits", "sitting", "to sit"], answer: 0,
      why: ["The subject comes after the verb: two rusted tractors (plural) sit behind the barn.", "\"Sits\" agrees with barn, which is inside the phrase \"behind the old barn\".", "\"Sitting\" can't be a main verb on its own.", "\"To sit\" can't be a main verb."] },
    { lvl: "Medium", stem: "A spring storm knocked out power across the ______ restored it to every home within six hours.<br>Which choice completes the text so that it conforms to the conventions of Standard English?", choices: ["valley; repair crews", "valley, repair crews", "valley repair crews", "valley, which repair crews"], answer: 0,
      why: ["Both sides are independent clauses, and a semicolon can join two independent clauses.", "A comma alone between two independent clauses is a comma splice.", "With nothing between them, the two independent clauses run together.", "\"Which repair crews restored it\" already has \"it\" as its object, so the which clause doesn't fit; the sentence falls apart."] },
    { lvl: "Hard", stem: "The sculptures that the artist carved from driftwood along the northern coast ______ now displayed in a museum in Oslo.<br>Which choice completes the text so that it conforms to the conventions of Standard English?", choices: ["are", "is", "being", "has been"], answer: 0,
      why: ["The subject is sculptures (plural), so the verb is are.", "\"Is\" agrees with coast or driftwood, not the real subject.", "\"Being\" can't be a main verb, so the sentence would be a fragment.", "\"Has been\" is singular and doesn't agree with sculptures."] },
    { lvl: "Hard", stem: "Balancing a tray of glasses on one hand, ______<br>Which choice completes the text so that it conforms to the conventions of Standard English?", choices: ["the server pushed open the kitchen door.", "the kitchen door was pushed open by the server.", "the server's elbow pushed open the kitchen door.", "the kitchen door swung open for the server."], answer: 0,
      why: ["The server is the one balancing the tray, so the server must come right after the comma.", "This puts the door right after the comma, so it says the door was balancing the tray.", "This says the elbow was balancing the tray; a possessive makes the elbow, not the server, the thing described.", "This says the door was balancing the tray."] }
  ],
  takeaway: "Find the subject by crossing out phrases and extra information, make sure it has a real main verb, and only let an independent clause stand alone. Those three checks unlock most SAT grammar questions."
};
