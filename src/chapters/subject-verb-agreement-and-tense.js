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
<p><b>Let the choices tell you what's being tested.</b> If the four choices are forms of one verb, the question is about one or more of three things. Check each one:</p>
<ul><li><b>Form:</b> the clause may still be missing its working verb. Then <i>-ing</i> words and <i>to</i> forms are out.</li>
<li><b>Number:</b> find the subject once the extras are crossed out, and match it: one thing, singular verb; several, plural verb.</li>
<li><b>Time:</b> the other verbs and any dates set the time. Stay with it unless a clue says the time has changed.</li></ul>
<p><b>Hear the number.</b> Unsure whether a verb form is singular or plural? Put <i>he</i> and then <i>they</i> in front of it. <i>He does, he goes, he was</i> sound right, so those forms are singular; <i>they do, they go, they were</i> are the plural forms.</p>`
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
      labs: [ { type: "tap", title: "Cross out the extras",
        intro: "Cross out every phrase standing between the subject and its verb. What's left is the skeleton.",
        rolesBtn: "Show every label",
        sets: [ { name: "1", ask: "Tap each phrase that hides the subject. Then decide the verb.", parts: [["Neither", "Subject", false, "Keep it: this is the subject. Neither = not either one, singular."], [" of the twins", "Cross out", true, "A prepositional phrase. The subject can't be inside it."], [" in the old photograph", "Cross out", true, "Another prepositional phrase."], [" ______ smiling."]], done: "Skeleton: Neither ___ smiling. Singular: <b>is</b>, not are." },
{ name: "2", ask: "Tap each phrase that hides the subject. Then decide the verb.", parts: [["The collection", "Subject", false, "Keep it: the subject. Singular."], [" of letters", "Cross out", true, "Prepositional phrase."], [", along with two diaries,", "Cross out", true, "\"Along with\" never makes a subject plural. Lift it out."], [" ______ donated to the library in 1990."]], done: "Skeleton: The collection ___ donated in 1990. Singular and past: <b>was</b>." },
{ name: "3", ask: "Tap each phrase that hides the subject. Then decide the verb.", parts: [["The recipe", "Subject", false, "The subject. Singular."], [", which calls for six kinds of peppers,", "Cross out", true, "An interrupting clause between commas. The plural \"peppers\" is inside it and can't control the verb."], [" ______ from the chef's grandmother."]], done: "Skeleton: The recipe ___ from the chef's grandmother. Singular: <b>comes</b> (or came in a past-tense passage)." },
{ name: "4", ask: "Tap each phrase that hides the subject. Then decide the verb.", parts: [["On the shelf above the fireplace", "Cross out", true, "An opening place phrase. The subject comes after the verb in this flipped sentence."], [" ______ "], ["two silver candlesticks", "Subject", false, "The subject: what sits on the shelf? Two candlesticks. Plural."], ["."]], done: "Flipped order: <b>sit</b> (plural), not sits." } ] } ]
    },
    {
      id: "tricky", title: "Subjects that trick almost everyone",
      short: "Each and every are singular, groups are singular, and in flipped sentences the subject comes after the verb.",
      body: `${SING}
<p><b>Flipped sentences.</b> Sentences that start with <i>There is/There are</i>, or with a place phrase (<i>Under the bridge were…</i>), put the subject after the verb. Ask \"what was there?\" to find it. <i>Under the bridge <b>were</b> a canoe and two paddles</i>: the canoe and paddles were there, so plural.</p>
<p><b>Either/or and neither/nor.</b> Match the verb to the subject closer to it: <i>Neither the students nor the teacher <b>knows</b></i>, but <i>Neither the teacher nor the students <b>know</b></i>.</p>
<p><b>Some, any, none, all, most</b> depend on the noun in the <i>of</i> phrase: <i>Some of the apples <b>are</b> bruised</i>, but <i>Some of the milk <b>is</b> sour</i>. This is one of the few times you look inside the <i>of</i> phrase; fractions such as <i>half</i> work the same way.</p>
<p><b>Singular they.</b> The SAT accepts <i>they</i> for one person whose gender is unknown or not stated (<i>If a passenger misses the bus, they can take the next one</i>), and it still takes a plural verb: <i>they are</i>, <i>they were</i>, never <i>they is</i>. But <i>they</i> never stands for a group noun such as <i>committee</i>, <i>team</i> or <i>company</i>, or for a single thing: those take <i>it</i> and <i>its</i>. <i>The company raised <b>its</b> prices</i>, not <i>their</i>.</p>`,
      more: `<p><b>Amounts and parts.</b> An amount of money, time or distance treated as one total is singular: <i>Ten dollars <b>is</b> too much for a sandwich. Three hours <b>was</b> enough.</i> With words like <i>half, some, most, all</i> and <i>none</i>, look at the noun after \"of\": <i>Half of the pie <b>is</b> gone</i>, but <i>Half of the pies <b>are</b> gone</i>.</p>
