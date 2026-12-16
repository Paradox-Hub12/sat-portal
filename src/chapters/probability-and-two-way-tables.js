// Chapter: Probability and two-way tables (Math, Unit 3: Problem-Solving and Data Analysis, chapter 6). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const TABLE = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col"></th><th scope="col">Dog</th><th scope="col">Cat</th><th scope="col">No pet</th><th scope="col">Total</th></tr></thead>
<tbody><tr><th scope="row">House</th><td>48</td><td>30</td><td>42</td><td>120</td></tr>
<tr><th scope="row">Apartment</th><td>14</td><td>26</td><td>40</td><td>80</td></tr>
<tr class="ch-total"><th scope="row">Total</th><td>62</td><td>56</td><td>82</td><td>200</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Probability and two-way tables",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 6",
  minutes: 17,
  lesson: "probability",
  next: ["sampling-and-study-design", "Sampling, margin of error and study design"],
  intro: "SAT probability is almost always counting: the part you want over the total you are choosing from. The only hard part is picking the right total, and two-way tables are where that matters most. This chapter starts from what a probability means, then covers tables, \"and\" and \"or\", drawing without replacement, and turning a probability into an expected count.",
  inShort: [
    "Probability = favorable outcomes ÷ total outcomes, a number from 0 to 1.",
    "P(not A) = 1 − P(A).",
    "\"Given\" or \"of those who\" shrinks the total to one row or column.",
    "For independent events, multiply. Without replacement, the second fraction changes.",
    "For \"A or B\", add and subtract the overlap. Expected count = probability × number of trials."
  ],
  keys: [
    { big: "part / whole", t: "Probability", d: "Count what you want over what's possible." },
    { big: "given", t: "Pick the total", d: "Use only the row or column named." },
    { big: "×", t: "And (independent)", d: "Multiply the chances." }
  ],
  sections: [
    {
      id: "why", title: "What a probability means",
      short: "The fraction of the time something would happen if you repeated the chance process many times.",
      body: `<p>A probability is a number from 0 to 1 that says how likely something is. 0 means it can't happen, 1 means it's certain, and ${M("1/2")} means it happens half the time in the long run. Probabilities can be written as fractions, decimals or percents: ${M("1/4 = 0.25 = 25%")}.</p>
<p>When every outcome is equally likely, such as a fair die or a name drawn from a hat, the probability is a simple count: ${M("P(event) = (number of outcomes you want) / (total number of outcomes)")}. On the SAT, \"selected at random\" is the signal that every person or item is equally likely.</p>
<p>That makes SAT probability a counting problem with one decision: <b>what is the total</b>? Most wrong answers come from dividing by the wrong total, not from counting the top wrong.</p>`
    },
    {
      id: "basics", title: "\"Not\" and chances from data",
      short: "Use 1 minus when the unwanted outcomes are easier to count, and estimate chances from real counts.",
      body: `<p>A bag has 4 red, 5 blue and 3 green marbles, 12 in all. The chance of drawing blue is ${M("5/12")}. The chance of <b>not</b> blue is ${M("1 − 5/12 = 7/12")}, which is the same as counting the 7 red and green marbles. Using \"1 minus\" is often quicker when the thing you don't want is easier to count.</p>
<p>Probabilities can also come from data. If 18 of the 60 days last spring had rain, the <b>relative frequency</b> of rain was ${M("18/60 = 0.3")}, and that is a reasonable estimate of the chance of rain on a similar spring day.</p>`
    },
    {
      id: "table", title: "Reading a two-way table",
      short: "Every question names a total. Find it before you divide.",
      body: `<p>A two-way table sorts the same people by two features at once. A survey asked 200 people where they live and what pet they have:</p>${TABLE}
<p>Each inner cell counts people with both features (48 people live in a house <i>and</i> have a dog). The totals on the right and bottom add each row and column. The phrase in the question tells you which total is the whole:</p>
<ul><li>\"A person chosen from all 200\": the grand total. P(cat) = ${M("56/200 = 7/25")}.</li>
<li>\"Given apartment\", \"of the apartment residents\", \"if the person lives in an apartment\": the apartment row. P(cat, given apartment) = ${M("26/80 = 13/40")}.</li>
<li>\"Given cat\", \"of the cat owners\": the cat column. P(apartment, given cat) = ${M("26/56 = 13/28")}.</li></ul>`,
      trap: { title: "Trap: the wrong total", html: `<p>\"Of the people with a cat, what fraction live in an apartment?\" <span class="ch-no">Wrong:</span> ${M("26/80")} (that's the apartment row). <span class="ch-yes">Right:</span> ${M("26/56")}, because the group is people with a cat.</p>` }
    },
    {
      id: "combine", title: "And, or, and not",
      short: "Independent \"and\": multiply. \"Or\": add, then subtract what you counted twice.",
      body: `<p><b>And, for independent events.</b> Two events are independent when one doesn't change the chances of the other, like a coin flip and a die roll. Then you multiply. P(heads and a 6) = ${M("1/2 × 1/6 = 1/12")}.</p>
<p><b>Or.</b> Count everything in either group, but don't count the overlap twice. A card is drawn from cards numbered 1 to 12. P(even or greater than 9): evens are 6 cards, greater than 9 is 3 cards (10, 11, 12), and 10 and 12 are in both. So ${M("(6 + 3 − 2)/12 = 7/12")}. In a two-way table, \"house or dog\" is the house row plus the dog column minus the one cell they share.</p>`,
      lab: { type: "steps", title: "Conditional probability walkthrough",
        intro: "Use the pet table above.",
        sets: [
          { name: "No pet, given house", steps: [
            ["The group is \"house\": 120 people.", "Find how many in that row have no pet."],
            ["42 of them have no pet.", "Divide by the row total."],
            ["42 / 120 = 7/20", "Not 42/200 and not 42/82."]] },
          { name: "House, given dog or cat", steps: [
            ["The group: people with a dog or a cat.", "62 + 56 = 118 people."],
            ["Of those, house: 48 + 30 = 78.", "Divide by the group size."],
            ["78 / 118 = 39/59", "Reduce if the choices are reduced."]] }
        ] }
    },
    {
      id: "replace", title: "Without replacement, and expected counts",
      short: "When an item isn't put back, both the count you want and the total drop by one.",
      body: `<p>Drawing two cards from a hand, choosing two students for a committee, taking two snacks from a box: none of these put the first one back, so the second draw has one fewer item. From a jar of 6 lemon and 4 cherry candies, P(two lemons in a row) = ${M("6/10 × 5/9 = 30/90 = 1/3")}. With replacement, it would be ${M("6/10 × 6/10 = 9/25")}.</p>
<p><b>Expected counts.</b> A probability also predicts how many times something will happen. If 30% of a town's voters support a plan, then in a random sample of 250 voters you'd expect about ${M("0.3 × 250 = 75")} supporters. The SAT uses this with survey tables: \"if the results represent all 5,000 residents, about how many…?\" Multiply the table fraction by 5,000.</p>`,
      worked: { title: "Worked example: from a table to a town",
        stem: "Using the pet table, suppose the 200 people surveyed represent a neighborhood of 3,000 people. About how many people in the neighborhood live in a house and have no pet?",
        steps: [
          ["Find the fraction in the survey.", "House and no pet: 42 of 200."],
          ["Scale up.", "42/200 × 3,000 = 0.21 × 3,000."],
          ["Answer.", "About 630 people. (Using 42/120 would answer a different question: the share of house residents only.)"]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Totals hidden in the wording, tables with missing cells, and percents instead of counts.",
      body: `<ul><li><b>Wording that picks the total.</b> \"Given\", \"of those who\", \"if a person is known to\", \"among the\" all shrink the total to one group.</li>
<li><b>Missing cells.</b> Some tables leave cells blank. Fill them first using the row and column totals.</li>
<li><b>Percents in the table.</b> If cells are percents of each row, you can't compare across rows without the row sizes.</li>
<li><b>Overlap in \"or\".</b> Always ask whether some items are in both groups.</li>
<li><b>Answer form.</b> Choices may be reduced fractions, decimals or percents. Convert your answer to match.</li></ul>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Underline the group in the question, find its total, then count.",
      body: `<p>Probability questions should take 30 to 60 seconds. Before dividing, underline the phrase that names the group and circle its total in the table. Then find the count inside that group.</p>
<p>Check that your answer is between 0 and 1, and that a conditional probability uses a total smaller than the grand total. Desmos is only needed to reduce or convert fractions; type ${M("42/120")} to get 0.35.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "Using the pet table, what is the probability that a person chosen at random from all 200 has no pet?", choices: ["41/100", "7/20", "1/2", "59/100"], answer: 0,
      why: ["82 out of 200 = 41/100.", "That's no pet given house, 42/120.", "That's no pet given apartment, 40/80.", "That's 118/200, the people who do have a pet."] },
    { lvl: "Easy", stem: "A coin is flipped and a fair six-sided die is rolled. What is the probability of heads and a 6?", choices: ["1/12", "1/8", "2/3", "1/6"], answer: 0,
      why: ["Independent events: 1/2 × 1/6 = 1/12.", "That would add the denominators.", "That adds the chances instead of multiplying.", "That's only the die."] },
    { lvl: "Medium", stem: "Using the pet table, a person with no pet is chosen at random. What is the probability that this person lives in an apartment?", choices: ["20/41", "1/2", "1/5", "21/41"], answer: 0,
      why: ["40 of the 82 people with no pet: 40/82 = 20/41.", "That's 40/80, no pet given apartment.", "That's 40/200, which uses the grand total.", "That's 42/82, house given no pet."] },
    { lvl: "Medium", stem: "Using the pet table, a dog owner is chosen at random. What is the probability that this person lives in an apartment?", choices: ["7/31", "7/40", "7/100", "24/31"], answer: 0,
      why: ["14 of the 62 dog owners: 14/62 = 7/31.", "That's 14/80, dog given apartment.", "That's 14/200, the grand total.", "That's house given dog, 48/62."] },
    { lvl: "Medium", stem: "A spinner has 10 equal sections numbered 1 to 10. What is the probability of spinning a number that is greater than 6 or odd?", choices: ["7/10", "9/10", "1/2", "2/5"], answer: 0,
      why: ["Greater than 6: 7, 8, 9, 10. Odd: 1, 3, 5, 7, 9. Together: 1, 3, 5, 7, 8, 9, 10, which is 7 numbers.", "That counts 7 and 9 twice.", "That's only the odd numbers.", "That's only greater than 6."] },
    { lvl: "Hard", stem: "Using the pet table, a person who lives in an apartment or has no pet (or both) is chosen at random. What is the probability that this person has a cat?", choices: ["13/61", "13/40", "13/81", "28/61"], answer: 0,
      why: ["The group is 80 + 82 − 40 = 122 people. Only the 26 apartment cat owners are in it, so 26/122 = 13/61.", "That's 26/80, cat given apartment; it leaves out the 42 house residents with no pet.", "That's 26/162: it adds 80 and 82 without taking away the 40 counted twice.", "That's 56/122: it counts all cat owners, but the 30 in houses aren't in the group."] },
    { lvl: "Medium", stem: "A box holds 5 red pens and 3 blue pens. Two pens are taken from the box at random, one after the other, without replacement. What is the probability that both pens are blue?", choices: ["3/28", "9/64", "3/8", "3/56"], answer: 0,
      why: ["3/8 × 2/7 = 6/56 = 3/28.", "That's 3/8 × 3/8, as if the first pen were put back.", "That's only the first pen's chance of being blue. Both draws have to happen.", "That multiplies by 1/7, as if only one blue pen were left."] },
    { lvl: "Hard", stem: "Using the pet table, suppose the 200 people surveyed represent a town of 15,000 people. Based on the survey, about how many people in the town live in an apartment and have a cat?", num: 1950,
      exp: "Apartment and cat: 26 of 200, or 0.13. Scaled to the town: 0.13 × 15,000 = 1,950." }
  ],
  takeaway: "Probability is part over whole. In a two-way table, the words \"given\" or \"of those\" tell you which row or column is the whole. Multiply for independent \"and\" (changing the second fraction without replacement), subtract the overlap for \"or\", and multiply by the population to get an expected count."
};
