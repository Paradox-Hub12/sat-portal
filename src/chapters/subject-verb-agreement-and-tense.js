// Chapter: Subject-verb agreement and verb tense (Reading and Writing, Unit 1: Standard English Conventions, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const SE = "Which choice completes the text so that it conforms to the conventions of Standard English?";

module.exports = {
  h1: "Subject-verb agreement and verb tense",
  unit: "Reading and Writing · Unit 1: Standard English Conventions · Chapter 2",
  minutes: 11,
  lesson: "form-structure-and-sense",
  next: ["pronouns-modifiers-and-apostrophes", "Pronouns, modifiers and apostrophes"],
  intro: "When all four choices are forms of the same verb, the question is about agreement or tense. The SAT hides the real subject behind long phrases, so the skill is finding it fast.",
  inShort: [
    "Find the true subject by crossing out phrases like of the…, along with… and anything between commas.",
    "Each, every, one of and either are singular. Two subjects joined by and are plural.",
    "Match the tense to the time clues around the blank. Use had + verb for an action that happened before another past action."
  ],
  keys: [
    { big: "cross out", t: "Find the subject", d: "It's never inside a phrase." },
    { big: "each = 1", t: "Singular words", d: "Each, every, one of, either." },
    { big: "had + verb", t: "Earlier past", d: "Before another past event." }
  ],
  sections: [
    {
      id: "subject", title: "Finding the real subject",
      short: "Cross out prepositional phrases and extra information. What's left is the subject.",
      body: `<p><i>The box <s>of photographs from the expedition</s> is now in a museum.</i> Cross out <i>of photographs from the expedition</i> and the subject is <b>box</b>: singular, so <b>is</b>.</p>
<p>Phrases like <i>along with</i>, <i>as well as</i> and <i>together with</i> don't make a subject plural: <i>The captain, along with two sailors, <b>was</b> rescued.</i></p>`,
      trap: { title: "Trap: the noun right before the blank", html: `<p>The verb agrees with the subject, not the closest noun. <i>The list of supplies for the trips ______ long</i>: the subject is list, so <b>is</b>, even though trips sits next to the blank.</p>` }
    },
    {
      id: "tricky", title: "Tricky subjects",
      short: "Each and every are singular. In flipped sentences, the subject comes after the verb.",
      body: `<ul><li><i>Each of the runners <b>has</b> a number.</i> (Each is the subject.)</li>
<li><i>The team <b>is</b> traveling.</i> (One team, even with many players.)</li>
<li><i>Under the bridge <b>were</b> a canoe and two paddles.</i> The sentence is flipped; the subject, a canoe and two paddles, comes after the verb and is plural.</li></ul>`,
      lab: { type: "steps", title: "Agreement walkthrough",
        intro: "Step through each sentence.",
        sets: [
          { name: "Long subject", steps: [
            ["The results of the survey of local farmers ___ surprising.", "Cross out the phrases."],
            ["The results [of the survey] [of local farmers] ___ surprising.", "Subject: results (plural)."],
            ["The results … were surprising.", "Plural verb."]] },
          { name: "Flipped sentence", steps: [
            ["On the top shelf ___ a globe and three old atlases.", "Ask: what was on the top shelf?"],
            ["A globe and three old atlases", "Two things joined by and: plural."],
            ["… were a globe and three old atlases.", "Plural verb."]] }
        ] }
    },
    {
      id: "tense", title: "Verb tense",
      short: "Let the time clues decide. Keep tense steady unless the time changes.",
      body: `<p>Dates and words like <i>yesterday</i>, <i>currently</i> or <i>since 2010</i> set the tense. <i>Since</i> and <i>for</i> with an ongoing action call for <b>has/have</b>: <i>She <b>has worked</b> there since 2010.</i></p>
<p>For an action finished before another past action, use <b>had</b>: <i>By the time the guests arrived, the cook <b>had finished</b> the soup.</i></p>`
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
      why: ["The storm raged before and up to a past moment (reached), so use had.", "\"Has been\" links to the present, but the story is in the past.", "Present tense breaks from the past-tense story.", "Future tense doesn't fit a past event."] }
  ],
  takeaway: "Cross out phrases to find the real subject, treat each and every as singular, and look for flipped sentences. Then let the time clues pick the tense, using had for the earlier of two past actions."
};
