// Chapter: Pronouns, modifiers and apostrophes (Reading and Writing, Unit 1: Standard English Conventions, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const SE = "Which choice completes the text so that it conforms to the conventions of Standard English?";

const POSS = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Owner</th><th scope="col">Add</th><th scope="col">Example</th></tr></thead>
<tbody>
<tr><th scope="row">One owner</th><td>'s</td><td style="text-align:left">the cat's bowl, the bus's door</td></tr>
<tr><th scope="row">Plural owner ending in s</th><td>'</td><td style="text-align:left">the cats' bowls, the teachers' lounge</td></tr>
<tr><th scope="row">Plural owner not ending in s</th><td>'s</td><td style="text-align:left">the women's team, the mice's nest</td></tr>
<tr><th scope="row">Plain plural (no owning)</th><td>nothing</td><td style="text-align:left">the cats slept</td></tr>
<tr><th scope="row">it / they / who (owning)</th><td>no apostrophe</td><td style="text-align:left">its, their, whose</td></tr>
<tr><th scope="row">Contractions</th><td>' = missing letters</td><td style="text-align:left">it's = it is, they're = they are, who's = who is</td></tr>
</tbody></table></div>`;

module.exports = {
  h1: "Pronouns, modifiers and apostrophes",
  unit: "Reading and Writing · Unit 1: Standard English Conventions · Chapter 3",
  minutes: 22,
  lesson: "form-structure-and-sense",
  intro: "This is the full chapter on three grammar topics that share one idea: every word has to point clearly at the right thing. A pronoun points back to a noun, a modifier points at what it describes, and an apostrophe shows who owns what. You'll learn the rule behind each, the look-alike words the SAT loves, and the sentence shapes that hide the mistakes.",
  inShort: [
    "A pronoun must match the noun it replaces: one company is it, two violinists are they. Find that noun before you choose.",
    "An opening phrase describes whatever comes right after the comma. Put the right person or thing there.",
    "One owner: add 's. A plural owner ending in s: add '. Its, their and whose never take an apostrophe; it's, they're and who's are contractions.",
    "Test a contraction by expanding it. If \"it is\" doesn't fit, the answer is its."
  ],
  keys: [
    { big: "it / they", t: "Pronouns", d: "Match the noun in number, and make sure there's only one noun it could mean." },
    { big: "→ ,", t: "Modifiers", d: "The describer touches what it describes." },
    { big: "'s / s'", t: "Apostrophes", d: "One owner or many. Pronouns never take one." }
  ],
  sections: [
    {
      id: "why", title: "Why pointing matters",
      short: "Pronouns, modifiers and apostrophes are all links. When a link points at the wrong thing, the sentence says something the writer didn't mean.",
      body: `<p>Read this: <i>When the team met the mayor, she thanked them for their work.</i> It's clear who \"she\" and \"them\" are. Now this: <i>The coach told the captain that she would start the next game.</i> Who starts, the coach or the captain? The pronoun has two possible targets, so the sentence is unclear.</p>
<p>Modifiers fail the same way. <i>Covered in mud, the dog's owner washed him in the yard.</i> The phrase \"covered in mud\" sits next to \"the dog's owner\", so the sentence says the owner was muddy. And apostrophes point at owners: <i>the student's notes</i> means one student, while <i>the students' notes</i> means several.</p>
<p>SAT questions on these topics nearly always come down to one question: what does this word point to, and is that what the writer meant?</p>`
    },
    {
      id: "pronouns", title: "Pronoun agreement and clarity",
      short: "Find the noun the pronoun replaces. Singular nouns take it/its; plural nouns take they/their.",
      body: `<p><b>Step 1: find the antecedent</b>, the noun the pronoun stands for. It's usually earlier in the same sentence or the one before. <b>Step 2: match it in number.</b></p>
