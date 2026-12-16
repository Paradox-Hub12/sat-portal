// Chapter: Subjects, verbs and sentence parts (Reading and Writing basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
module.exports = {
  h1: "Subjects, verbs and sentence parts",
  unit: "Reading and Writing · Basics · Chapter 8",
  minutes: 14,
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
<li><b>Modifiers</b> describe: adjectives describe nouns (<i>a <b>rusty</b> gate</i>), adverbs describe verbs (<i>moved <b>slowly</b></i>), and whole phrases can describe too (<i>a gate <b>with a broken hinge</b></i>).</li>
<li><b>Conjunctions</b> join parts: <i>and, but, so</i> join equals; <i>because, although, when</i> make a clause dependent.</li></ul>`
    },
    {
      id: "core", title: "Subject and verb",
      short: "The subject is who or what the sentence is about. The main verb says what it does or is.",
      body: `<p>In <i>The volunteers planted forty trees</i>, the subject is <b>volunteers</b> and the main verb is <b>planted</b>. A verb can be an action (planted, measured) or a state (is, seems, became).</p>
<p>Words like <i>planting</i>, <i>to plant</i> and <i>having planted</i> look like verbs but can't be the main verb on their own. <i>The volunteers planting forty trees</i> is not a sentence: it never says what the volunteers did.</p>`,
      trap: { title: "Trap: the long subject", html: `<p>SAT sentences often put a long phrase between the subject and its verb. <i>The <b>set</b> of tools that the engineers brought from the coast <b>was</b> heavy.</i> The subject is set (singular), so the verb is was, not were.</p>` }
    },
    {
      id: "clauses", title: "Clauses and phrases",
      short: "A clause has its own subject and verb. A phrase doesn't. Only an independent clause can stand alone.",
      body: `<ul><li><b>Independent clause:</b> a subject and verb that make a complete thought. <i>The tide rose quickly.</i></li>
<li><b>Dependent clause:</b> a subject and verb that start with a word like <i>because, although, when, if, since, which, who</i> or <i>that</i>. <i>When the tide rose quickly</i> leaves you waiting for the rest.</li>
<li><b>Phrase:</b> a group of words without its own subject and verb. <i>Over the rocks</i>, <i>rising quickly</i>, <i>to reach the shore</i>.</li></ul>
<p>A <b>fragment</b> is a dependent clause or phrase posing as a sentence. A <b>run-on</b> is two independent clauses jammed together without the right punctuation. Most SAT punctuation questions are about keeping these two apart.</p>`,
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
        ] }
    },
    {
      id: "tricky", title: "Tricky subjects",
      short: "Inverted sentences, \"each\" and \"everyone\", \"or\" and \"nor\", and compound subjects all need a second look.",
      body: `<ul><li><b>Inverted order.</b> In <i>Behind the station <b>were</b> two old <b>buses</b></i>, the subject comes after the verb. Flip it to check: <i>two old buses were behind the station</i>. Sentences starting with <i>There is / There are</i> work the same way.</li>
<li><b>Compound subjects.</b> Two subjects joined by <i>and</i> are plural: <i>The map and the compass <b>are</b> in the drawer.</i></li>
<li><b>Or and nor.</b> The verb agrees with the subject <b>closer</b> to it: <i>Either the teachers or the principal <b>is</b> going</i>, but <i>Either the principal or the teachers <b>are</b> going.</i></li>
<li><b>Each, every, everyone, nobody.</b> These are singular: <i>Each of the paintings <b>was</b> restored.</i> \"Of the paintings\" is a phrase; the subject is <i>each</i>.</li>
<li><b>Collective nouns</b> such as <i>team, committee, flock</i> are usually singular on the SAT: <i>The committee <b>has</b> voted.</i></li></ul>`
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
<p>The next chapter, on sentence boundaries and punctuation, builds on these parts.</p>`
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
    { lvl: "Easy", stem: "Which choice is a complete sentence?", choices: ["The scientists measured the glacier's speed.", "Because the glacier moved faster each year.", "The glacier, which moved faster each year.", "Measuring the glacier's speed every spring."], answer: 0,
      why: ["Subject (scientists), main verb (measured), complete thought.", "\"Because\" makes this a dependent clause: a fragment.", "The \"which\" clause is extra information; the glacier never gets a main verb.", "\"Measuring\" can't be a main verb on its own, and there is no subject."] },
    { lvl: "Easy", stem: "What is the subject of this sentence? <i>A collection of old maps sits in the library's basement.</i>", choices: ["collection", "maps", "library", "basement"], answer: 0,
      why: ["Cross out \"of old maps\": a collection sits. The singular verb sits confirms it.", "\"Maps\" is inside the prepositional phrase \"of old maps\".", "\"Library's\" describes the basement.", "\"Basement\" is inside the phrase \"in the library's basement\"."] },
    { lvl: "Medium", stem: "The orchestra's newest violinist ______ from a small town in southern Chile.<br>Which choice completes the text so that it conforms to the conventions of Standard English?", choices: ["comes", "coming", "to come", "having come"], answer: 0,
      why: ["The sentence needs a main verb for the subject violinist. \"Comes\" is one.", "An -ing word can't be the main verb on its own.", "\"To come\" can't be a main verb.", "\"Having come\" can't be a main verb either; the sentence would be a fragment."] },
    { lvl: "Medium", stem: "Which choice is an independent clause?", choices: ["the tide rose quickly", "when the tide rose", "rising quickly over the rocks", "which rose quickly"], answer: 0,
      why: ["Subject (tide) and verb (rose), with no dependent word: it can stand alone.", "\"When\" makes it dependent.", "A phrase: no subject, and rising isn't a main verb.", "\"Which\" is its subject, but it makes this a dependent (relative) clause, so it can't stand alone."] },
    { lvl: "Hard", stem: "The sculptures that the artist carved from driftwood along the northern coast ______ now displayed in a museum in Oslo.<br>Which choice completes the text so that it conforms to the conventions of Standard English?", choices: ["are", "is", "being", "has been"], answer: 0,
      why: ["The subject is sculptures (plural), so the verb is are.", "\"Is\" agrees with coast or driftwood, not the real subject.", "\"Being\" can't be a main verb, so the sentence would be a fragment.", "\"Has been\" is singular and doesn't agree with sculptures."] },
    { lvl: "Easy", stem: "Behind the old barn ______ two rusted tractors.<br>Which choice completes the text so that it conforms to the conventions of Standard English?", choices: ["sit", "sits", "sitting", "to sit"], answer: 0,
      why: ["The subject comes after the verb: two rusted tractors (plural) sit behind the barn.", "\"Sits\" agrees with barn, which is inside the phrase \"behind the old barn\".", "\"Sitting\" can't be a main verb on its own.", "\"To sit\" can't be a main verb."] },
    { lvl: "Medium", stem: "Neither the director nor the actors ______ prepared for the sudden power outage.<br>Which choice completes the text so that it conforms to the conventions of Standard English?", choices: ["had", "has", "having", "was"], answer: 0,
      why: ["With \"nor\", the verb agrees with the closer subject, actors. \"Had\" works with a plural subject.", "\"Has\" is singular and would agree only with director.", "\"Having\" can't be the main verb, so the sentence would be a fragment.", "\"Was\" is singular, and \"was prepared for the outage\" changes the meaning to something done to them."] },
    { lvl: "Hard", stem: "Peering through binoculars at dawn, ______<br>Which choice completes the text so that it conforms to the conventions of Standard English?", choices: ["the hikers spotted a family of deer.", "a family of deer was spotted by the hikers.", "the hikers' camera captured a family of deer.", "a family of deer appeared in front of the hikers."], answer: 0,
      why: ["Only a person can peer through binoculars, so the hikers must come right after the comma.", "This puts the deer right after the comma, so it says the deer were peering through binoculars.", "This says the camera was peering through binoculars.", "This says the deer were the ones using binoculars."] }
  ],
  takeaway: "Find the subject by crossing out phrases and extra information, make sure it has a real main verb, and only let an independent clause stand alone. Those three checks unlock most SAT grammar questions."
};
