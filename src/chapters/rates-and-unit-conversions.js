// Chapter: Rates and unit conversions (Math, Unit 3: Problem-Solving and Data Analysis, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Rates and unit conversions",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 2",
  minutes: 11,
  lesson: "ratios-rates-and-units",
  next: ["percent-change", "Percentages and percent change"],
  intro: "A rate is a ratio with units, like miles per hour or dollars per pound. Converting units is just multiplying by fractions equal to 1. With one method you can handle any conversion the SAT throws at you.",
  inShort: [
    "A unit rate is an amount per 1: divide the total by the count.",
    "Convert by multiplying by fractions like (60 min / 1 h), arranged so the unwanted units cancel.",
    "Square and cubic units convert with the factor squared or cubed: 1 yd² = 9 ft²."
  ],
  keys: [
    { big: "per = ÷", t: "Unit rate", d: "$9 for 12 pens is $0.75 per pen." },
    { big: "× (60 / 1)", t: "Conversion factor", d: "Units cancel like numbers." },
    { big: "3² = 9", t: "Square units", d: "1 yard = 3 feet, so 1 yd² = 9 ft²." }
  ],
  sections: [
    {
      id: "rates", title: "Unit rates",
      short: "Divide to get an amount per 1 unit, then multiply to scale up.",
      body: `<p>If 12 pens cost $9, one pen costs ${M("9 ÷ 12 = $0.75")}. A car that goes 28 miles per gallon needs ${M("210 ÷ 28 = 7.5")} gallons for 210 miles.</p>
<p>Rates that combine: when two machines work at the same time, add their rates. A printer making 18 pages a minute and another making 12 together make 30 pages a minute.</p>`
    },
    {
      id: "convert", title: "Converting units",
      short: "Write each step as a fraction equal to 1 and cancel units as you go.",
      body: `<p>To turn 45 miles per hour into feet per second:</p>
<p>${M("45 mi/h × 5,280 ft/mi × 1 h/3,600 s = 66 ft/s")}. Miles cancel, hours cancel, feet per second remain.</p>
<p>Writing the units on every number is the whole trick: if they don't cancel, you have a fraction upside down.</p>`,
      lab: { type: "steps", title: "Conversion walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Speed", steps: [
            ["45 miles per hour → feet per second", "Two changes: miles to feet, hours to seconds."],
            ["45 × 5,280 / 3,600", "× 5,280 ft per mile, ÷ 3,600 seconds per hour."],
            ["66 feet per second", "237,600 ÷ 3,600 = 66."]] },
          { name: "Square units", steps: [
            ["3 square yards → square feet", "1 yard = 3 feet, so 1 square yard = 3 × 3 = 9 square feet."],
            ["3 × 9", "Use the squared factor."],
            ["27 square feet", "Not 9: that would be converting a length."]] },
          { name: "Density", steps: [
            ["Aluminum: 2.7 grams per cubic centimeter. Mass of 50 cm³?", "Mass = density × volume."],
            ["2.7 g/cm³ × 50 cm³", "cm³ cancels."],
            ["135 grams", "2.7 × 50 = 135."]] }
        ] },
      trap: { title: "Trap: square units with a linear factor", html: `<p>2 square meters is ${M("2 × 100² = 20,000")} square centimeters. <span class="ch-no">Wrong:</span> ${M("2 × 100 = 200")}.</p>` }
    },
    {
      id: "combine", title: "Rates in word problems",
      short: "Distance = rate × time, and work done = rate × time. Add rates for things working together.",
      body: `<p>The same formula covers travel and work: amount = rate × time. Solve for whichever piece is missing.</p>`,
      worked: { title: "Worked example: two printers",
        stem: "One printer prints 18 pages per minute and another prints 12 pages per minute. Working together, how many minutes will they take to print 450 pages?",
        steps: [
          ["Add the rates.", "18 + 12 = 30 pages per minute."],
          ["Time = amount ÷ rate.", "450 ÷ 30 = 15 minutes."]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: "A pack of 16 granola bars costs $12. What is the cost of one bar, in dollars?", num: 0.75,
      exp: "12 ÷ 16 = 0.75 dollars per bar." },
    { lvl: "Easy", stem: "How many minutes are in 3.5 hours?", choices: ["210", "350", "21", "180"], answer: 0,
      why: ["3.5 × 60 = 210.", "This multiplies by 100 instead of 60.", "This divides by 10 instead of multiplying by 60.", "This counts only the 3 whole hours."] },
    { lvl: "Medium", stem: "A truck travels 21 miles on each gallon of fuel. How many gallons does it use on a 189-mile trip?", num: 9,
      exp: "189 ÷ 21 = 9 gallons." },
    { lvl: "Medium", stem: "A cyclist rides at 22 feet per second. What is this speed in miles per hour? (1 mile = 5,280 feet)", choices: ["15", "32.3", "1.47", "0.25"], answer: 0,
      why: ["22 × 3,600 ÷ 5,280 = 15 miles per hour.", "This multiplies by 5,280 and divides by 3,600: the factors are upside down.", "This is 22 ÷ 15, a conversion factor, not the speed.", "This divides 22 by 88."] },
    { lvl: "Medium", stem: "A rectangular rug has an area of 2 square meters. What is its area in square centimeters? (1 meter = 100 centimeters)", choices: ["20,000", "200", "2,000", "200,000"], answer: 0,
      why: ["1 m² = 100 × 100 = 10,000 cm², so 2 m² = 20,000 cm².", "This uses the length factor 100 instead of 100².", "This uses a factor of 1,000.", "This uses a factor of 100,000."] },
    { lvl: "Hard", stem: "Machine A fills 40 bottles per minute and machine B fills 25 bottles per minute. Machine A starts alone, and after 4 minutes machine B joins it. How many more minutes will it take to finish a total of 680 bottles?", num: 8,
      exp: "In 4 minutes A fills 160, leaving 520. Together they fill 65 per minute: 520 ÷ 65 = 8 minutes." }
  ],
  takeaway: "Find rates by dividing, convert by multiplying fractions equal to 1 so the units cancel, and square or cube the factor for area or volume. For things working together, add the rates."
};
