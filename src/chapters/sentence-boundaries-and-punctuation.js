// Chapter: Sentence boundaries and punctuation (Reading and Writing, Unit 1: Standard English Conventions, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const SE = "Which choice completes the text so that it conforms to the conventions of Standard English?";

module.exports = {
  h1: "Sentence boundaries and punctuation",
  unit: "Reading and Writing · Unit 1: Standard English Conventions · Chapter 1",
  minutes: 12,
  lesson: "boundaries",
  next: ["subject-verb-agreement-and-tense", "Subject-verb agreement and verb tense"],
  intro: "Boundary questions are the most common grammar questions on the SAT. Nearly all of them come down to one test: can the words on each side of the blank stand alone as a sentence?",
  inShort: [
    "Two complete sentences can be joined by a period, a semicolon, or a comma plus and, but, or, nor, for, so or yet. A comma alone is an error.",
    "A colon or a single dash must follow a complete sentence. Never put one right after a verb or after such as or including.",
    "Extra information needs matching marks on both sides: two commas, two dashes or two parentheses."
  ],
  keys: [
    { big: ". or ;", t: "Full stop", d: "Both sides must be complete sentences." },
    { big: ", + and/but/so", t: "Comma + joiner", d: "A comma alone can't join two sentences." },
    { big: ": or —", t: "Explain or list", d: "A colon or single dash needs a complete sentence before it." }
  ],
  sections: [
    {
      id: "join", title: "Joining two sentences",
      short: "Period, semicolon, or comma plus a joining word. Never a comma alone.",
      body: `<p>Take two complete sentences: <i>The ferry was late</i> and <i>the passengers waited on the pier</i>. Correct ways to join them:</p>
<ul><li><i>The ferry was late. The passengers waited on the pier.</i></li>
<li><i>The ferry was late; the passengers waited on the pier.</i></li>
<li><i>The ferry was late, so the passengers waited on the pier.</i></li></ul>
<p><span class="ch-no">Wrong:</span> <i>The ferry was late, the passengers waited on the pier.</i> That's a comma splice.</p>
<p>Words like <i>however</i>, <i>therefore</i> and <i>meanwhile</i> are not joining words. Between two sentences they need a semicolon or period in front: <i>The ferry was late; however, the passengers stayed calm.</i></p>`,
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
            ["The forecast called for rain; however, the sky stayed clear all day.", "Semicolon before, comma after."]] }
        ] }
    },
    {
      id: "colon", title: "Colons and dashes",
      short: "Use them after a complete sentence to introduce a list, an example or an explanation.",
      body: `<p><i>The kit includes three tools: a hammer, a level and a tape measure.</i> The part before the colon is a full sentence.</p>
<p><span class="ch-no">Wrong:</span> <i>The kit includes: a hammer, a level and a tape measure.</i> The colon cuts the verb off from its object.</p>
<p>A single dash works like a colon. A pair of dashes works like a pair of commas around extra information.</p>`,
      trap: { title: "Trap: the colon after a verb", html: `<p>If the words before the colon don't make a complete sentence, the colon is wrong. Watch for colons right after <i>is</i>, <i>includes</i>, <i>such as</i> or <i>recorded</i>.</p>` }
    },
    {
      id: "extra", title: "Extra information",
      short: "If you can lift a phrase out and the sentence still works, it needs a matching pair of marks.",
      body: `<p><i>Ilse Brandt, a chemist who grew up in Hamburg, now runs a laboratory in Chicago.</i> The phrase between the commas can be removed. If it opens with a comma, it must close with one, not a dash or semicolon.</p>
<p>Don't put a single comma between a subject and its verb: <span class="ch-no">wrong:</span> <i>The students in the back row, laughed.</i></p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>The trail climbs steeply for the first two ______ the final stretch to the summit is nearly flat.</p>", stem: SE, choices: ["miles, but", "miles, but,", "miles", "miles,"], answer: 0,
      why: ["A comma plus but correctly joins two complete sentences.", "No comma belongs after but here.", "With nothing between them, the two sentences run together.", "A comma alone between two sentences is a comma splice."] },
    { lvl: "Easy", passage: "<p>After months of training, the relay team had just one ______ to finish the race in under four minutes.</p>", stem: SE, choices: ["goal:", "goal;", "goal, which", "goal, and"], answer: 0,
      why: ["A complete sentence comes before the colon, and what follows explains the goal.", "A semicolon needs a complete sentence after it.", "\"Which to finish the race\" has no verb, so the clause doesn't work.", "\"And to finish\" doesn't connect to the sentence."] },
    { lvl: "Medium", passage: "<p>The museum's oldest artifact—a bone flute carved roughly 40,000 years ______ was found in a cave in southern Germany.</p>", stem: SE, choices: ["ago—", "ago,", "ago", "ago;"], answer: 0,
      why: ["The extra information opened with a dash, so it must close with one.", "A comma can't close information that opened with a dash.", "Without a closing mark, the extra information never ends.", "A semicolon can't close extra information."] },
    { lvl: "Medium", passage: "<p>Most spiders catch their food by spinning sticky webs and waiting for insects to fly ______ wolf spiders chase down their prey on the ground, relying on speed and sharp eyesight.</p>", stem: SE, choices: ["in; however,", "in, however,", "in however", "in, however"], answer: 0,
      why: ["Two complete sentences, with however as a transition: semicolon before, comma after.", "Commas alone can't join two sentences, even with however.", "With no punctuation, the sentences run together.", "This is still a comma splice, and however needs a comma after it."] },
    { lvl: "Hard", passage: "<p>For her study of the Ardel River, ecologist Mina Okafor ______ the water temperature, the speed of the current and the number of fish per kilometer at forty sites.</p>", stem: SE, choices: ["recorded", "recorded:", "recorded—", "recorded;"], answer: 0,
      why: ["The verb needs its objects right after it, with no punctuation.", "A colon can't come between a verb and its objects.", "A dash would cut the verb off from its objects.", "The words before the semicolon aren't a complete sentence."] }
  ],
  takeaway: "Cover the blank and test each side. Two complete sentences need a period, a semicolon, or a comma plus a joining word. Colons and dashes need a complete sentence before them, and extra information needs matching marks."
};
