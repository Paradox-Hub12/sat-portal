// Chapter: Pronouns, modifiers and apostrophes (Reading and Writing, Unit 1: Standard English Conventions, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const SE = "Which choice completes the text so that it conforms to the conventions of Standard English?";

module.exports = {
  h1: "Pronouns, modifiers and apostrophes",
  unit: "Reading and Writing · Unit 1: Standard English Conventions · Chapter 3",
  minutes: 11,
  lesson: "form-structure-and-sense",
  intro: "These three topics share one idea: every word has to point clearly at the right thing. A pronoun points back to a noun, a modifier points at what it describes, and an apostrophe shows who owns what.",
  inShort: [
    "A pronoun must match its noun: one company is it, two violinists are they.",
    "An opening phrase describes whatever comes right after the comma. Put the right person or thing there.",
    "Singular owner: 's (the bird's nest). Plural owner ending in s: s' (the birds' nests). Its (owning) has no apostrophe; it's means it is."
  ],
  keys: [
    { big: "it / they", t: "Pronouns", d: "Match the noun in number." },
    { big: "→ ,", t: "Modifiers", d: "The describer touches what it describes." },
    { big: "'s / s'", t: "Apostrophes", d: "One owner or many." }
  ],
  sections: [
    {
      id: "pronouns", title: "Pronouns",
      short: "Find the noun the pronoun replaces and match it: singular or plural.",
      body: `<p>Companies, teams, cities and committees are singular: <i>The company moved <b>its</b> offices.</i> Two or more people are plural: <i>The two violinists tuned <b>their</b> instruments.</i></p>
<p>Know the look-alikes: <b>its</b> (belonging to it) vs <b>it's</b> (it is); <b>their</b> (belonging to them), <b>there</b> (a place), <b>they're</b> (they are). Test a contraction by expanding it.</p>`
    },
    {
      id: "modifiers", title: "Dangling modifiers",
      short: "Ask who is doing the opening action, and make sure that's the first noun after the comma.",
      body: `<p><span class="ch-no">Wrong:</span> <i>Walking to the station, the rain began to fall.</i> The rain wasn't walking.</p>
<p><span class="ch-yes">Right:</span> <i>Walking to the station, Leo felt the rain begin to fall.</i></p>`,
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
      trap: { title: "Trap: the possessive that hides the subject", html: `<p><i>Having trained for months, <span class="ch-no">the runner's legs</span> felt strong.</i> The legs didn't train. <span class="ch-yes">Right:</span> <i>Having trained for months, the runner felt strong.</i></p>` }
    },
    {
      id: "apostrophes", title: "Apostrophes",
      short: "One owner: add 's. Plural owner ending in s: add '. Plural not ending in s: add 's.",
      body: `<ul><li>one bird's nest, several birds' nests</li><li>the children's drawings, the women's team</li><li>a plain plural owns nothing: <i>the birds sang</i>, no apostrophe</li></ul>`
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
      why: ["Frogs are compared with a frog.", "This compares frogs with eggs.", "This also compares frogs with eggs.", "This compares frogs with land."] }
  ],
  takeaway: "Match each pronoun to its noun, put the doer right after an opening phrase, and use 's for one owner and s' for plural owners ending in s. Its never takes an apostrophe when it shows ownership."
};
