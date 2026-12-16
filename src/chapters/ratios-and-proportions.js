// Chapter: Ratios and proportions (Math, Unit 3: Problem-Solving and Data Analysis, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Ratios and proportions",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 1",
  minutes: 11,
  lesson: "ratios-rates-and-units",
  next: ["rates-and-unit-conversions", "Rates and unit conversions"],
  intro: "Ratios compare amounts, and proportions say two ratios are equal. Together they solve recipe, map, mixture and \"how many of each\" questions in a line or two.",
  inShort: [
    "A ratio a : b compares parts. The whole is a + b parts.",
    "In a proportion a/b = c/d, cross-multiply: ad = bc. Keep the same units in the same positions.",
    "To link two ratios that share a quantity, scale them so the shared quantity matches."
  ],
  keys: [
    { big: "a : b", t: "Parts", d: "a + b parts make the whole." },
    { big: "a/b = c/d", t: "Proportion", d: "Cross-multiply to solve: ad = bc." },
    { big: "Match the middle", t: "Linked ratios", d: "Make the shared term equal, then compare the ends." }
  ],
  sections: [
    {
      id: "ratios", title: "Ratios and parts of a whole",
      short: "Add the ratio numbers to get the total parts, then find the size of one part.",
      body: `<p>If the ratio of boys to girls in a class of 32 is 3 : 5, there are 3 + 5 = 8 parts, so each part is 32 ÷ 8 = 4 students: 12 boys and 20 girls.</p>
<p>A ratio can also be written as a fraction of the whole: boys are ${M("3/8")} of the class. Don't confuse ${M("3/5")} (boys to girls) with ${M("3/8")} (boys to everyone).</p>`,
      lab: { type: "steps", title: "Ratio walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Parts", steps: [
            ["Boys : girls = 3 : 5, 32 students", "Total parts: 3 + 5 = 8."],
            ["32 ÷ 8 = 4 per part", "One part is 4 students."],
            ["12 boys, 20 girls", "3 × 4 and 5 × 4. Check: 12 + 20 = 32 ✓"]] },
          { name: "Proportion", steps: [
            ["4/7 = x/63", "Cross-multiply."],
            ["7x = 252", "4 × 63 = 252."],
            ["x = 36", "Or notice 63 = 7 × 9, so x = 4 × 9."]] },
          { name: "Map scale", steps: [
            ["1 cm on a map = 2.5 km. Two towns are 7.2 cm apart.", "Set up map / real with the same units in the same places."],
            ["1/2.5 = 7.2/d", "cm over km on both sides."],
            ["d = 18 km", "7.2 × 2.5 = 18."]] }
        ] }
    },
    {
      id: "proportions", title: "Setting up proportions",
      short: "Write the same kind of quantity on top in both fractions, and the same kind on the bottom.",
      body: `<p>If 3 liters of blue paint mix with 2 liters of yellow, then for 4.5 liters of blue: ${M("3/2 = 4.5/y")}, so ${M("3y = 9")} and y = 3 liters of yellow.</p>
<p>Before cross-multiplying, check that the units line up: blue over yellow on both sides.</p>`,
      trap: { title: "Trap: mixing part and whole", html: `<p>If juice and water are mixed 2 : 3, juice is ${M("2/5")} of the drink, not ${M("2/3")}. Use part : part or part : whole consistently.</p>` }
    },
    {
      id: "linked", title: "Linked ratios and mixtures",
      short: "When two ratios share a quantity, scale them to the same value for it.",
      body: `<p>If ${M("a : b = 2 : 5")} and ${M("b : c = 3 : 4")}, make b the same in both: multiply the first by 3 and the second by 5. Then ${M("a : b : c = 6 : 15 : 20")}, so ${M("a : c = 6 : 20 = 3 : 10")}.</p>`,
      worked: { title: "Worked example: strengthen a mixture",
        stem: "A 10-liter drink is 30% juice. How many liters of pure juice must be added to make the drink 50% juice?",
        steps: [
          ["Juice now.", "30% of 10 = 3 liters."],
          ["Add x liters of juice.", `Juice becomes 3 + x and the total 10 + x: ${M("(3 + x) / (10 + x) = 0.5")}.`],
          ["Solve.", `${M("3 + x = 5 + 0.5x")}, so ${M("0.5x = 2")} and x = 4.`],
          ["Check.", "7 liters of juice in 14 liters is 50% ✓."]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: "At a shelter, the ratio of cats to dogs is 2 : 3. There are 45 cats and dogs in all. How many cats are there?", num: 18,
      exp: "5 parts make 45, so one part is 9. Cats: 2 × 9 = 18." },
    { lvl: "Easy", stem: `If ${M("5/8 = x/40")}, what is the value of ${M("x")}?`, choices: ["25", "64", "37", "8"], answer: 0,
      why: ["40 is 8 × 5, so x = 5 × 5 = 25.", "This cross-multiplies the wrong pair: 8 × 40 ÷ 5.", "This adds 32 to the top because 40 − 8 = 32.", "8 is the denominator of the first fraction; the scale factor is 5."] },
    { lvl: "Medium", stem: "A paint color mixes blue and yellow in the ratio 5 : 2. How many liters of yellow are needed with 7.5 liters of blue?", num: 3,
      exp: "5/2 = 7.5/y, so 5y = 15 and y = 3." },
    { lvl: "Medium", stem: "On a map, 1 inch represents 12 miles. Two towns are 54 miles apart. How far apart are they on the map, in inches?", choices: ["4.5", "648", "42", "66"], answer: 0,
      why: ["54 ÷ 12 = 4.5 inches.", "This multiplies instead of dividing.", "This subtracts 12.", "This adds 12."] },
    { lvl: "Medium", stem: `If ${M("a : b = 3 : 4")} and ${M("b : c = 6 : 5")}, what is ${M("a : c")}?`, choices: ["9 : 10", "3 : 5", "3 : 4", "5 : 8"], answer: 0,
      why: ["Make b equal 12 in both: a : b : c = 9 : 12 : 10, so a : c = 9 : 10.", "This uses 3 : 5 without matching b.", "This repeats a : b.", "This multiplies across in the wrong way: 3 × 5 and 4 × 6 give 15 : 24, which is 5 : 8."] },
    { lvl: "Hard", stem: "A 12-liter solution is 25% salt. How many liters of water must be added to make it 20% salt?", num: 3,
      exp: "Salt: 0.25 × 12 = 3 liters, which doesn't change. 3 / (12 + w) = 0.20 gives 12 + w = 15, so w = 3." }
  ],
  takeaway: "Turn a ratio into parts of a whole, line up units before cross-multiplying, and scale linked ratios to share a value. In mixtures, track the amount that stays fixed."
};