<ul><li>Companies, teams, cities, schools, committees, bands and agencies are <b>singular</b>: <i>The museum reopened <b>its</b> east wing.</i></li>
<li>Two or more people or things are <b>plural</b>: <i>The two pilots checked <b>their</b> instruments.</i></li>
<li>A noun with a phrase after it keeps its own number: <i>The box of old letters lost <b>its</b> lid</i> (the box, not the letters).</li></ul>
<p><b>Look-alikes.</b> The SAT puts the possessive and the contraction side by side. Expand the contraction to test it:</p>
<ul><li><b>its</b> (belonging to it) vs <b>it's</b> (it is / it has)</li>
<li><b>their</b> (belonging to them) vs <b>they're</b> (they are) vs <b>there</b> (a place)</li>
<li><b>whose</b> (belonging to whom) vs <b>who's</b> (who is)</li></ul>
<p><b>Subject or object?</b> Use <i>who, he, she, they</i> for the one doing the action and <i>whom, him, her, them</i> for the one receiving it. A quick test: if you'd answer with \"him\", the right word is \"whom\".</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Number</th><th scope="col">Words</th></tr></thead><tbody>
<tr><th scope="row">Always singular</th><td style="text-align:left">anyone, everybody, someone, nothing, each, either, neither, one</td></tr>
<tr><th scope="row">Always plural</th><td style="text-align:left">both, few, many, several</td></tr>
<tr><th scope="row">Depends on the of-noun</th><td style="text-align:left">all, most, some, any, none: <i>all of the runners</i> (plural), <i>all of the water</i> (singular)</td></tr>
</tbody></table></div>
<p><b>When the pronoun could point two ways, name the noun.</b> If <i>it</i> or <i>they</i> could mean two different things in the sentence, the SAT treats it as wrong, and the right choice usually replaces the pronoun with the specific noun.</p>`,
      more: `<p><b>Unclear pronouns.</b> Even when a pronoun matches in number, it must have only one possible target. <i>Mara called Jess after she got home</i> could mean either person got home. The SAT fixes this by replacing the pronoun with a name or noun. If a choice swaps a vague <i>it</i>, <i>they</i> or <i>this</i> for a specific noun, check whether the original was unclear.</p>
<p><b>Pronoun case after and.</b> Cover the other person to test: <i>The coach gave the medals to Ana and (I / me).</i> Without Ana, \"gave the medals to me\", so <i>me</i> is right. <i>(She / Her) and her brother built the raft</i>: without the brother, \"She built the raft\", so <i>She</i>.</p>
<p><b>Who and which.</b> Use <i>who</i> for people and <i>which</i> or <i>that</i> for things: <i>the engineer who designed it</i>, <i>the bridge that she designed</i>.</p>`,
      lab: { type: "steps", title: "Pronoun walkthrough",
        intro: "Step through each sentence.",
        sets: [
          { name: "Its or their?", steps: [
            ["The city council postponed ___ vote until the spring.", "Find the noun: city council."],
            ["A council is one group: singular.", "Singular owner: its."],
            ["The city council postponed its vote until the spring.", "Not their, not it's (\"it is vote\" makes no sense)."]] },
          { name: "Phrase in the way", steps: [
            ["The set of encyclopedias had lost ___ index.", "Which noun owns the index?"],
            ["The set (one), not the encyclopedias.", "Cross out \"of encyclopedias\"."],
            ["The set of encyclopedias had lost its index.", "Singular pronoun."]] }
        ] },
      labs: [ { type: "choices", title: "Antecedent stripper",
        intro: "Cross out the phrases in the way, find the real antecedent, then choose.",
        sets: [
          { name: "1", stem: `<p>Each <s>of the runners on the junior team</s> must hand in <span class="ch-blank">______</span> signed permission form by Friday.</p>`, choices: [["his or her", true, "\"Each\" is singular, so it needs a singular pronoun."], ["their", false, "Tempting because \"runners\" is plural, but it's inside the crossed-out phrase. In SAT grammar, \"their\" can't refer to \"each\"."], ["our", false, "The sentence isn't about us."]] },
          { name: "2", stem: `<p>The museum <s>, which reopened after two years of repairs,</s> has expanded <span class="ch-blank">______</span> collection of maps.</p>`, choices: [["its", true, "One museum: singular, and \"its\" (no apostrophe) shows ownership."], ["their", false, "A museum is one institution, not a plural."], ["it's", false, "\"It's\" means \"it is\": \"has expanded it is collection\" makes no sense."]] },
          { name: "3", stem: `<p>The bus nearly hit the delivery van in the narrow street, but <span class="ch-blank">______</span> driver braked just in time.</p>`, choices: [["the van's", true, "Names exactly which driver. Clear."], ["its", false, "Vague: the bus's driver or the van's? Two nouns compete equally."], ["their", false, "Plural, and still unclear."]] },
          { name: "4", stem: `<p>Neither the coach nor the players had checked <span class="ch-blank">______</span> email before the game was moved.</p>`, choices: [["their", true, "Neither/nor matches the closer noun: players, plural."], ["his or her", false, "That would match \"coach\", but the closer noun is \"players\"."], ["its", false, "Nothing here is an \"it\"."]] }
        ] } ]
    },
    {
      id: "case", title: "I or me, who or whom, it or which",
      short: "A pronoun's form depends on its job in its own clause: doing the action, receiving it, owning something, or starting a description.",
      body: `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Job</th><th scope="col">Pronouns</th></tr></thead><tbody>
