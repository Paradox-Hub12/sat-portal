// Chapter: Rates and unit conversions (Math, Unit 3: Problem-Solving and Data Analysis, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Rates and unit conversions",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 2",
  minutes: 17,
  lesson: "ratios-rates-and-units",
  next: ["percent-change", "Percentages and percent change"],
  intro: "A rate is a ratio with units, like miles per hour or dollars per pound. Converting units is just multiplying by fractions equal to 1. This chapter builds one method that handles any conversion, then uses it on the rate questions the SAT likes most: travel, work, density, and \"which is the better deal\".",
  inShort: [
    "A unit rate is an amount per 1: divide the total by the count.",
    "Convert by multiplying by fractions like (60 min / 1 h), arranged so the unwanted units cancel.",
    "Square and cubic units convert with the factor squared or cubed: 1 yd² = 9 ft².",
    "Amount = rate × time, for travel and for work. Things working together add their rates.",
    "Average speed is total distance ÷ total time, not the average of the speeds."
  ],
  keys: [
    { big: "per = ÷", t: "Unit rate", d: "$9 for 12 pens is $0.75 per pen." },
    { big: "× (60 / 1)", t: "Conversion factor", d: "Units cancel like numbers." },
    { big: "3² = 9", t: "Square units", d: "1 yard = 3 feet, so 1 yd² = 9 ft²." }
  ],
  sections: [
    {
      id: "why", title: "What a rate is",
      short: "A rate compares two different kinds of quantity. The word \"per\" means \"for each one\".",
      body: `<p>A ratio usually compares things of the same kind, like boys to girls. A <b>rate</b> compares two <i>different</i> kinds of quantity: miles and hours, dollars and pounds, heartbeats and minutes. The word \"per\" is the signal, and it means \"for each one\". 60 miles per hour is 60 miles for each hour.</p>
<p>Because a rate has two units, you can read it either way up. 60 miles per hour is also ${M("1/60")} hour per mile (one minute per mile). Which way you need depends on what the question asks for, and the units will tell you, as you'll see below.</p>`
    },
    {
      id: "rates", title: "Unit rates",
      short: "Divide to get an amount per 1 unit, then multiply to scale up.",
      body: `<p>A <b>unit rate</b> is the amount for exactly one unit. If 12 pens cost $9, one pen costs ${M("9 ÷ 12 = $0.75")}. A car that goes 28 miles per gallon needs ${M("210 ÷ 28 = 7.5")} gallons for 210 miles.</p>
<p>Unit rates make comparisons easy. Which is cheaper: 18 ounces of cereal for $4.50 or 24 ounces for $5.76? Per ounce, the first is ${M("4.50 ÷ 18 = $0.25")} and the second is ${M("5.76 ÷ 24 = $0.24")}, so the bigger box is the better deal.</p>
<p>The units tell you whether to multiply or divide. Write them on the numbers: ${M("210 miles ÷ 28 miles/gallon")} leaves gallons, which is what you wanted.</p>`
    },
    {
      id: "convert", title: "Converting units",
      short: "Write each step as a fraction equal to 1 and cancel units as you go.",
      body: `<p>A <b>conversion factor</b> is a fraction whose top and bottom are equal amounts, like ${M("60 min / 1 h")}. Its value is 1, so multiplying by it changes the units without changing the amount. Choose which way up it goes so the unit you want to get rid of cancels.</p>
<p>To turn 45 miles per hour into feet per second:</p>
<p>${M("45 mi/h × 5,280 ft/mi × 1 h/3,600 s = 66 ft/s")}. Miles cancel, hours cancel, feet per second remain.</p>
<p>Writing the units on every number is the whole trick: if they don't cancel, you have a fraction upside down. The SAT gives any conversion it expects you to use, except common ones like 60 minutes in an hour.</p>`,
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
      trap: { title: "Trap: square units with a linear factor", html: `<p>2 square meters is ${M("2 × 100² = 20,000")} square centimeters. <span class="ch-no">Wrong:</span> ${M("2 × 100 = 200")}.</p>` },
      worked: { title: "Worked example: a leaky faucet",
        stem: "A faucet drips 3 milliliters of water every 10 seconds. How many liters does it waste in one day? (1 liter = 1,000 milliliters)",
        steps: [
          ["Rate as a fraction.", "3 mL / 10 s = 0.3 mL per second."],
          ["Seconds in a day.", "60 × 60 × 24 = 86,400 seconds."],
          ["Multiply so seconds cancel.", "0.3 mL/s × 86,400 s = 25,920 mL."],
          ["Convert to liters.", "25,920 ÷ 1,000 = 25.92 liters. A small drip adds up."]] },
      more: `<p><b>Why the cubic factor is so big.</b> One cubic meter is a cube 100 cm on each edge, so it holds ${M("100 × 100 × 100 = 1,000,000")} cubic centimeters. A 2-meter-long box that is 0.5 m wide and 0.4 m deep holds ${M("0.4")} m³, which is ${M("400,000")} cm³. Whenever a question mixes area or volume with a unit change, convert each <i>length</i> first and then multiply; you can't forget a square or a cube that way.</p>
<p><b>Rates with two unit changes.</b> Converting dollars per pound to cents per ounce changes the top and the bottom. Do one at a time: ${M("$4.80/lb × 100 ¢/$ = 480 ¢/lb")}, then ${M("480 ¢/lb × 1 lb/16 oz = 30 ¢/oz")}.</p>`
    },
    {
      id: "combine", title: "Rates in word problems",
      short: "Distance = rate × time, and work done = rate × time. Add rates for things working together.",
      body: `<p>The same formula covers travel and work: <b>amount = rate × time</b>. Solve for whichever piece is missing. A train at 80 km/h for 2.5 hours covers ${M("80 × 2.5 = 200")} km.</p>
<p><b>Working together.</b> When two machines or people work at the same time, add their rates. When a job is described as \"done in 4 hours\", the rate is ${M("1/4")} of the job per hour. A painter who finishes a room in 4 hours and a helper who would take 12 hours together do ${M("1/4 + 1/12 = 1/3")} of the room per hour, so they finish in 3 hours.</p>
<p><b>Average speed.</b> If you drive 90 miles at 45 mph and then 90 miles at 30 mph, the trip takes 2 + 3 = 5 hours for 180 miles. The average speed is ${M("180 ÷ 5 = 36")} mph, not ${M("(45 + 30) ÷ 2 = 37.5")}. You spend more time at the slower speed, so it counts more.</p>`,
      worked: { title: "Worked example: two printers",
        stem: "One printer prints 18 pages per minute and another prints 12 pages per minute. Working together, how many minutes will they take to print 450 pages?",
        steps: [
          ["Add the rates.", "18 + 12 = 30 pages per minute."],
          ["Time = amount ÷ rate.", "450 ÷ 30 = 15 minutes."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Several conversions in a row, rates hidden in tables or graphs, and mixed units in one problem.",
      body: `<ul><li><b>Chains of conversions.</b> Gallons per minute to liters per hour, with both factors given. Line the fractions up in one row and cancel.</li>
<li><b>Mixed time units.</b> 3 hours and 15 minutes is 3.25 hours, not 3.15. Convert minutes by dividing by 60.</li>
<li><b>Density in disguise.</b> Population per square mile, trees per acre and grams per cubic centimeter all work like any other rate: amount = density × area (or volume).</li>
<li><b>Rates on graphs.</b> On a distance-time graph, speed is the slope. On a total-cost graph, the cost per item is the slope.</li>
<li><b>Two-part trips or jobs.</b> One machine starts, the other joins later. Find what's done in the first part, then work out the rest at the combined rate.</li></ul>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Units on every number. Then ask whether the answer is sensibly bigger or smaller.",
      body: `<p>Rate questions are quick once the units are written down. Before you multiply, ask whether the answer should get bigger or smaller: converting hours to minutes should give a bigger number, and converting feet to miles a much smaller one.</p>
<p>Desmos is handy for long conversion chains. Type the whole product, such as ${M("45 × 5280 / 3600")}, in one line. Rounding along the way is a common source of wrong answers, so keep full values until the end.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "A pack of 16 granola bars costs $12. What is the cost of one bar, in dollars?", num: 0.75,
      exp: "12 ÷ 16 = 0.75 dollars per bar." },
    { lvl: "Easy", stem: "How many minutes are in 3.5 hours?", choices: ["210", "350", "21", "180"], answer: 0,
      why: ["3.5 × 60 = 210.", "This multiplies by 100 instead of 60.", "This multiplies by 6 instead of 60.", "This counts only the 3 whole hours."] },
    { lvl: "Medium", stem: "A truck travels 21 miles on each gallon of fuel. How many gallons does it use on a 189-mile trip?", num: 9,
      exp: "189 ÷ 21 = 9 gallons." },
    { lvl: "Medium", stem: "A cyclist rides at 22 feet per second. What is this speed in miles per hour? (1 mile = 5,280 feet)", choices: ["15", "32.3", "1.47", "0.25"], answer: 0,
      why: ["22 × 3,600 ÷ 5,280 = 15 miles per hour.", "This multiplies by 5,280 and divides by 3,600: the factors are upside down.", "This is 22 ÷ 15, a conversion factor, not the speed.", "This divides 22 by 88, as if 88 ft/s were 1 mph; 88 ft/s is actually 60 mph."] },
    { lvl: "Medium", stem: "A whiteboard has an area of 3 square meters. What is its area in square centimeters? (1 meter = 100 centimeters)", choices: ["30,000", "300", "3,000", "300,000"], answer: 0,
      why: ["1 m² = 100 × 100 = 10,000 cm², so 3 m² = 30,000 cm².", "This uses the length factor 100 instead of 100².", "This uses a factor of 1,000.", "This uses a factor of 100,000."] },
    { lvl: "Hard", stem: "Machine A fills 40 bottles per minute and machine B fills 25 bottles per minute. Machine A starts alone, and after 4 minutes machine B joins it. How many more minutes will it take to finish a total of 680 bottles?", num: 8,
      exp: "In 4 minutes A fills 160, leaving 520. Together they fill 65 per minute: 520 ÷ 65 = 8 minutes." },
    { lvl: "Medium", stem: "A hiker walks 8 miles at 4 miles per hour, then walks 6 more miles at 2 miles per hour. What is the hiker's average speed for the whole walk, in miles per hour?", num: 2.8,
      exp: "The first part takes 8 ÷ 4 = 2 hours and the second 6 ÷ 2 = 3 hours. Average speed: 14 miles ÷ 5 hours = 2.8 miles per hour, not the average of the two speeds, 3." },
    { lvl: "Hard", stem: "Working alone, one volunteer can sort a pile of donated books in 10 hours, and a second volunteer can sort the same pile in 15 hours. How many hours will it take the two volunteers working together to sort the pile?", num: 6,
      exp: "Rates: 1/10 and 1/15 of the pile per hour. Together: 1/10 + 1/15 = 3/30 + 2/30 = 1/6 of the pile per hour, so the job takes 6 hours." }
  ],
  takeaway: "Find rates by dividing, convert by multiplying fractions equal to 1 so the units cancel, and square or cube the factor for area or volume. Use amount = rate × time, add rates for things working together, and find average speed as total distance over total time."
};