<p><b>Words that look plural but aren't.</b> <i>News, mathematics, physics, economics</i> and the names of single things like a book title or a country (<i>the United States</i>) take singular verbs: <i>The news <b>was</b> good.</i></p>
<p><b>Words that look singular but aren't.</b> Some science words keep their Latin or Greek plurals: <i>data, criteria, phenomena, bacteria</i>. On the SAT, treat <i>criteria</i> and <i>phenomena</i> as plural: <i>The criteria <b>are</b> listed below.</i></p>`,
      labs: [ { type: "sort", title: "Singular or plural?",
        intro: "Decide the number of each subject before choosing a verb.", bins: ["Singular", "Plural"],
        items: [
          ["Either the drummer or the two singers", 1, "Either/or matches the closer subject: singers, plural."],
          ["Nobody on the four buses", 0, "Nobody is always singular, whatever follows."],
          ["The flock of migrating geese", 0, "A flock is one group; geese is inside the phrase."],
          ["Across the street ______ three new bakeries", 1, "Flipped sentence: the subject is bakeries."],
          ["The kettle and the toaster", 1, "A and B is plural."],
          ["Some of the sand on the beach", 0, "\"Some\" follows the of-noun: sand is singular."],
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
<p>Watch for broken pairs, too: <i>has suggesting</i> and <i>is suggest</i> mix a helper with the wrong form. The working pairs are <i>has suggested</i> and <i>is suggesting</i>.</p>`,
      lab: { type: "views", title: "Real verb check",
        intro: "Swap the word in the blank and see whether the clause holds together.",
        views: [
          { name: "Needs a main verb", html: `<p class="ch-tapbox">In 1907, the town's first telephone exchange <span class="ch-blank">______</span> just forty customers.</p><p class="ch-read"><span class="ok">connected</span><span class="bad">connecting</span><span class="bad">to connect</span><span class="bad">having connected</span></p><p>The sentence has a subject (<i>exchange</i>) and no main verb yet. Only <i>connected</i> is a real, time-stamped verb, and \"1907\" makes it past.</p>` },
          { name: "Already has one", html: `<p class="ch-tapbox">The exchange, <span class="ch-blank">______</span> in a room above the bakery, closed in 1931.</p><p class="ch-read"><span class="ok">housed</span><span class="bad">was housed</span><span class="bad">it was housed</span></p><p>The main verb is <i>closed</i>. The blank sits inside a description between commas, so it needs a description form, <i>housed</i>. A finite verb here would jam two clauses together.</p>` },
          { name: "-ing as subject", html: `<p class="ch-tapbox"><span class="ch-hl">Mapping the caves</span> <span class="ch-blank">______</span> three years of careful work.</p><p class="ch-read"><span class="ok">required</span><span class="bad">were requiring</span><span class="bad">requiring</span></p><p>"Mapping the caves" is one activity, so it's singular, and the sentence still needs its main verb.</p>` },
          { name: "Opening description", html: `<p class="ch-tapbox"><span class="ch-blank">______</span> by a single volunteer in 2015, the garden now feeds forty families.</p><p class="ch-read"><span class="ok">Started</span><span class="bad">It was started</span><span class="bad">Starts</span></p><p>The main clause (<i>the garden now feeds forty families</i>) is complete. The blank opens a description of the garden, so it takes a description form. \"It was started\" would make a comma splice.</p>` }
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
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Time</th><th scope="col">Simple</th><th scope="col">Perfect (relative to another time)</th></tr></thead><tbody>
<tr><th scope="row">Past</th><td style="text-align:left">grew, rained: at a past moment</td><td style="text-align:left">had grown, had rained: before another past event</td></tr>
<tr><th scope="row">Present</th><td style="text-align:left">grows, rains: now, habits, facts</td><td style="text-align:left">has grown, have rained: started in the past and still going</td></tr>
<tr><th scope="row">Future</th><td style="text-align:left">will grow, will rain</td><td style="text-align:left">will have grown: finished before a future point</td></tr>
</tbody></table></div>`,
      more: `<p><b>Why tense consistency matters.</b> Tense tells the reader when things happened. If a story about 1920 suddenly says <i>the mayor announces</i>, the reader wonders whether something changed. Writers do switch tense on purpose (a historian might say <i>this letter <b>shows</b> that the mayor <b>knew</b></i>, because the letter still exists today), but the switch always matches a real change in time. On the SAT, look for that reason before choosing a different tense from the rest of the passage.</p>
<p><b>Would and will.</b> When a past-tense sentence talks about something that was still in the future at that time, use <i>would</i>: <i>In 1960, few people guessed that computers <b>would</b> fit in a pocket.</i></p>`,
      worked: { title: "Worked example: which past?",
        stem: "Before the museum reopened in 2021, workers ______ every one of its 3,000 windows by hand. (Choices: had cleaned / have cleaned / clean / will clean)",
        steps: [
          ["Find the two events.", "The museum reopened (2021), and workers cleaned the windows."],
          ["Which came first?", "The cleaning happened before the reopening."],
          ["Pick the form.", "The earlier of two past events can take had + verb: had cleaned. (Simple past, cleaned, would also be fine after before, but it isn't a choice.)"],
          ["Check the others.", "\"have cleaned\" links to the present; \"clean\" is present; \"will clean\" is future. None fits a 2021 event."]] },
      labs: [ { type: "views", title: "Time-clue finder",
        intro: "Each sentence has a time clue: a date, a time word or another verb. Find it, and the tense follows.",
        views: [
          { name: "Past into now", html: `<p class="ch-tapbox"><span class="ch-hl">Since</span> the bridge reopened, traffic on Mill Road <span class="ch-blank">has fallen</span> by a third.</p><p><b>Clue:</b> <i>since</i>. The drop began in the past and is still true now: <i>has</i> + verb.</p>` },
          { name: "Earlier past", html: `<p class="ch-tapbox"><span class="ch-hl">By the time</span> the ferry docked, the fog <span class="ch-blank">had lifted</span> completely.</p><p><b>Clue:</b> <i>by the time</i> + <i>docked</i> (past). The fog lifted before the ferry docked, so the earlier event takes <i>had</i> + verb.</p>` },
          { name: "Always true", html: `<p class="ch-tapbox">In the early 1600s, Galileo argued that the Earth <span class="ch-blank">orbits</span> the Sun.</p><p>The arguing happened in the past, but the fact is still true, so it stays in the present.</p>` },
          { name: "Signaled shift", html: `<p class="ch-tapbox">The bakery opened in 1952, and it <span class="ch-hl">still</span> <span class="ch-blank">uses</span> its original brick oven.</p><p>Two times, two clues: the opening was in 1952 (past); <i>still</i> says the oven is in use today (present). A tense shift is fine when the text signals it.</p>` }
        ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Decoy nouns, long subjects, and tense choices that are all grammatical but only one fits the timeline.",
      body: `<p><b>Decoy nouns.</b> Expect a plural noun right before the blank when the subject is singular, or the other way around. Always cross out to find the real subject.</p>
<p><b>Agreement and tense together.</b> Sometimes two choices have the right number and two have the right tense. Settle number first (singular or plural), cross out two, then settle tense.</p>
<p><b>-ing words and \"to\" forms.</b> Choices like <i>being</i>, <i>having</i>, or <i>to be</i> can't be the main verb. If the sentence needs a main verb, cut them right away.</p>
<p><b>Timing.</b> With the cross-out habit, these take 20 to 40 seconds.</p>`,
      worked: { title: "Worked example: number, then main verb",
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
    { lvl: "Medium", passage: "<p>Tucked inside the back cover of the old atlas ______ a pressed flower and two faded train tickets from the 1920s.</p>", stem: SE, choices: ["were", "was", "is", "has been"], answer: 0,
      why: ["The subject comes after the verb: a flower and two tickets, joined by and, is plural.", "\"Was\" is singular.", "\"Is\" is singular and present.", "\"Has been\" is singular."] },
    { lvl: "Medium", passage: "<p>Neither the head chef nor her two assistants ______ ever cooked for a crowd as large as the one expected at Saturday's festival.</p>", stem: SE, choices: ["have", "has", "having", "to have"], answer: 0,
      why: ["With neither/nor, the verb matches the closer subject, assistants, which is plural.", "\"Has\" would match chef, but assistants is closer to the verb.", "\"Having\" can't be the main verb.", "\"To have\" can't be the main verb."] },
    { lvl: "Medium", passage: "<p>The number of students who sign up for the coding club each fall ______ grown every year since the school first offered the club in 2016.</p>", stem: SE, choices: ["has", "have", "were", "are"], answer: 0,
      why: ["\"The number of\" is singular, and since 2016 calls for has + verb.", "\"Have\" is plural, but the subject is the number.", "\"Were\" is plural and doesn't pair with grown here.", "\"Are\" is plural and doesn't form the right tense with grown."] },
    { lvl: "Hard", passage: "<p>By the time the rescue team finally reached the mountain hut, the storm ______ for nearly six hours, and snow had buried the trail behind them.</p>", stem: SE, choices: ["had been raging", "has been raging", "is raging", "will have raged"], answer: 0,
      why: ["The storm raged before and up to a past moment (reached), so use had.", "\"Has been\" links to the present, but the story is in the past.", "Present tense breaks from the past-tense story.", "Future tense doesn't fit a past event."] },
    { lvl: "Hard", passage: "<p>When archaeologist Lena Fisk finally opened the sealed clay jar in 2019, she discovered that its contents ______ remarkably well preserved for more than two thousand years.</p>", stem: SE, choices: ["had remained", "have remained", "remain", "will have remained"], answer: 0,
      why: ["The preserving went on before a past moment (2019), so had + verb.", "\"Have remained\" links to the present, but the story is set in 2019.", "Present tense breaks the past-tense story.", "Future tense doesn't fit events before 2019."] }
  ],
  takeaway: "Cross out phrases to find the real subject, and remember the tricky ones: each, every, neither and the number of are singular; A and B is plural; either/or matches the closer subject; flipped sentences put the subject last. Then let the time clues pick the tense, using had for the earlier of two past events and has/have for something still going on."
};