<tr><th scope="row">Doing the action</th><td style="text-align:left">I, he, she, we, they, who</td></tr>
<tr><th scope="row">Receiving it, or after <i>to, for, with, between</i></th><td style="text-align:left">me, him, her, us, them, whom</td></tr>
<tr><th scope="row">Owning (never an apostrophe)</th><td style="text-align:left">my, his, her, its, our, their, whose</td></tr>
<tr><th scope="row">Starting a description</th><td style="text-align:left">who, whom, which, that</td></tr>
</tbody></table></div>
<p><b>The cover-the-other-person test.</b> In "for Maya and ___", cover "Maya and". You'd say "for me", never "for I". So: <i>for Maya and me</i>. In "Leo and ___ won", you'd say "I won": <i>Leo and I won</i>.</p>
<p><b>Who or whom?</b> Answer the clause with <i>he</i> or <i>him</i>. <i>He</i> → who. <i>Him</i> → whom (both end in m).</p>
<p><b>It or which?</b> This one is really about sentence boundaries. <i>She won the contest, it earned her a scholarship</i> is a comma splice, because "it earned her a scholarship" is complete. <i>She won the contest, which earned her a scholarship</i> is correct: "which" turns the second half into a description. And after a comma, use <i>which</i>, not <i>that</i>.</p>`,
      lab: { type: "choices", title: "Case switchboard",
        intro: "Use the tests above on each blank.",
        sets: [
          { name: "who/whom", stem: `<p>The librarian, <span class="ch-blank">______</span> also runs the chess club, announced the winners.</p>`, choices: [["who", true, "\"He also runs the chess club\": he → who."], ["whom", false, "\"Him also runs the chess club\" is wrong, so not whom."], ["which", false, "\"Which\" is for things, not people."]] },
          { name: "whom", stem: `<p>The scientist <span class="ch-blank">______</span> the committee chose will lead the project.</p>`, choices: [["whom", true, "\"The committee chose him\": him → whom."], ["who", false, "Inside the clause, the scientist receives the action (chose ___), so the object form fits."], ["which", false, "For things, not people."]] },
          { name: "me/I", stem: `<p>The coach gave extra practice time to Dana and <span class="ch-blank">______</span> before the final.</p>`, choices: [["me", true, "Cover \"Dana and\": \"to me\". After \"to\", use the object form."], ["I", false, "\"Gave extra time to I\" is wrong."], ["myself", false, "\"Myself\" only works when I am also the subject (I taught myself)."]] },
          { name: "it/which", stem: `<p>The city planted 5,000 trees last year<span class="ch-blank">______</span> lowered summer temperatures on several streets.</p>`, choices: [[", which", true, "\"Which\" makes the second part a description of the planting, so a comma is enough."], [", it", false, "\"It lowered…\" is a complete sentence: a comma alone between two sentences is a splice."], [", that", false, "\"That\" never comes right after a comma like this."]] }
        ] }
    },
    {
      id: "modifiers", title: "Dangling and misplaced modifiers",
      short: "Ask who is doing the opening action, and make sure that's the first noun after the comma.",
      body: `<p>A <b>modifier</b> is a word or phrase that describes something. When a sentence opens with a describing phrase, English assumes it describes the first noun after the comma. If that noun is wrong, the modifier <b>dangles</b>.</p>
