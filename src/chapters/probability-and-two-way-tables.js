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
  minutes: 12,
  lesson: "probability",
  next: ["sampling-and-study-design", "Sampling and study design"],
  intro: "SAT probability is almost always counting: the part you want over the total you are choosing from. The only hard part is picking the right total, and two-way tables are where that matters most.",
  inShort: [
    "Probability = favorable outcomes ÷ total outcomes, a number from 0 to 1.",
    "\"Given\" or \"of those who\" shrinks the total to one row or column.",
    "For independent events, multiply. For \"A or B\", add and subtract the overlap."
  ],
  keys: [
    { big: "part / whole", t: "Probability", d: "Count what you want over what's possible." },
    { big: "given", t: "Pick the total", d: "Use only the row or column named." },
    { big: "×", t: "And (independent)", d: "Multiply the chances." }
  ],
  sections: [
    {
      id: "basics", title: "The basic idea",
      short: "Favorable over total. 0 means impossible, 1 means certain.",
      body: `<p>A bag has 4 red, 5 blue and 3 green marbles. The chance of drawing blue is ${M("5/12")}. The chance of not blue is ${M("1 − 5/12 = 7/12")}.</p>`
    },
    {
      id: "table", title: "Reading a two-way table",
      short: "Every question names a total. Find it before you divide.",
      body: `<p>A survey asked 200 people where they live and what pet they have:</p>${TABLE}
<ul><li>P(cat) uses the grand total: ${M("56/200 = 7/25")}.</li>
<li>P(cat, given apartment) uses the apartment row: ${M("26/80 = 13/40")}.</li>
<li>P(apartment, given cat) uses the cat column: ${M("26/56 = 13/28")}.</li></ul>`,
      trap: { title: "Trap: the wrong total", html: `<p>\"Of the people with a cat, what fraction live in an apartment?\" <span class="ch-no">Wrong:</span> ${M("26/80")} (that's the apartment row). <span class="ch-yes">Right:</span> ${M("26/56")}, because the group is people with a cat.</p>` }
    },
    {
      id: "combine", title: "And, or, and not",
      short: "Independent \"and\": multiply. \"Or\": add, then subtract what you counted twice.",
      body: `<p>Flip a coin and roll a die. P(heads and a 6) = ${M("1/2 × 1/6 = 1/12")}.</p>
<p>A card is drawn from cards numbered 1 to 12. P(even or greater than 9): evens are 6 cards, greater than 9 is 3 cards (10, 11, 12), and 10 and 12 are in both. So ${M("(6 + 3 − 2)/12 = 7/12")}.</p>`,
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
    }
  ],
  check: [
    { lvl: "Easy", stem: "Using the pet table, what is the probability that a person chosen at random from all 200 has a cat?", choices: ["7/25", "13/40", "13/28", "3/10"], answer: 0,
      why: ["56 out of 200 = 7/25.", "That's cat given apartment, 26/80.", "That's apartment given cat, 26/56.", "That's 60/200, not a total in the table."] },
    { lvl: "Easy", stem: "A coin is flipped and a fair six-sided die is rolled. What is the probability of heads and a 6?", choices: ["1/12", "1/8", "2/3", "1/6"], answer: 0,
      why: ["Independent events: 1/2 × 1/6 = 1/12.", "That would add the denominators.", "That adds the chances instead of multiplying.", "That's only the die."] },
    { lvl: "Medium", stem: "Using the pet table, a person who lives in a house is chosen at random. What is the probability that this person has no pet?", choices: ["7/20", "21/100", "21/41", "1/2"], answer: 0,
      why: ["42 of the 120 house residents: 42/120 = 7/20.", "That's 42/200, which uses the grand total.", "That's 42/82, which is house given no pet.", "That's 40/80 for apartments."] },
    { lvl: "Medium", stem: "Using the pet table, a dog owner is chosen at random. What is the probability that this person lives in an apartment?", choices: ["7/31", "7/40", "7/100", "24/31"], answer: 0,
      why: ["14 of the 62 dog owners: 14/62 = 7/31.", "That's 14/80, dog given apartment.", "That's 14/200, the grand total.", "That's house given dog, 48/62."] },
    { lvl: "Medium", stem: "A spinner has 10 equal sections numbered 1 to 10. What is the probability of spinning a number that is greater than 6 or odd?", choices: ["7/10", "9/10", "1/2", "2/5"], answer: 0,
      why: ["Greater than 6: 7, 8, 9, 10. Odd: 1, 3, 5, 7, 9. Together: 1, 3, 5, 7, 8, 9, 10, which is 7 numbers.", "That counts 7 and 9 twice.", "That's only the odd numbers.", "That's only greater than 6."] },
    { lvl: "Hard", stem: "Using the pet table, a person who owns a dog or a cat is chosen at random. What is the probability that this person lives in a house?", choices: ["39/59", "39/100", "39/41", "3/5"], answer: 0,
      why: ["78 house residents among 118 pet owners: 78/118 = 39/59.", "That divides by 200.", "That divides by 82, the no-pet total.", "That's 120/200, all house residents."] }
  ],
  takeaway: "Probability is part over whole. In a two-way table, the words \"given\" or \"of those\" tell you which row or column is the whole. Multiply for independent \"and\", and subtract the overlap for \"or\"."
};
