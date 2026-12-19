// Chapter: Subject-verb agreement and verb tense (Reading and Writing, Unit 1: Standard English Conventions, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const SE = "Which choice completes the text so that it conforms to the conventions of Standard English?";

const SING = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Subject</th><th scope="col">Singular or plural?</th><th scope="col">Example</th></tr></thead>
<tbody>
<tr><th scope="row">each, every, either, neither, one of</th><td>Singular</td><td style="text-align:left">Neither of the keys <b>fits</b>.</td></tr>
<tr><th scope="row">everyone, somebody, nothing</th><td>Singular</td><td style="text-align:left">Everyone in the choir <b>sings</b>.</td></tr>
<tr><th scope="row">team, band, committee, family</th><td>Singular (one group)</td><td style="text-align:left">The committee <b>meets</b> on Fridays.</td></tr>
<tr><th scope="row">A and B</th><td>Plural</td><td style="text-align:left">The map and the compass <b>were</b> lost.</td></tr>
<tr><th scope="row">A or B, either A or B</th><td>Match the closer one</td><td style="text-align:left">Either the coach or the players <b>are</b> late.</td></tr>
<tr><th scope="row">a number of</th><td>Plural</td><td style="text-align:left">A number of seats <b>are</b> empty.</td></tr>
<tr><th scope="row">the number of</th><td>Singular</td><td style="text-align:left">The number of seats <b>is</b> small.</td></tr>
<tr><th scope="row">-ing phrase as subject</th><td>Singular</td><td style="text-align:left">Planting trees <b>helps</b> cool the street.</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Subject-verb agreement and verb tense",
  unit: "Reading and Writing · Unit 1: Standard English Conventions · Chapter 2",
  minutes: 22,
  lesson: "form-structure-and-sense",
  next: ["pronouns-modifiers-and-apostrophes", "Pronouns, modifiers and apostrophes"],
  intro: "This is the full chapter: why verbs change form, how to find the true subject when the SAT buries it, the subjects that trick almost everyone, and how to choose a tense from the clues around the blank. When all four choices are forms of the same verb, this chapter is what the question is testing.",
  inShort: [
    "A singular subject takes a singular verb (the dog barks); a plural subject takes a plural verb (the dogs bark).",
    "Find the true subject by crossing out phrases like of the…, along with… and anything between commas. The noun right before the blank is often a decoy.",
    "Each, every, either, neither and one of are singular. Two subjects joined by and are plural. In a flipped sentence, the subject comes after the verb.",
    "Let time clues pick the tense. Use had + verb for the earlier of two past actions (clearest with \"by the time\"), and has/have + verb for something that started in the past and continues."
  ],
  keys: [
    { big: "Cross out", t: "Find the subject", d: "It's never inside a phrase like of the… or between commas." },
    { big: "each = 1", t: "Singular words", d: "Each, every, either, neither, one of, the number of." },
    { big: "Time clues", t: "Pick the tense", d: "Dates, since, by the time, currently." }
  ],
  sections: [
    {
      id: "why", title: "Why verbs change form",
      short: "In the present tense, a verb's ending changes with its subject. That's what agreement means.",
      body: `<p>In English, verbs change form depending on who is doing the action. With a single third-person subject, present-tense verbs usually take an <b>-s</b>: <i>The river <b>floods</b>.</i> With a plural subject, they don't: <i>The rivers <b>flood</b>.</i> It feels backward, since an -s usually means plural on a noun, but on a verb it marks the singular.</p>
<p>A few verbs change more: <i>is/are</i>, <i>was/were</i>, <i>has/have</i>, <i>does/do</i>. These are the ones you'll see most often in agreement questions, because the difference is easy to spot in the choices.</p>
<p>Agreement is easy when the subject sits right next to its verb. The SAT makes it hard by putting a long phrase in between, so that another noun ends up next to the blank. Your ear hears that nearby noun and picks the wrong verb. The fix is to find the subject on purpose instead of trusting your ear.</p>
<p><b>Start with the choices.</b> Before reading the sentence, glance at the four choices and ask what's changing. If it's a verb's ending, a helper (<i>is</i>, <i>has</i>, <i>had</i>) or its form (<i>having</i>, <i>to be</i>), run three gates in order:</p>
<ol><li><b>Main verb?</b> Does the clause still need its main verb? If yes, cut every <i>-ing</i> and <i>to</i> form.</li>
<li><b>True subject?</b> Strip the phrases in the way. Singular subject, singular verb; plural, plural.</li>
<li><b>Timeline?</b> Match the time set by the other verbs and dates, unless a clue signals a change.</li></ol>
<p><b>The it/they test.</b> Swap the subject for <i>it</i> or <i>they</i>. Singular verbs go with <i>it</i> (<i>it is, it was, it has, it takes</i>); plural verbs go with <i>they</i> (<i>they are, they were, they have, they take</i>).</p>`
    },
    {
      id: "subject", title: "Finding the true subject",
      short: "Cross out prepositional phrases and extra information. What's left is the subject.",
      body: `<p>Four kinds of phrases hide the subject. None of them can contain it.</p>
<ul><li><b>Prepositional phrases:</b> words starting with <i>of, in, on, from, with, for, near, between, among, by</i>. <i>The box <s>of photographs from the expedition</s> is now in a museum.</i> Subject: box.</li>
<li><b>Extra information between commas or dashes.</b> <i>The captain, <s>along with two sailors,</s> was rescued.</i> <i>Along with, as well as</i> and <i>together with</i> never make a subject plural.</li>
<li><b>Clauses starting with that, which or who.</b> <i>The paintings <s>that the gallery bought last year</s> are on loan.</i> Subject: paintings.</li>
<li><b>Describing phrases built on -ed or -ing words.</b> <i>The maps <s>drawn by the first surveyors</s> are fragile.</i> Subject: maps.</li></ul>
<p>After crossing out, read just the subject and the blank: <i>The box … is</i>, <i>The captain … was</i>, <i>The paintings … are</i>. Your ear is reliable again once the decoys are gone.</p>`,
      lab: { type: "steps", title: "Agreement walkthrough",
        intro: "Step through each sentence.",
        sets: [
          { name: "Long subject", steps: [
            ["The results of the survey of local farmers ___ surprising.", "Cross out the phrases."],
            ["The results [of the survey] [of local farmers] ___ surprising.", "Subject: results (plural)."],
            ["The results … were surprising.", "Plural verb."]] },
          { name: "Who clause", steps: [
            ["The scientist who studies these beetles ___ in Peru this spring.", "Cross out the who clause."],
            ["The scientist [who studies these beetles] ___", "Subject: scientist (singular)."],
            ["The scientist … is working in Peru this spring.", "Singular verb, even though beetles sits next to the blank."]] },
          { name: "Flipped sentence", steps: [
            ["On the top shelf ___ a globe and three old atlases.", "Ask: what was on the top shelf?"],
            ["A globe and three old atlases", "Two things joined by and: plural."],
            ["… were a globe and three old atlases.", "Plural verb."]] }
        ] },
      trap: { title: "Trap: the noun right before the blank", html: `<p>The verb agrees with the subject, not the closest noun. <i>The list of supplies for the trips ______ long</i>: the subject is list, so <b>is</b>, even though trips sits next to the blank.</p>` },
      labs: [ { type: "tap", title: "Strip the crowd",
        intro: "Cross out every phrase standing between the subject and its verb. What's left is the skeleton.",
        rolesBtn: "Show every label",
        sets: [ { name: "1", ask: "Tap each phrase that hides the subject. Then decide the verb.", parts: [["Only", null, false], [" one", "Subject", false, "Keep it: this is the subject. One = singular."], [" of the students", "Cross out", true, "A prepositional phrase. The subject can't be inside it."], [" in the back rows", "Cross out", true, "Another prepositional phrase."], [" ______ a spare calculator."]], done: "Skeleton: Only one ___ a spare calculator. Singular: <b>has</b>, not have." },
{ name: "2", ask: "Tap each phrase that hides the subject. Then decide the verb.", parts: [["The collection", "Subject", false, "Keep it: the subject. Singular."], [" of letters", "Cross out", true, "Prepositional phrase."], [", along with two diaries,", "Cross out", true, "\"Along with\" never makes a subject plural. Lift it out."], [" ______ donated to the library in 1990."]], done: "Skeleton: The collection ___ donated in 1990. Singular and past: <b>was</b>." },
{ name: "3", ask: "Tap each phrase that hides the subject. Then decide the verb.", parts: [["The pattern", "Subject", false, "The subject. Singular."], [", when it was rebuilt from hundreds of tiny threads,", "Cross out", true, "An interrupting clause between commas. The plural \"threads\" is inside it and can't control the verb."], [" ______ the weavers' method."]], done: "Skeleton: The pattern ___ the weavers' method. Singular: <b>reveals</b> (or revealed in a past-tense passage)." },
{ name: "4", ask: "Tap each phrase that hides the subject. Then decide the verb.", parts: [["On the shelf above the fireplace", "Cross out", true, "An opening place phrase. The subject comes after the verb in this flipped sentence."], [" ______ "], ["two silver candlesticks", "Subject", false, "The subject: what sits on the shelf? Two candlesticks. Plural."], ["."]], done: "Flipped order: <b>sit</b> (plural), not sits." } ] } ]
    },
    {
      id: "tricky", title: "Subjects that trick almost everyone",
      short: "Each and every are singular, groups are singular, and in flipped sentences the subject comes after the verb.",
      body: `${SING}
<p><b>Flipped sentences.</b> Sentences that start with <i>There is/There are</i>, or with a place phrase (<i>Under the bridge were…</i>), put the subject after the verb. Ask \"what was there?\" to find it. <i>Under the bridge <b>were</b> a canoe and two paddles</i>: the canoe and paddles were there, so plural.</p>
<p><b>Either/or and neither/nor.</b> Match the verb to the subject closer to it: <i>Neither the students nor the teacher <b>knows</b></i>, but <i>Neither the teacher nor the students <b>know</b></i>.</p>
<p><b>Some, any, none, all, most</b> depend on the noun in the <i>of</i> phrase: <i>Most of the cars <b>are</b> parked</i>, but <i>Most of the evidence <b>is</b> clear</i>. This is the one time you look inside the <i>of</i> phrase.</p>
<p><b>They needs a plural.</b> In everyday speech people say "everyone… they". In SAT grammar questions, <i>they</i>, <i>them</i> and <i>their</i> refer back to a plural noun, so a singular noun like <i>the company</i> takes <i>it</i> and <i>its</i>.</p>`,
      more: `<p><b>Amounts and parts.</b> An amount of money, time or distance treated as one total is singular: <i>Ten dollars <b>is</b> too much for a sandwich. Three hours <b>was</b> enough.</i> With words like <i>half, some, most, all</i> and <i>none</i>, look at the noun after \"of\": <i>Half of the pie <b>is</b> gone</i>, but <i>Half of the pies <b>are</b> gone</i>.</p>
<p><b>Words that look plural but aren't.</b> <i>News, mathematics, physics, economics</i> and the names of single things like a book title or a country (<i>the United States</i>) take singular verbs: <i>The news <b>was</b> good.</i></p>
<p><b>Words that look singular but aren't.</b> Some science words keep their Latin or Greek plurals: <i>data, criteria, phenomena, bacteria</i>. On the SAT, treat <i>criteria</i> and <i>phenomena</i> as plural: <i>The criteria <b>are</b> listed below.</i></p>`,
      labs: [ { type: "sort", title: "Singular or plural?",
        intro: "Decide the number of each subject before choosing a verb.", bins: ["Singular", "Plural"],
        items: [
          ["Neither the director nor the actors", 1, "Neither/nor matches the closer subject: actors, plural."],
          ["Everybody in the three science labs", 0, "Everybody is always singular, whatever follows."],
          ["The committee of regional delegates", 0, "A committee is one group."],
          ["Below the bridge ______ two old canoes", 1, "Flipped sentence: the subject is canoes."],
          ["Both the pianist and the drummer", 1, "A and B is plural."],
          ["Most of the research on sleep", 0, "\"Most\" follows the of-noun: research is singular."],
          ["A number of the volunteers", 1, "\"A number of\" means several: plural."],
          ["The number of volunteers", 0, "\"The number\" is one number: singular."],
          ["Restoring the old murals", 0, "An -ing phrase used as a subject is singular."]
        ] } ]
    },
    {
      id: "verbals", title: "Real verbs and fake verbs",
      short: "Every sentence needs a real, time-stamped verb. Words ending in -ing and phrases starting with to look like verbs but can't run a sentence alone.",
      body: `<p>A <b>finite verb</b> shows time and agrees with a subject: <i>led</i>, <i>remains</i>, <i>has shown</i>. Every independent clause needs one. Three look-alikes can't do that job:</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Form</th><th scope="col">Example</th><th scope="col">Can it be the main verb?</th></tr></thead><tbody>
<tr><th scope="row">Finite verb</th><td style="text-align:left">The images <b>provided</b> evidence.</td><td style="text-align:left">Yes</td></tr>
<tr><th scope="row">-ing word used as a noun</th><td style="text-align:left"><b>Running</b> clears her head.</td><td style="text-align:left">No. As a subject it's singular.</td></tr>
<tr><th scope="row">-ing or -ed word used as a description</th><td style="text-align:left">The <b>rising</b> water; a <b>broken</b> gate</td><td style="text-align:left">No, unless a helper comes first (<i>is rising</i>, <i>was broken</i>)</td></tr>
<tr><th scope="row">to + verb</th><td style="text-align:left">She wanted <b>to explore</b>.</td><td style="text-align:left">Never</td></tr>
</tbody></table></div>
<p>So when the choices are <i>provided</i>, <i>providing</i>, <i>to provide</i> and <i>having provided</i>, ask first: does this clause already have its main verb? If not, only the finite form can work. If it does, the blank needs a description, and a finite verb would create a run-on.</p>
<p>Watch for broken pairs, too: <i>has suggesting</i> and <i>is suggested that</i> mix a helper with the wrong form.</p>`,
      lab: { type: "views", title: "Sentence or fragment?",
        intro: "Swap the word in the blank and see whether the clause holds together.",
        views: [
          { name: "Needs a main verb", html: `<p class="ch-tapbox">In 1953, the X-ray images <span class="ch-blank">______</span> key evidence about the shape of DNA.</p><p class="ch-read"><span class="ok">provided</span><span class="bad">providing</span><span class="bad">to provide</span><span class="bad">having provided</span></p><p>The sentence has a subject (<i>images</i>) and no main verb yet. Only <i>provided</i> is a real, time-stamped verb, and "1953" makes it past.</p>` },
          { name: "Already has one", html: `<p class="ch-tapbox">The images, <span class="ch-blank">______</span> by a young chemist, changed how scientists saw DNA.</p><p class="ch-read"><span class="ok">taken</span><span class="bad">were taken</span><span class="bad">they were taken</span></p><p>The main verb is <i>changed</i>. The blank sits inside a description between commas, so it needs a description form, <i>taken</i>. A finite verb here would jam two clauses together.</p>` },
          { name: "-ing as subject", html: `<p class="ch-tapbox"><span class="ch-hl">Mapping the caves</span> <span class="ch-blank">______</span> three years of careful work.</p><p class="ch-read"><span class="ok">required</span><span class="bad">were requiring</span><span class="bad">requiring</span></p><p>"Mapping the caves" is one activity, so it's singular, and the sentence still needs its main verb.</p>` },
          { name: "Opening description", html: `<p class="ch-tapbox"><span class="ch-blank">______</span> by heavy rain, the trail was closed for a week.</p><p class="ch-read"><span class="ok">Flooded</span><span class="bad">It was flooded</span><span class="bad">Floods</span></p><p>The main clause (<i>the trail was closed</i>) is complete. The blank opens a description of the trail, so it takes a description form. "It was flooded" would make a comma splice.</p>` }
        ] }
    },
    {
      id: "tense", title: "Choosing the tense",
      short: "Let dates and time words decide. Keep the tense steady unless the time actually changes.",
      body: `<p>Tense questions give you every form of one verb (<i>opens, opened, has opened, will open</i>) and ask which one fits the time. Look for clues:</p>
<ul><li><b>A date or \"ago\" in the past:</b> simple past. <i>In 1885, the statue <b>arrived</b> in pieces.</i></li>
<li><b>\"Since\" or \"for\" with an ongoing action:</b> present perfect, has/have + verb. <i>She <b>has coached</b> the team since 2015.</i></li>
<li><b>\"By the time\" with two past events:</b> past perfect, had + verb, for the earlier one. <i>By the time the guests arrived, the cook <b>had finished</b> the soup.</i> With \"before\" or \"after\" the order is already clear, so the simple past works too (<i>Before the guests arrived, the cook finished the soup</i>). The SAT won't make you choose between those two.</li>
<li><b>Facts that are always true, or a text's present-tense narration:</b> simple present. <i>Water <b>boils</b> at 100°C at sea level.</i></li></ul>
<p>When there's no strong clue, match the tense of the other verbs in the passage. A paragraph told in the past stays in the past unless something signals a change.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Time</th><th scope="col">Simple</th><th scope="col">Perfect (finished before a point)</th></tr></thead><tbody>
<tr><th scope="row">Past</th><td style="text-align:left">was, led: done at a past moment</td><td style="text-align:left">had been, had led: earlier than another past event</td></tr>
<tr><th scope="row">Present</th><td style="text-align:left">is, remains: now, habits, facts</td><td style="text-align:left">has been, have led: began in the past and continues</td></tr>
<tr><th scope="row">Future</th><td style="text-align:left">will be, will lead</td><td style="text-align:left">will have been: done before a future point</td></tr>
</tbody></table></div>`,
      more: `<p><b>Why tense consistency matters.</b> Tense tells the reader when things happened. If a story about 1920 suddenly says <i>the mayor announces</i>, the reader wonders whether something changed. Writers do switch tense on purpose (a historian might say <i>this letter <b>shows</b> that the mayor <b>knew</b></i>, because the letter still exists today), but the switch always matches a real change in time. On the SAT, look for that reason before choosing a different tense from the rest of the passage.</p>
<p><b>Would and will.</b> When a past-tense sentence talks about something that was still in the future at that time, use <i>would</i>: <i>In 1960, few people guessed that computers <b>would</b> fit in a pocket.</i></p>`,
      worked: { title: "Worked example: which past?",
        stem: "Before the museum reopened in 2021, workers ______ every one of its 3,000 windows by hand.",
        steps: [
          ["Find the two events.", "The museum reopened (2021), and workers cleaned the windows."],
          ["Which came first?", "The cleaning happened before the reopening."],
          ["Pick the form.", "The earlier of two past events can take had + verb: had cleaned. (Simple past, cleaned, would also be fine after before, but it isn't a choice.)"],
          ["Check the others.", "\"have cleaned\" links to the present; \"clean\" is present; \"will clean\" is future. None fits a 2021 event."]] },
      labs: [ { type: "views", title: "Anchor explorer",
        intro: "Each sentence has an anchor: a date or another verb that fixes the time. Find it, and the tense follows.",
        views: [
          { name: "Earlier past", html: `<p class="ch-tapbox">When the climbers <span class="ch-hl">reached</span> the ridge, the weather station <span class="ch-blank">had recorded</span> a sharp drop in air pressure.</p><p><b>Anchor:</b> <i>reached</i> (past). The drop happened before they arrived, so the earlier event takes <i>had</i> + verb.</p>` },
          { name: "Past into now", html: `<p class="ch-tapbox"><span class="ch-hl">Since 2019</span>, the food bank <span class="ch-blank">has delivered</span> meals to more than 4,000 families.</p><p><b>Anchor:</b> <i>since 2019</i>. It started in the past and is still going: <i>has</i> + verb.</p>` },
          { name: "Allowed shift", html: `<p class="ch-tapbox">The novel <span class="ch-hl">was published in 1925</span>, and it <span class="ch-blank">remains</span> one of the most taught books in schools.</p><p>Two times, two clues: the publishing was in 1925 (past); its popularity is true today (present). A tense shift is fine when the text signals it.</p>` },
          { name: "Always true", html: `<p class="ch-tapbox">In 1662, Robert Boyle showed that a gas <span class="ch-blank">takes up</span> less space when it is squeezed.</p><p>The experiment was in the past, but the rule is a general truth, so it stays in the present.</p>` }
        ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Decoy nouns, long subjects, and tense choices that are all grammatical but only one fits the timeline.",
      body: `<p><b>Decoy nouns.</b> Expect a plural noun right before the blank when the subject is singular, or the other way around. Always cross out to find the real subject.</p>
<p><b>Agreement and tense together.</b> Sometimes two choices have the right number and two have the right tense. Settle number first (singular or plural), cross out two, then settle tense.</p>
<p><b>-ing words and \"to\" forms.</b> Choices like <i>being</i>, <i>having</i>, or <i>to be</i> can't be the main verb. If the sentence needs a main verb, cut them right away.</p>
<p><b>Timing.</b> With the cross-out habit, these take 20 to 40 seconds.</p>`,
      worked: { title: "Worked example: number, then tense",
        stem: "A series of photographs taken by the expedition's guides ______ the camp as it looked in 1923. (Choices: shows / show / showing / have shown)",
        steps: [
          ["Cross out.", "A series [of photographs] [taken by the expedition's guides] ___"],
          ["Number.", "Subject: series, singular. Cut show and have shown."],
          ["Main verb?", "\"showing\" can't be a main verb, so the sentence would have none."],
          ["Answer.", "shows"]] }
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>The collection of letters written by the town's founders ______ now stored in a climate-controlled vault beneath the library.</p>", stem: SE, choices: ["is", "are", "were", "have been"], answer: 0,
      why: ["The subject is collection, which is singular, and the sentence says now.", "\"Are\" agrees with letters or founders, not collection.", "\"Were\" is plural and past, but the sentence says now.", "\"Have been\" is plural."] },
    { lvl: "Easy", passage: "<p>In 1998, after years of fundraising by local families, the town of Elmore ______ its first public library.</p>", stem: SE, choices: ["opened", "opens", "will open", "has opened"], answer: 0,
      why: ["The date 1998 calls for the simple past.", "Present tense doesn't fit an event in 1998.", "Future tense doesn't fit a past date.", "\"Has opened\" doesn't go with a specific past date."] },
    { lvl: "Medium", passage: "<p>Each of the paintings in the gallery's east wing ______ a small card listing the artist's name and the year the work was completed.</p>", stem: SE, choices: ["has", "have", "are given", "display"], answer: 0,
      why: ["The subject is each, which is singular.", "\"Have\" agrees with paintings, not each.", "\"Are\" is plural.", "\"Display\" is plural."] },
    { lvl: "Medium", passage: "<p>Hidden beneath the floorboards of the old farmhouse ______ a stack of handwritten letters and two silver coins from the 1850s.</p>", stem: SE, choices: ["were", "was", "is", "has been"], answer: 0,
      why: ["The subject comes after the verb: a stack and two coins, joined by and, is plural.", "\"Was\" is singular.", "\"Is\" is singular and present.", "\"Has been\" is singular."] },
    { lvl: "Hard", passage: "<p>By the time the rescue team finally reached the mountain hut, the storm ______ for nearly six hours, and snow had buried the trail behind them.</p>", stem: SE, choices: ["had been raging", "has been raging", "is raging", "will have raged"], answer: 0,
      why: ["The storm raged before and up to a past moment (reached), so use had.", "\"Has been\" links to the present, but the story is in the past.", "Present tense breaks from the past-tense story.", "Future tense doesn't fit a past event."] },
    { lvl: "Medium", passage: "<p>Neither the head chef nor her two assistants ______ ever cooked for a crowd as large as the one expected at Saturday's festival.</p>", stem: SE, choices: ["have", "has", "having", "to have"], answer: 0,
      why: ["With neither/nor, the verb matches the closer subject, assistants, which is plural.", "\"Has\" would match chef, but assistants is closer to the verb.", "\"Having\" can't be the main verb.", "\"To have\" can't be the main verb."] },
    { lvl: "Medium", passage: "<p>The number of students who sign up for the coding club each fall ______ grown every year since the school first offered the club in 2016.</p>", stem: SE, choices: ["has", "have", "were", "are"], answer: 0,
      why: ["\"The number of\" is singular, and since 2016 calls for has + verb.", "\"Have\" is plural, but the subject is the number.", "\"Were\" is plural and doesn't pair with grown here.", "\"Are\" is plural and doesn't form the right tense with grown."] },
    { lvl: "Hard", passage: "<p>When archaeologist Lena Fisk finally opened the sealed clay jar in 2019, she discovered that its contents ______ remarkably well preserved for more than two thousand years.</p>", stem: SE, choices: ["had remained", "have remained", "remain", "will have remained"], answer: 0,
      why: ["The preserving went on before a past moment (2019), so had + verb.", "\"Have remained\" links to the present, but the story is set in 2019.", "Present tense breaks the past-tense story.", "Future tense doesn't fit events before 2019."] }
  ],
  takeaway: "Cross out phrases to find the real subject, and remember the tricky ones: each, every, neither and the number of are singular; A and B is plural; either/or matches the closer subject; flipped sentences put the subject last. Then let the time clues pick the tense, using had for the earlier of two past events and has/have for something still going on."
};
