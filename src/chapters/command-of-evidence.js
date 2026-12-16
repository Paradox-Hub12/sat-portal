// Chapter: Command of evidence, text and data (Reading and Writing, Unit 4: Information and Ideas, chapter 2). Drawn by assets/chapter.js.
// All wording, data and examples are original to this site; people, places and the poem are invented.
const FERRIES = `<div class="ch-wrap"><table class="ch-data"><caption style="caption-side:top;text-align:left;font-weight:700;padding:0 0 6px">Average weekly riders on four ferry routes</caption><thead><tr><th scope="col">Route</th><th scope="col">2015</th><th scope="col">2023</th></tr></thead>
<tbody><tr><th scope="row">North</th><td>1,200</td><td>2,900</td></tr><tr><th scope="row">Harbor</th><td>3,400</td><td>3,600</td></tr><tr><th scope="row">Mill</th><td>800</td><td>2,100</td></tr><tr><th scope="row">East</th><td>2,500</td><td>2,300</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Command of evidence: text and data",
  unit: "Reading and Writing · Unit 4: Information and Ideas · Chapter 2",
  minutes: 12,
  lesson: "command-of-evidence-textual",
  next: ["inferences", "Inferences"],
  intro: "Evidence questions give you a claim and ask what supports it, weakens it or illustrates it. Some use quotations or findings; others use a table or graph. The method is the same: pin down the claim exactly, then test each choice against it.",
  inShort: [
    "Write the claim in your own words, including every part of it (who, what, compared with what).",
    "Support means the choice makes the claim more likely; weaken means less likely. A choice can be true and still irrelevant.",
    "With data, a choice must be accurate to the numbers AND match the claim. Check both."
  ],
  keys: [
    { big: "claim", t: "Pin it down", d: "Every part of it, exactly." },
    { big: "↑ / ↓", t: "Support or weaken", d: "Does it make the claim more or less likely?" },
    { big: "true + relevant", t: "Data choices", d: "Right numbers, right point." }
  ],
  sections: [
    {
      id: "textual", title: "Supporting and weakening a claim",
      short: "The right choice speaks directly to the claim, not just its topic.",
      body: `<p>Claim: <i>honeybees remember the color of the flowers that gave them the most nectar</i>. Support needs bees returning to the color that rewarded them. A finding about how far bees fly, or how much nectar different flowers make, is on topic but doesn't test the claim.</p>`,
      trap: { title: "Trap: the opposite result", html: `<p>One wrong choice often has the right pieces in the wrong order, such as bees favoring the color that gave them the <b>least</b> nectar. Read comparisons slowly.</p>` }
    },
    {
      id: "quotes", title: "Quotations from literature",
      short: "Pick the quotation that shows the exact idea in the claim, not just the same topic.",
      body: `<p>If the claim is that a character feels out of place, the right quotation shows discomfort or not belonging, not merely a description of the setting.</p>`
    },
    {
      id: "data", title: "Using tables and graphs",
      short: "Read the title, labels and units. Then check each choice for accuracy and for fit with the claim.",
      body: `${FERRIES}<p>From this table: North rose by 1,700 riders a week and Harbor by only 200. East is the only route that fell.</p>`,
      lab: { type: "steps", title: "Data walkthrough",
        intro: "Claim: \"The Harbor route stayed the busiest ferry route.\" Use the table above.",
        sets: [
          { name: "Test the claim", steps: [
            ["2015: Harbor 3,400 is the highest.", "Check 2023 too."],
            ["2023: Harbor 3,600 beats North 2,900.", "Highest both years."],
            ["The data support the claim.", "Harbor grew only 200, but the claim is about being busiest, not growing most."]] }
        ] }
    }
  ],
  check: [
    { lvl: "Easy", passage: "<p>Psychologist Oren Halevi hypothesizes that office workers who take a short walk during a break come up with more new ideas afterward than workers who spend the break sitting at their desks.</p>", stem: "Which finding, if true, would most directly support Halevi's hypothesis?", choices: ["Workers who walked during a ten-minute break listed more new uses for a common object afterward than workers who sat.", "Workers who walked during breaks reported enjoying their breaks more than workers who sat did.", "Most office workers in the study said that they prefer to take their breaks in the afternoon.", "Workers who sat during a ten-minute break listed more new uses for a common object afterward than workers who walked."], answer: 0,
      why: ["It compares new ideas after walking and after sitting, as the hypothesis does.", "Enjoyment isn't the same as new ideas.", "Break timing doesn't test the hypothesis.", "This is the opposite of the hypothesis."] },
    { lvl: "Medium", passage: "<p>A team studying Lake Corrin proposes that the lake's summer algae blooms are caused mainly by fertilizer washing in from the farms that surround it.</p>", stem: "Which finding, if true, would most directly weaken the team's proposal?", choices: ["Blooms were just as frequent in years when the nearby farms used almost no fertilizer.", "Blooms were most common in the weeks after heavy rains washed fertilizer into the lake.", "The farms around the lake have grown larger over the past decade.", "Algae blooms can make the water of a lake unsafe for swimming."], answer: 0,
      why: ["If blooms happen without fertilizer, fertilizer probably isn't the main cause.", "This supports the proposal.", "Farm size doesn't test the cause of blooms.", "This is about effects of blooms, not their cause."] },
    { lvl: "Medium", passage: `<p>A transit official claims that the faster boats added in 2018 to the North and Mill routes led to large increases in ridership on those two routes.</p>${FERRIES}`, stem: "Which choice best uses data from the table to support the official's claim?", choices: ["Weekly riders more than doubled on the North and Mill routes but changed only slightly on the other two routes.", "The Harbor route had more weekly riders than any other route in both 2015 and 2023, and its ridership grew by 200 over that time.", "Weekly ridership on the East route fell by 200 between 2015 and 2023.", "In 2023, the Mill route had more weekly riders than the North route, even though Mill had fewer riders than North in 2015."], answer: 0,
      why: ["Accurate, and it shows big growth only where faster boats were added.", "True, but it says nothing about North or Mill.", "True, but it's about a route without faster boats.", "False: Mill had 2,100 and North had 2,900."] },
    { lvl: "Hard", passage: "<p>In a poem, the speaker returns to an empty house where she lived as a child. A student claims that the speaker portrays the house as still feeling alive despite being abandoned.</p>", stem: "Which quotation from the poem most effectively illustrates the student's claim?", choices: ["\"Its windows catch the morning like an eye that slowly opens\"", "\"No one has climbed the stairway since the winter of the flood\"", "\"The garden gate is rusted, and the path is thick with weeds\"", "\"I left the key beneath the stone where we had always left it\""], answer: 0,
      why: ["Comparing the windows to a waking eye makes the house seem alive.", "This shows emptiness, not life.", "This shows neglect, not life.", "This is the speaker's memory, not how the house seems."] }
  ],
  takeaway: "Pin down every part of the claim, then ask whether each choice makes it more or less likely. With data, the choice must be both accurate and on point."
};
