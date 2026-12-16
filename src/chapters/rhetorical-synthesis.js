// Chapter: Rhetorical synthesis (Reading and Writing, Unit 2: Expression of Ideas, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site; the library, its town and its architect are invented.
const LIB = `<p>While researching a topic, a student has taken the following notes:</p><ul>
<li>The Hollins Library in the town of Ashford opened in 1911.</li>
<li>It was designed by architect Edith Marlowe.</li>
<li>Its reading room is topped by a glass dome 18 meters wide.</li>
<li>In 2022, the library added a recording studio that patrons can reserve for free.</li>
<li>The studio has been booked more than 3,000 times.</li></ul>`;
const BEES = `<p>While researching a topic, a student has taken the following notes:</p><ul>
<li>The blue orchard bee and the honeybee both pollinate apple and cherry trees.</li>
<li>The blue orchard bee is a solitary species: each female builds and stocks her own nest.</li>
<li>Honeybees live in colonies that can include tens of thousands of bees.</li>
<li>Blue orchard bees are active for only a few weeks each spring.</li></ul>`;
const Q = (goal) => `The student wants to ${goal} Which choice most effectively uses relevant information from the notes to accomplish this goal?`;

module.exports = {
  h1: "Rhetorical synthesis",
  unit: "Reading and Writing · Unit 2: Expression of Ideas · Chapter 2",
  minutes: 9,
  lesson: "rhetorical-synthesis",
  intro: "These questions give you a list of notes and a goal. Every choice is true, so truth can't decide the answer. The only test is whether a choice does exactly what the goal asks.",
  inShort: [
    "Read the goal first, before the notes. It's the last sentence of the question.",
    "Break the goal into parts: emphasize a similarity needs both items and what they share.",
    "Ignore whether a choice is interesting or accurate. Ask only: does it meet every part of the goal?"
  ],
  keys: [
    { big: "goal first", t: "Start at the end", d: "The goal decides everything." },
    { big: "all parts", t: "Check each part", d: "Both items? The right relationship?" },
    { big: "skip notes", t: "Notes are true", d: "Read the notes for what the goal needs, not for detail." }
  ],
  sections: [
    {
      id: "goal", title: "The goal decides",
      short: "Common goals: emphasize a similarity or difference, introduce something to a new audience, present a finding, explain a cause.",
      body: `<p>Underline the key words. <i>Emphasize a difference</i> needs two things and how they differ. <i>Introduce to an audience unfamiliar with</i> it needs a choice that explains what the thing is, not one that assumes the reader already knows.</p>`,
      lab: { type: "steps", title: "Goal walkthrough",
        intro: "Goal: emphasize how long the Hollins Library has served its town.",
        sets: [
          { name: "Check the parts", steps: [
            ["Key words: how long … served", "The answer needs a time span."],
            ["\"The library's dome is 18 meters wide.\"", "No time span. Out."],
            ["\"Since opening in 1911, the Hollins Library has served Ashford for more than a century.\"", "Time span and the town. This meets the goal."]] }
        ] },
      trap: { title: "Trap: the true but off-goal choice", html: `<p>The most detailed choice is often wrong. A sentence packed with facts from the notes still fails if it doesn't do what the goal asks.</p>` }
    },
    {
      id: "audience", title: "Audience goals",
      short: "An unfamiliar audience needs context: what or who the thing is.",
      body: `<p>For readers who have never heard of the library, <i>the Hollins Library, a public library in Ashford</i> works; <i>the dome remains its best-known feature</i> doesn't, because it assumes they know what \"its\" is.</p>`
    }
  ],
  check: [
    { lvl: "Easy", passage: LIB, stem: Q("emphasize how the library has kept up with the times."), choices: ["Although the Hollins Library opened in 1911, it now offers a free recording studio that patrons have booked over 3,000 times.", "The Hollins Library, which architect Edith Marlowe designed, first opened its doors to the public in the town of Ashford in the year 1911.", "The reading room of the Hollins Library is topped by a large glass dome that is 18 meters wide.", "Edith Marlowe designed the Hollins Library, whose reading room has a glass dome that is 18 meters wide."], answer: 0,
      why: ["It pairs the old opening date with a modern addition.", "This gives history but nothing about keeping up with the times.", "This describes the building but shows no change.", "This also describes the original building only."] },
    { lvl: "Medium", passage: LIB, stem: Q("introduce the Hollins Library to an audience unfamiliar with it."), choices: ["The Hollins Library, a public library in Ashford designed by architect Edith Marlowe, opened in 1911.", "In 2022, the studio was added, and since then it has been booked more than 3,000 times.", "Marlowe's glass dome, which stretches 18 meters across, remains the reading room's best-known feature to this day.", "Since 2022, patrons have reserved the free studio more than 3,000 times."], answer: 0,
      why: ["It says what the library is, where it is and when it opened.", "\"The studio\" assumes readers already know about it.", "\"Marlowe\" and \"the reading room\" assume readers know who and what these are.", "This never explains what the library is."] },
    { lvl: "Medium", passage: BEES, stem: Q("emphasize a similarity between the two species."), choices: ["Both the blue orchard bee and the honeybee pollinate apple and cherry trees.", "Blue orchard bees are solitary, while honeybees live in colonies of tens of thousands.", "Each female blue orchard bee builds and stocks a nest of her own.", "Honeybees live in colonies that can include tens of thousands of bees."], answer: 0,
      why: ["It names both species and what they share.", "This is a difference, not a similarity.", "This mentions only one species.", "This mentions only one species."] },
    { lvl: "Hard", passage: BEES, stem: Q("contrast how the two species live."), choices: ["While each female blue orchard bee builds her own nest, honeybees live together in colonies of tens of thousands.", "Blue orchard bees and honeybees both pollinate apple and cherry trees in the spring.", "Blue orchard bees are active for only a few weeks each spring, when apple and cherry trees bloom.", "Like honeybees, blue orchard bees pollinate apple and cherry trees, though blue orchard bees are active for only a few weeks each spring."], answer: 0,
      why: ["It contrasts living alone with living in huge colonies.", "This is a similarity.", "This mentions only one species and isn't about how it lives.", "This leads with a similarity and doesn't contrast how they live."] }
  ],
  takeaway: "Read the goal first and split it into parts. The right choice meets every part; true facts that miss the goal are wrong, however detailed they are."
};
