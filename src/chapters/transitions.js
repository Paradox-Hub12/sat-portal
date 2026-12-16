// Chapter: Transitions (Reading and Writing, Unit 2: Expression of Ideas, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site; people named in them are invented.
const TQ = "Which choice completes the text with the most logical transition?";

const TABLE = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Relationship</th><th scope="col">Common transitions</th></tr></thead>
<tbody><tr><th scope="row">Contrast</th><td style="text-align:left">however, by contrast, nevertheless, instead</td></tr>
<tr><th scope="row">Cause and effect</th><td style="text-align:left">therefore, as a result, consequently, thus</td></tr>
<tr><th scope="row">Addition</th><td style="text-align:left">moreover, in addition, furthermore, also</td></tr>
<tr><th scope="row">Example</th><td style="text-align:left">for example, for instance, specifically</td></tr>
<tr><th scope="row">Similarity</th><td style="text-align:left">similarly, likewise</td></tr>
<tr><th scope="row">Concession</th><td style="text-align:left">even so, still, granted</td></tr>
<tr><th scope="row">Sequence</th><td style="text-align:left">then, later, finally, subsequently</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Transitions",
  unit: "Reading and Writing · Unit 2: Expression of Ideas · Chapter 1",
  minutes: 10,
  lesson: "transitions",
  next: ["rhetorical-synthesis", "Rhetorical synthesis"],
  intro: "Transition questions are quick points once you stop reading the choices first. Decide how the two ideas relate, name that relationship in one word, then pick the transition that matches.",
  inShort: [
    "Read the sentence before the blank and the sentence with the blank. Ignore the choices until you know the relationship.",
    "Name it: contrast, cause and effect, addition, example, similarity, concession or sequence.",
    "If two choices mean the same thing, neither is the answer."
  ],
  keys: [
    { big: "cover", t: "Hide the choices", d: "Predict the relationship first." },
    { big: "1 word", t: "Name it", d: "Contrast? Result? Example?" },
    { big: "twins", t: "Same meaning", d: "Two synonyms can't both be right." }
  ],
  sections: [
    {
      id: "types", title: "The relationships",
      short: "Almost every transition falls into one of seven groups.",
      body: TABLE
    },
    {
      id: "method", title: "The method",
      short: "Relationship first, choices second.",
      body: `<p>Read the two ideas and ask: does the second one go against the first, follow from it, add to it, give an example of it, or come after it in time?</p>`,
      lab: { type: "steps", title: "Name the relationship",
        intro: "Step through each pair.",
        sets: [
          { name: "Pair 1", steps: [
            ["Everyone expected the exam to be long and difficult. ___ most students finished it early.", "Is the second idea expected or surprising?"],
            ["Surprising: a hard exam usually takes the full time.", "That's contrast."],
            ["However, most students finished it early.", "Not therefore or for example."]] },
          { name: "Pair 2", steps: [
            ["The river flooded the only road into the village. ___ supplies had to arrive by boat.", "Does the second idea follow from the first?"],
            ["Yes: the flood caused the boat deliveries.", "That's cause and effect."],
            ["As a result, supplies had to arrive by boat.", "Not however or similarly."]] }
        ] },
      trap: { title: "Trap: contrast versus concession", html: `<p><i>However</i> says the second idea goes against the first. <i>Even so</i> admits a problem and then goes ahead anyway. If the text says \"this has a cost\" and then \"people still support it\", concession fits best.</p>` }
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Ostriches are the largest living birds, and their small wings cannot lift their heavy bodies off the ground. ______ ostriches can run at speeds of up to 70 kilometers per hour, faster than any other bird on land.</p>", stem: TQ, choices: ["However,", "Therefore,", "For example,", "Similarly,"], answer: 0,
      why: ["Not flying, but running fast: the second idea contrasts with the first.", "Fast running doesn't result from being unable to fly.", "Running fast isn't an example of being unable to fly.", "The two ideas aren't similar."] },
    { lvl: "Easy", passage: "<p>Early Saturday morning, both of the bakery's ovens stopped working, and the repair technician could not arrive until Monday. ______ the bakery sold no bread that weekend.</p>", stem: TQ, choices: ["As a result,", "In contrast,", "For instance,", "Nevertheless,"], answer: 0,
      why: ["The broken ovens caused the bakery to sell no bread.", "Selling no bread doesn't contrast with broken ovens.", "It's not an example of the ovens breaking.", "\"Nevertheless\" would mean the bakery sold bread anyway."] },
    { lvl: "Medium", passage: "<p>Some animals change their appearance with the seasons, which helps them stay hidden from predators. The snowshoe hare of North America, ______ grows a white coat each winter, when the ground is covered in snow, and a brown coat each summer.</p>", stem: TQ, choices: ["for example,", "however,", "in contrast,", "nonetheless,"], answer: 0,
      why: ["The snowshoe hare is one animal that changes with the seasons: an example.", "Nothing here goes against the first idea.", "The hare does the same thing, not something different.", "There's no problem being admitted and then set aside."] },
    { lvl: "Medium", passage: "<p>Novelist Priya Raman spent eleven years writing her first book, revising each chapter dozens of times. ______ she finished the sequel in just eighteen months, drafting most of it during a single winter.</p>", stem: TQ, choices: ["By contrast,", "Likewise,", "Consequently,", "In addition,"], answer: 0,
      why: ["Eleven years versus eighteen months: a contrast.", "The two writing times aren't alike.", "Spending eleven years on one book didn't cause a fast sequel.", "The sequel's speed doesn't simply add to the first point; it contrasts with it."] },
    { lvl: "Hard", passage: "<p>The proposed bus route would add about six minutes to the average rider's commute. ______ city planners expect ridership to rise, because the new route would link two neighborhoods that currently have no direct service.</p>", stem: TQ, choices: ["Even so,", "Therefore,", "In other words,", "Similarly,"], answer: 0,
      why: ["The text admits a cost, then says planners expect success anyway: concession.", "A longer commute wouldn't cause ridership to rise.", "The second sentence doesn't restate the first.", "The two ideas aren't alike."] }
  ],
  takeaway: "Hide the choices, name how the two ideas relate in one word, then pick the transition that fits. When two choices mean the same thing, rule them both out."
};
