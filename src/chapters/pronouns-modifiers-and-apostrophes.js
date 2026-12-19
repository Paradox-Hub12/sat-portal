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
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Number</th><th scope="col">Words</th></tr></thead><tbody>
<tr><th scope="row">Always singular</th><td style="text-align:left">anyone, everybody, someone, nothing, each, either, neither, one</td></tr>
<tr><th scope="row">Always plural</th><td style="text-align:left">both, few, many, several</td></tr>
<tr><th scope="row">Depends on the of-noun</th><td style="text-align:left">all, most, some, any, none: <i>all of the runners</i> (plural), <i>all of the water</i> (singular)</td></tr>
</tbody></table></div>
<p><b>When the pronoun could point two ways, name the noun.</b> If <i>it</i> or <i>they</i> could mean two different things in the sentence, the SAT treats it as wrong, and the right choice usually replaces the pronoun with the specific noun.</p>
<p><b>Singular they.</b> The SAT accepts <i>they</i> for one person whose gender is unknown or not stated (<i>If a passenger misses the bus, they can take the next one</i>), and it still takes a plural verb: <i>they are</i>, <i>they were</i>, never <i>they is</i>. But <i>they</i> never stands for a group noun such as <i>committee</i>, <i>team</i> or <i>company</i>, or for a single thing: those take <i>it</i> and <i>its</i>. <i>The company raised <b>its</b> prices</i>, not <i>their</i>.</p>`,
      more: `<p><b>Unclear pronouns.</b> Even when a pronoun matches in number, it must have only one possible target. <i>Mara called Jess after she got home</i> could mean either person got home. The SAT fixes this by replacing the pronoun with a name or noun. If a choice swaps a vague <i>it</i>, <i>they</i> or <i>this</i> for a specific noun, check whether the original was unclear.</p>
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
      labs: [ { type: "choices", title: "Find the antecedent",
        intro: "Cross out the phrases in the way, find the real antecedent, then choose.",
        sets: [
          { name: "1", stem: `<p>The marching band <s>from the two neighboring towns</s> will play <span class="ch-blank">______</span> last concert of the season on Sunday.</p>`, choices: [["its", true, "One band, one group: singular, so its."], ["their", false, "Tempting because \"towns\" is plural, but it's inside the crossed-out phrase. A band is a group noun, and group nouns take it/its, never they/their."], ["it's", false, "\"It's\" means \"it is\": \"will play it is last concert\" makes no sense."]] },
          { name: "2", stem: `<p>The museum<s>, which reopened after two years of repairs,</s> has expanded <span class="ch-blank">______</span> collection of maps.</p>`, choices: [["its", true, "One museum: singular, and \"its\" (no apostrophe) shows ownership."], ["their", false, "A museum is one institution, not a plural."], ["it's", false, "\"It's\" means \"it is\": \"has expanded it is collection\" makes no sense."]] },
          { name: "3", stem: `<p>The bus nearly hit the delivery van in the narrow street, but <span class="ch-blank">______</span> driver braked just in time.</p>`, choices: [["the bus's", true, "Names exactly which driver: the one driving the bus braked so it wouldn't hit the van. Clear."], ["its", false, "Vague: the bus's driver or the van's? Two nouns compete equally."], ["their", false, "Plural, and still unclear."]] },
          { name: "4", stem: `<p>Neither the coach nor the players had checked <span class="ch-blank">______</span> email before the game was moved.</p>`, choices: [["their", true, "Neither/nor matches the closer noun: players, plural."], ["his or her", false, "That would match \"coach\", but the closer noun is \"players\"."], ["its", false, "Nothing here is an \"it\"."]] }
        ] } ]
    },
    {
      id: "case", title: "I or me, who or whom, it or which",
      short: "A pronoun's form depends on its job in its own clause: doing the action, receiving it, owning something, or starting a description.",
      body: `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Job</th><th scope="col">Pronouns</th></tr></thead><tbody>
<tr><th scope="row">Subject: does the verb</th><td style="text-align:left">I, he, she, we, they, who</td></tr>
<tr><th scope="row">Object: gets the action, or follows a word like <i>to, near, from, about</i></th><td style="text-align:left">me, him, her, us, them, whom</td></tr>
<tr><th scope="row">Possessive: shows an owner, with no apostrophe</th><td style="text-align:left">my, his, her, its, our, their, whose</td></tr>
<tr><th scope="row">Relative: opens a describing clause</th><td style="text-align:left">who, whom, which, that</td></tr>
</tbody></table></div>
<p><b>Two people in the blank.</b> Cover the other person and read what's left. In \"the coach picked Tomas and ___\", you'd say \"picked me\", never \"picked I\": <i>Tomas and me</i>. In \"Tomas and ___ painted the fence\", you'd say \"I painted\": <i>Tomas and I</i>.</p>
<p><b>Who or whom?</b> Rearrange the clause and fill its gap with <i>he</i> or <i>him</i>. If <i>he</i> fits, use <i>who</i>; if <i>him</i> fits, use <i>whom</i>.</p>
<p><b>It or which?</b> This one is really about sentence boundaries. <i>The storm knocked down the old elm, it had stood for two centuries</i> is a comma splice, because \"it had stood for two centuries\" is complete. <i>The storm knocked down the old elm, which had stood for two centuries</i> is correct: \"which\" turns the second half into a description of the elm. <i>That</i> can't open a clause right after a comma like this.</p>`,
      lab: { type: "choices", title: "Pick the pronoun form",
        intro: "Use the tests above on each blank.",
        sets: [
          { name: "who/whom", stem: `<p>The school nurse, <span class="ch-blank">______</span> has worked here for thirty years, retires in June.</p>`, choices: [["who", true, "\"She has worked here for thirty years\": she fits, so who."], ["whom", false, "\"Her has worked here\" is wrong, so not whom."], ["which", false, "\"Which\" is for things, not people."]] },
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
<p><b>The first-noun check.</b> Cover everything before the comma and read the first noun after it: that's what the opening phrase describes. <i>Having missed the last bus, Priya walked home</i> works. <i>Having missed the last bus, Priya's walk home took an hour</i> doesn't: the first noun is really <i>walk</i>, and a walk can't miss a bus.</p>
<p><b>Parallel structure.</b> Items joined by <i>and</i> or <i>or</i>, or listed in a series, must have the same grammatical shape. <span class="ch-no">Wrong:</span> <i>On weekends she likes hiking, swimming and to bake bread.</i> <span class="ch-yes">Right:</span> <i>…hiking, swimming and baking bread.</i> Verbs go with verbs (<i>The crew sanded, primed and painted the fence</i>), <i>-ing</i> words with <i>-ing</i> words, <i>to</i> forms with <i>to</i> forms.</p>`,
      more: `<p><b>Misplaced modifiers in the middle.</b> Describing words also go wrong inside a sentence. <i>She served sandwiches to the guests on paper plates</i> suggests the guests were on the plates. Moving the phrase fixes it: <i>She served the guests sandwiches on paper plates.</i> Words like <i>only, almost</i> and <i>nearly</i> should sit right before what they limit. <i>She only ordered soup</i> says ordering is all she did with the soup; <i>She ordered only soup</i> says soup was the one thing she ordered.</p>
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
      labs: [ { type: "choices", title: "Modifier, comparison and list bench",
        intro: "Sets 1 and 2: ask what the opening phrase describes; that noun must come right after the comma. Set 3: compare like with like. Set 4: keep a list in the same form.",
        sets: [
          { name: "1", stem: `<p>Prized for its sweet-smelling spring blossoms, <span class="ch-blank">______</span></p>`, choices: [["the lilac is a favorite in home gardens.", true, "What is prized for its blossoms? The lilac. It comes first after the comma."], ["gardeners often plant lilacs near their porches.", false, "Gardeners aren't prized for their blossoms."], ["the lilac's branches are often cut for vases.", false, "The first noun is really \"branches\" (the possessive hides it), but the opening phrase describes the whole plant: the lilac."]] },
          { name: "2", stem: `<p>Built in 1889 for a world's fair, <span class="ch-blank">______</span></p>`, choices: [["the tower was meant to stand for only twenty years.", true, "The tower was built in 1889: it comes right after the comma."], ["visitors still climb the tower every day.", false, "Visitors weren't built in 1889."], ["the tower's designers expected it to stand for only twenty years.", false, "\"Designers\" comes first after the comma, and the designers weren't built for the fair."]] },
          { name: "3", stem: `<p>The new library's hours are longer than <span class="ch-blank">______</span></p>`, choices: [["those of the old library.", true, "Hours compared with hours (\"those\" = the hours)."], ["the old library.", false, "Compares hours with a building."], ["the old library is.", false, "Still compares hours with a building."]] },
          { name: "4 (parallel)", stem: `<p>The new trail lets visitors spot herons, <span class="ch-blank">______</span> along the shore, and picnic beside the lake.</p>`, choices: [["walk", true, "Lets visitors spot, walk and picnic: three plain verbs in a row."], ["walking", false, "An -ing word breaks the pattern of plain verbs (spot … picnic)."], ["to walk", false, "A to form breaks the pattern; \"lets visitors to walk\" isn't standard either."]] }
        ] } ]
    },
    {
      id: "apostrophes", title: "Apostrophes and possessives",
      short: "First decide singular or plural, then add 's or '. Pronouns never take an apostrophe to show ownership.",
      body: `${POSS}
<p>Work in two steps. <b>First, how many owners?</b> Read the sentence for clues: <i>several</i>, <i>all of the</i>, <i>each</i>. <b>Then add the ending:</b> 's for one owner or for a plural that doesn't end in s; just ' for a plural that already ends in s.</p>
<p>Many SAT apostrophe questions have <b>two</b> nouns in the blank: <i>the ______ fur</i> might be <i>dog's</i> or <i>dogs'</i>, and a second noun might be plural with no apostrophe at all. Handle each noun separately: does it own something right after it? Only owners get an apostrophe.</p>
<p><b>Two checks for any apostrophe.</b> An apostrophe marks either missing letters or an owner. It never turns a word into a plain plural.</p>
<ol><li><b>Missing letters?</b> If the word stands for two words, use the contraction: <i>it's</i> (it is or it has), <i>they're</i> (they are), <i>who's</i> (who is), <i>you're</i> (you are). A pronoun that owns something never takes an apostrophe: <i>its, their, whose, your</i>.</li>
<li><b>An owner?</b> If the noun owns the word right after it, it needs an apostrophe; then count the owners. If the next word is a verb, or nothing is owned, it's a plain plural with no apostrophe.</li></ol>
<p><b>Check the owner by dropping the ending.</b> Remove the apostrophe and anything after it, and what's left is the owner: <i>parents'</i> → parents (more than one), <i>parent's</i> → parent (one), <i>children's</i> → children.</p>
<p><b>Shared or separate?</b> When two people own one thing together, only the last name takes 's: <i>Lena and Raj's bakery</i> (one bakery, owned by both). When each owns a separate thing, both names take 's: <i>Lena's and Raj's bikes</i> (two bikes, one each).</p>`,
      worked: { title: "Worked example: two nouns in one blank",
        stem: "Each spring, the ______ attract visitors from across the region. (Choices: gardens' tulips / garden's tulips' / gardens tulips' / garden's tulips, where the text is about one garden)",
        steps: [
          ["Take the first noun.", "The text is about one garden, and the garden owns the tulips. One owner: garden's."],
          ["Take the second noun.", "Do the tulips own anything right after them? No, the next word is attract. So tulips is a plain plural with no apostrophe."],
          ["Put them together.", "garden's tulips."],
          ["Check the others.", "gardens' means several gardens; garden's tulips' gives the tulips ownership of nothing; gardens tulips' drops the owner's apostrophe and adds one where nothing is owned."]] },
      labs: [ { type: "sort", title: "Contraction, owner or plural?",
        intro: "Which form fits the blank?", bins: ["Contraction", "Possessive", "Plain plural"],
        items: [
          ["The delegates said ______ ready to vote. (they're / their / theirs)", 0, "\"They are ready\": it expands, so they're."],
          ["The ______ shells were found far from the sea. (snails' / snails / snail's is)", 1, "The shells belong to the snails: owners, plural, so snails'."],
          ["The ______ migrated south in October. (geese / geese's / geeses')", 2, "Next word is a verb (migrated). Nothing is owned: plain plural."],
          ["The company changed ______ logo. (its / it's / its')", 1, "Owned by the company: its, with no apostrophe."],
          ["______ going to present first? (Who's / Whose)", 0, "\"Who is going\": expands, so who's."],
          ["Several ______ arrived late. (students / student's / students')", 2, "Next word is a verb (arrived). Plain plural."],
          ["The ______ lounge was repainted. (teachers' / teachers / teacher's are)", 1, "A lounge shared by many teachers: plural owners, apostrophe after the s."],
          ["______ science project won first prize; the two built it together. (Mina and Jo's / Mina's and Jo's)", 1, "One project owned by both: only the last name takes 's, so Mina and Jo's."]
        ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Long gaps between a pronoun and its noun, opening phrases with four plausible endings, and two nouns in one apostrophe blank.",
      body: `<p><b>Distance.</b> The noun a pronoun replaces may be a full sentence back. Trace it carefully, and cross out phrases that put a different noun closer.</p>
<p><b>Modifier questions with full-clause choices.</b> All four choices are often grammatical sentences. Ignore which one sounds smoothest; only check which noun comes right after the comma.</p>
<p><b>Timing.</b> Pronoun and apostrophe questions take 20 to 30 seconds once you know the two-step habit. Modifier questions take a little longer because the choices are long.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>After months of searching, the software company announced that ______ new headquarters would open in a renovated train station in March.</p>", stem: SE, choices: ["its", "it's", "their", "they're"], answer: 0,
      why: ["One company owns the headquarters: its.", "\"It's\" means it is.", "\"Their\" is plural, but company is singular.", "\"They're\" means they are."] },
    { lvl: "Easy", passage: "<p>After the championship game, the coach collected all of the ______ uniforms so that they could be washed before the awards ceremony.</p>", stem: SE, choices: ["players'", "player's", "players", "player"], answer: 0,
      why: ["Many players own the uniforms: plural owner ending in s takes '.", "\"Player's\" is one player, but all of the uniforms belong to many.", "Ownership needs an apostrophe.", "\"Player\" has no apostrophe to show ownership, and it names only one player."] },
    { lvl: "Easy", passage: "<p>Before the author's visit, the librarian asked Jonah and ______ to set up forty folding chairs in the reading room.</p>", stem: SE, choices: ["me", "I", "myself", "mine"], answer: 0,
      why: ["Cover \"Jonah and\": \"asked me to set up\". The librarian asked, so the object form fits.", "\"Asked I to set up\" is wrong; I is the subject form.", "\"Myself\" only works when I am also the subject (I asked myself).", "\"Mine\" shows ownership, and nothing is owned here."] },
    { lvl: "Medium", passage: "<p>Having studied the region's ancient pottery for more than a decade, ______</p>", stem: SE, choices: ["archaeologist Ruth Mensah could date the fragment at a glance.", "the fragment was dated at a glance by archaeologist Ruth Mensah.", "the date of the fragment was clear at a glance to archaeologist Ruth Mensah.", "archaeologist Ruth Mensah's glance was enough to date the fragment."], answer: 0,
      why: ["Mensah did the studying, and she comes right after the comma.", "This says the fragment studied pottery.", "This says the date studied pottery.", "This says Mensah's glance studied pottery."] },
    { lvl: "Medium", passage: "<p>For the school's spring open house, the art teachers hung the ______ drawings along the main hallway, where visitors could vote for their favorites.</p>", stem: SE, choices: ["children's", "childrens'", "childrens", "children"], answer: 0,
      why: ["Children is already plural and doesn't end in s, so add 's.", "\"Childrens\" isn't a word, so this can't be right.", "Ownership needs an apostrophe, and \"childrens\" isn't a word.", "Ownership needs an apostrophe."] },
    { lvl: "Medium", passage: "<p>To protect its fragile murals from fading in the afternoon sun, ______</p>", stem: SE, choices: ["the museum installed tinted glass in every window.", "tinted glass was installed in every window of the museum.", "every window in the museum now has tinted glass.", "the museum's windows were fitted with tinted glass."], answer: 0,
      why: ["The museum is the one protecting its murals, and it comes right after the comma.", "This says the glass was protecting its own murals.", "This says the windows were protecting the murals and leaves \"its\" pointing at nothing clear.", "The first noun is really \"windows\" (the possessive hides it), and the windows don't own the murals."] },
    { lvl: "Medium", passage: "<p>This year's community award went to a retired electrician ______ the festival organizers credited with keeping the stage lights running through a thunderstorm.</p>", stem: SE, choices: ["whom", "who", "which", "whose"], answer: 0,
      why: ["Inside the clause, the organizers credited him: him fits, so whom.", "\"Who\" is the subject form, but the organizers are the subject of credited; the electrician receives the action.", "\"Which\" is for things, not people.", "\"Whose\" shows ownership and needs a noun after it (whose lights), so the clause falls apart."] },
    { lvl: "Medium", passage: "<p>Volunteers at Saturday's river cleanup will collect plastic from the banks, record what they find, and ______ the totals to a state database by the end of the month.</p>", stem: SE, choices: ["upload", "uploading", "to upload", "they upload"], answer: 0,
      why: ["Will collect, record, and upload: three plain verbs that all follow will.", "An -ing word breaks the series of plain verbs after will.", "\"Will … to upload\" isn't standard; the series needs a plain verb.", "Adding a new subject turns the last item into a clause and breaks the series."] },
    { lvl: "Medium", passage: "<p>Engineers tested two designs for the new footbridge: a steel truss and a timber arch. The city chose ______ because it would cost less to maintain over fifty years.</p>", stem: SE, choices: ["the timber arch", "it", "that one", "the design"], answer: 0,
      why: ["Names the exact design, so the reader knows which one the city chose.", "Two designs were just named, so \"it\" could point to either one.", "\"That one\" could point to either design just as easily.", "\"The design\" still doesn't say which of the two designs."] },
    { lvl: "Hard", passage: "<p>Unlike most frogs, which lay their eggs in ponds or streams, ______</p>", stem: SE, choices: ["the coquí frog of Puerto Rico lays its eggs on land.", "the eggs of Puerto Rico's coquí frog are laid on land.", "Puerto Rico's coquí frog's eggs are laid on land.", "land is where the coquí frog of Puerto Rico lays its eggs."], answer: 0,
      why: ["Frogs are compared with a frog.", "This compares frogs with eggs.", "This also compares frogs with eggs.", "This compares frogs with land."] },
    { lvl: "Hard", passage: "<p>For a school project, the twins interviewed every ______ grandparents about the songs they had learned as children.</p>", stem: SE, choices: ["classmate's", "classmates'", "classmates", "classmate"], answer: 0,
      why: ["\"Every\" points to one classmate at a time, and each classmate owns grandparents: classmate's.", "Every takes a singular noun, so the plural classmates' doesn't fit.", "Ownership needs an apostrophe.", "\"Classmate\" is the right number, but it has no apostrophe to show that the classmate owns the grandparents."] }
  ],
  takeaway: "Find the noun each pronoun replaces and match it in number; test contractions by expanding them. Put the doer right after an opening phrase, and compare like with like. For apostrophes, decide how many owners first, then add 's or '. Its, their and whose never take an apostrophe."
};