<p><span class="ch-no">Wrong:</span> <i>Walking to the station, the rain began to fall.</i> The rain wasn't walking.<br><span class="ch-yes">Right:</span> <i>Walking to the station, Leo felt the rain begin to fall.</i></p>
<p>Opening phrases come in a few shapes: <i>-ing</i> phrases (<i>Hoping to win</i>), <i>-ed</i> phrases (<i>Built in 1890</i>), <i>to</i> phrases (<i>To reach the summit</i>), descriptions (<i>A gifted pianist</i>) and comparisons (<i>Like her sister</i>, <i>Unlike most deserts</i>). For each, ask \"who or what is this about?\" and put that right after the comma.</p>
<p>Comparisons have an extra rule: compare like with like. <i>Unlike the old bridge, <span class="ch-no">the new bridge's deck</span> is steel</i> compares a bridge with a deck. Fix it so a bridge is compared with a bridge.</p>
<p><b>The taxi rule.</b> Think of the comma after an opening phrase as the curb. Whoever steps out of the taxi first, right after the comma, is the one the phrase describes. <i>After finishing the long hike, Xavier took a nap</i> works. <i>After finishing the long hike, Xavier's nap lasted three hours</i> doesn't: the noun that steps out is <i>nap</i>, and a nap can't hike.</p>
<p><b>Parallel pairs.</b> Items joined by <i>and</i>, <i>or</i> or a list must have the same shape: <i>My brother, a football fan, and my sister, a baseball fan</i>, not <i>…and my sister, who is a baseball fan</i>. Verbs with verbs, <i>-ing</i> with <i>-ing</i>.</p>
<p><b>Like with like.</b> Comparisons must compare the same kind of thing. <i>The rules at my new school are stricter than my old school</i> compares rules to a building. Fix it: <i>…stricter than <b>those at</b> my old school</i>, or <i>…than my old school's</i>.</p>`,
      more: `<p><b>Misplaced modifiers in the middle.</b> Describing words also go wrong inside a sentence. <i>She served sandwiches to the guests on paper plates</i> suggests the guests were on the plates. Moving the phrase fixes it: <i>She served the guests sandwiches on paper plates.</i> Words like <i>only, almost</i> and <i>nearly</i> should sit right before what they limit: <i>He only ate two apples</i> vs <i>He ate only two apples</i>.</p>
<p><b>How to fix a dangling modifier.</b> There are two ways, and the SAT uses both: put the right noun after the comma (<i>Walking to the station, Leo…</i>), or turn the opening phrase into a full clause with its own subject (<i>As Leo walked to the station, the rain…</i>). Either is correct; the error is only when the phrase has no proper target.</p>`,
      lab: { type: "steps", title: "Modifier walkthrough",
        intro: "Step through each opening phrase.",
        sets: [
          { name: "Who reviewed?", steps: [
            ["After reviewing the evidence for two days, ___", "Ask: who reviewed the evidence?"],
            ["People: the jury.", "The jury must come right after the comma."],
            ["…, the jury reached a verdict.", "Not \"a verdict was reached by the jury\": the verdict didn't review anything."]] },
          { name: "Unlike…", steps: [
            ["Unlike most birds, which raise their own young, ___", "Birds must be compared with another bird."],
            ["…, the common cuckoo lays its eggs in other birds' nests.", "Bird compared with bird."],
            ["Not \"the eggs of the cuckoo…\"", "That compares birds with eggs."]] }
        ] },
      trap: { title: "Trap: the possessive that hides the subject", html: `<p><i>Having trained for months, <span class="ch-no">the runner's legs</span> felt strong.</i> The noun right after the comma is legs, and the legs didn't train. <span class="ch-yes">Right:</span> <i>Having trained for months, the runner felt strong.</i> A possessive (<i>the runner's</i>) is a describer, not the subject.</p>` },
      labs: [ { type: "choices", title: "Taxi rule bench",
        intro: "Ask what the opening phrase describes. That noun must come right after the comma.",
        sets: [
          { name: "1", stem: `<p>Widely seen as a simple way to cut waste, <span class="ch-blank">______</span></p>`, choices: [["composting is now encouraged by many towns.", true, "What is seen as a way to cut waste? Composting. It steps out first."], ["many towns now encourage composting.", false, "Towns aren't a way to cut waste."], ["many towns' rules now encourage composting.", false, "The noun after the comma is really \"rules\" (the possessive hides it). Rules aren't a way to cut waste."]] },
          { name: "2", stem: `<p>Built in 1889 for a world's fair, <span class="ch-blank">______</span></p>`, choices: [["the tower was meant to stand for only twenty years.", true, "The tower was built in 1889: it comes right after the comma."], ["visitors still climb the tower every day.", false, "Visitors weren't built in 1889."], ["the tower's designers expected it to stand for only twenty years.", false, "\"Designers\" steps out first, and the designers weren't built for the fair."]] },
          { name: "3", stem: `<p>The new library's hours are longer than <span class="ch-blank">______</span></p>`, choices: [["those of the old library.", true, "Hours compared with hours (\"those\" = the hours)."], ["the old library.", false, "Compares hours with a building."], ["the old library is.", false, "Still compares hours with a building."]] }
        ] } ]
    },
    {
      id: "apostrophes", title: "Apostrophes and possessives",
      short: "First decide singular or plural, then add 's or '. Pronouns never take an apostrophe to show ownership.",
      body: `${POSS}
<p>Work in two steps. <b>First, how many owners?</b> Read the sentence for clues: <i>several</i>, <i>all of the</i>, <i>each</i>. <b>Then add the ending:</b> 's for one owner or for a plural that doesn't end in s; just ' for a plural that already ends in s.</p>
<p>Many SAT apostrophe questions have <b>two</b> nouns in the blank: <i>the ______ fur</i> might be <i>dog's</i> or <i>dogs'</i>, and a second noun might be plural with no apostrophe at all. Handle each noun separately: does it own something right after it? Only owners get an apostrophe.</p>
<p><b>The two-question gate.</b> An apostrophe has only two jobs, and it never makes a plural.</p>
<ol><li><b>Can it expand into two words?</b> <i>it is, they are, who is, you are</i> → <i>it's, they're, who's, you're</i>. If not, pronouns never take an apostrophe to own something: <i>its, their, whose, your</i>.</li>
<li><b>Does the noun own the next word?</b> If yes, it needs an apostrophe (then count the owners). If the next word is a verb or nothing at all, it's a plain plural: no apostrophe.</li></ol>`,
      worked: { title: "Worked example: two nouns in one blank",
        stem: "Each spring, the ______ attract visitors from across the region. (Choices: gardens' tulips / garden's tulips' / gardens tulips' / garden's tulips, where the text is about one garden)",
        steps: [
          ["Take the first noun.", "The text is about one garden, and the garden owns the tulips. One owner: garden's."],
          ["Take the second noun.", "Do the tulips own anything right after them? No, the next word is attract. So tulips is a plain plural with no apostrophe."],
          ["Put them together.", "garden's tulips."],
          ["Check the others.", "gardens' means several gardens; garden's tulips' gives the tulips ownership of nothing; gardens tulips' drops the owner's apostrophe and adds one where nothing is owned."]] },
      labs: [ { type: "sort", title: "Run the gate",
        intro: "Which form fits the blank?", bins: ["Contraction", "Possessive", "Plain plural"],
        items: [
          ["The committee said ______ ready to vote. (they're / their / theirs)", 0, "\"They are ready\": it expands, so they're."],
          ["The ______ shells were found far from the sea. (snails' / snails / snail's is)", 1, "The shells belong to the snails: owners, plural, so snails'."],
          ["The ______ migrated south in October. (geese / geese's / geeses')", 2, "Next word is a verb (migrated). Nothing is owned: plain plural."],
          ["The company changed ______ logo. (its / it's / its')", 1, "Owned by the company: its, with no apostrophe."],
          ["______ going to present first? (Who's / Whose)", 0, "\"Who is going\": expands, so who's."],
          ["Several ______ arrived late. (students / student's / students')", 2, "Next word is a verb (arrived). Plain plural."],
          ["The ______ lounge was repainted. (teachers' / teachers / teacher's are)", 1, "A lounge shared by many teachers: plural owners, apostrophe after the s."]
        ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Long gaps between a pronoun and its noun, opening phrases with four plausible endings, and two nouns in one apostrophe blank.",
      body: `<p><b>Distance.</b> The noun a pronoun replaces may be a full sentence back. Trace it carefully, and cross out phrases that put a different noun closer.</p>
<p><b>Modifier questions with full-clause choices.</b> All four choices are often grammatical sentences. Ignore which one sounds smoothest; only check which noun comes right after the comma.</p>
<p><b>Singular \"they\".</b> When a sentence refers to one person whose gender isn't given, <i>they</i> is accepted in modern usage. You're unlikely to be tested on it, so don't overthink it.</p>
<p><b>Timing.</b> Pronoun and apostrophe questions take 20 to 30 seconds once you know the two-step habit. Modifier questions take a little longer because the choices are long.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>After months of searching, the software company announced that ______ new headquarters would open in a renovated train station in March.</p>", stem: SE, choices: ["its", "it's", "their", "they're"], answer: 0,
      why: ["One company owns the headquarters: its.", "\"It's\" means it is.", "\"Their\" is plural, but company is singular.", "\"They're\" means they are."] },
    { lvl: "Easy", passage: "<p>After the championship game, the coach collected all of the ______ uniforms so that they could be washed before the awards ceremony.</p>", stem: SE, choices: ["players'", "player's", "players", "players's"], answer: 0,
      why: ["Many players own the uniforms: plural owner ending in s takes '.", "\"Player's\" is one player, but all of the uniforms belong to many.", "Ownership needs an apostrophe.", "\"Players's\" is not a standard form."] },
    { lvl: "Medium", passage: "<p>Having studied the region's ancient pottery for more than a decade, ______</p>", stem: SE, choices: ["archaeologist Ruth Mensah could date the fragment at a glance.", "the fragment was dated at a glance by archaeologist Ruth Mensah.", "the date of the fragment was clear at a glance to archaeologist Ruth Mensah.", "archaeologist Ruth Mensah's glance was enough to date the fragment."], answer: 0,
      why: ["Mensah did the studying, and she comes right after the comma.", "This says the fragment studied pottery.", "This says the date studied pottery.", "This says Mensah's glance studied pottery."] },
    { lvl: "Medium", passage: "<p>For the school's spring open house, the art teachers hung the ______ drawings along the main hallway, where visitors could vote for their favorites.</p>", stem: SE, choices: ["children's", "childrens'", "childrens", "children"], answer: 0,
      why: ["Children is already plural and doesn't end in s, so add 's.", "\"Childrens\" isn't a word, so this can't be right.", "Ownership needs an apostrophe, and \"childrens\" isn't a word.", "Ownership needs an apostrophe."] },
    { lvl: "Hard", passage: "<p>Unlike most frogs, which lay their eggs in ponds or streams, ______</p>", stem: SE, choices: ["the coquí frog of Puerto Rico lays its eggs on land.", "the eggs of Puerto Rico's coquí frog are laid on land.", "Puerto Rico's coquí frog's eggs are laid on land.", "land is where the coquí frog of Puerto Rico lays its eggs."], answer: 0,
      why: ["Frogs are compared with a frog.", "This compares frogs with eggs.", "This also compares frogs with eggs.", "This compares frogs with land."] },
    { lvl: "Easy", passage: "<p>The orchestra's oldest violin, made in Italy in the 1700s, is so fragile that ______ case is kept in a humidity-controlled room between concerts.</p>", stem: SE, choices: ["its", "it's", "their", "they're"], answer: 0,
      why: ["The case belongs to the violin, one thing: its.", "\"It's\" means it is, and \"it is case\" makes no sense.", "\"Their\" is plural, but the violin is singular.", "\"They're\" means they are."] },
    { lvl: "Medium", passage: "<p>Built in 1891 to carry grain to the coast, ______</p>", stem: SE, choices: ["the railway now carries mostly tourists through the valley.", "tourists now ride the railway through the valley.", "the valley is now crossed each day by tourists riding the old railway.", "the railway's passengers are now mostly tourists."], answer: 0,
      why: ["The railway was built in 1891, and it comes right after the comma.", "This says tourists were built in 1891.", "This says the valley was built to carry grain.", "This says the passengers were built in 1891."] },
    { lvl: "Hard", passage: "<p>For a school project, the twins interviewed every ______ grandparents about the songs they had learned as children.</p>", stem: SE, choices: ["classmate's", "classmates'", "classmates", "classmates's"], answer: 0,
      why: ["\"Every\" points to one classmate at a time, and each classmate owns grandparents: classmate's.", "Every takes a singular noun, so the plural classmates' doesn't fit.", "Ownership needs an apostrophe.", "\"Classmates's\" is not a standard form."] }
  ],
  takeaway: "Find the noun each pronoun replaces and match it in number; test contractions by expanding them. Put the doer right after an opening phrase, and compare like with like. For apostrophes, decide how many owners first, then add 's or '. Its, their and whose never take an apostrophe."
};
