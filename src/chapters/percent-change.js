// Chapter: Percentages and percent change (Math, Unit 3: Problem-Solving and Data Analysis, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Percentages and percent change",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 3",
  minutes: 12,
  lesson: "percentages",
  next: ["center-spread-and-outliers", "Center, spread and outliers"],
  intro: "Percent questions look easy and catch careful students anyway, usually by using the wrong starting number. This chapter turns every percent question into one multiplication.",
  inShort: [
    "Percent change = (new − old) / old. Always divide by the starting value.",
    "Changes in a row multiply: up 40% then down 25% is 1.4 × 0.75 = 1.05, a 5% increase overall.",
    "To undo a change, divide by the multiplier: a price of $51 after a 15% discount started at 51 ÷ 0.85 = $60."
  ],
  keys: [
    { big: "÷ old", t: "Percent change", d: "The base is the starting value, never the new one." },
    { big: "× then ×", t: "Changes in a row", d: "Multiply the factors; don't add the percents." },
    { big: "÷ multiplier", t: "Undo it", d: "Work backward by dividing." }
  ],
  sections: [
    {
      id: "basics", title: "Percent of, and what percent",
      short: "\"Of\" means multiply; \"what percent\" means divide part by whole.",
      body: `<p>35% of 160 is ${M("0.35 × 160 = 56")}. \"What percent of 160 is 56?\" is ${M("56 / 160 = 0.35")}, or 35%.</p>
<p>Percent points are different from percent change: a rate rising from 4% to 6% went up 2 <b>percentage points</b>, but by ${M("2/4 = 50%")}.</p>`
    },
    {
      id: "change", title: "Percent change and multipliers",
      short: "Every increase or decrease is a multiplier: 1 + r or 1 − r. Chain them by multiplying.",
      body: `<p>From 80 to 92 is a change of 12, and ${M("12 / 80 = 15%")}. Divide by 80, the starting value.</p>
<p>Up 30% then down 30% is ${M("1.3 × 0.7 = 0.91")}: a 9% drop overall, not zero, because the second change is taken from a bigger number.</p>`,
      lab: { type: "steps", title: "Percent walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Change", steps: [
            ["80 → 92", "Find the change first."],
            ["92 − 80 = 12", "Divide by the original, 80."],
            ["12 / 80 = 0.15 = 15%", "A 15% increase."]] },
          { name: "In a row", steps: [
            ["Up 30%, then down 30%", "Write each change as a multiplier."],
            ["1.3 × 0.7", "Down 30% keeps 70%."],
            ["0.91", "91% of the original: a 9% decrease overall."]] },
          { name: "Backward", steps: [
            ["Total with 12% tax: $67.20. Price before tax?", "Tax multiplies the price by 1.12."],
            ["price × 1.12 = 67.20", "Undo it by dividing."],
            ["price = 67.20 ÷ 1.12 = $60", "Not 67.20 × 0.88 = $59.14."]] }
        ] },
      trap: { title: "Trap: reversing a percent", html: `<p>If a price after a 20% increase is $54, the original is ${M("54 ÷ 1.2 = 45")}. <span class="ch-no">Wrong:</span> ${M("54 × 0.8 = 43.20")}: taking 20% off $54 isn't undoing 20% added to $45.</p>` }
    },
    {
      id: "compare", title: "Comparing with percents",
      short: "Turn \"p is 30% more than q\" into p = 1.3q, then chain the multipliers.",
      body: `<p>\"A is 25% less than B\" means ${M("A = 0.75B")}. \"A is what percent of B\" means ${M("A / B × 100")}.</p>`,
      worked: { title: "Worked example: a chain",
        stem: "p is 30% greater than q, and q is 20% less than r. p is what percent of r?",
        steps: [
          ["Write multipliers.", `${M("p = 1.3q")} and ${M("q = 0.8r")}.`],
          ["Substitute.", `${M("p = 1.3 × 0.8r = 1.04r")}.`],
          ["Answer.", "p is 104% of r. (Adding 30 − 20 = 10% is the classic slip.)"]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: "A price rose from $45 to $54. By what percent did it increase?", num: 20,
      exp: "The change is 9, and 9 ÷ 45 = 0.20, so 20%." },
    { lvl: "Easy", stem: "What is 35% of 160?", choices: ["56", "104", "216", "5.6"], answer: 0,
      why: ["0.35 × 160 = 56.", "104 is 160 − 56: what is left after taking 35%.", "216 is 160 + 56.", "This moves the decimal one place too far."] },
    { lvl: "Medium", stem: "After a 15% discount, a desk lamp costs $51. What was the price, in dollars, before the discount?", num: 60,
      exp: "price × 0.85 = 51, so price = 51 ÷ 0.85 = 60." },
    { lvl: "Medium", stem: "A store raises a price by 40% and then lowers the new price by 25%. What is the overall change from the original price?", choices: ["A 5% increase", "A 15% increase", "No change", "A 5% decrease"], answer: 0,
      why: ["1.4 × 0.75 = 1.05.", "This subtracts the percents: 40 − 25.", "The changes don't cancel.", "The final price is above the original."] },
    { lvl: "Medium", stem: "A town's unemployment rate rose from 4% to 6%. By what percent did the rate increase?", choices: ["50%", "2%", "150%", "33⅓%"], answer: 0,
      why: ["The change is 2 points, and 2 ÷ 4 = 50%.", "2 is the change in percentage points, not the percent change.", "150% is the new rate as a percent of the old rate.", "This divides by the new rate, 6."] },
    { lvl: "Hard", stem: "The number of members in club A is 25% greater than in club B, and club B has 20% fewer members than club C. The number of members in club A is what percent of the number in club C?", num: 100,
      exp: "A = 1.25B and B = 0.8C, so A = 1.25 × 0.8C = 1.00C. Club A has 100% as many members as club C." }
  ],
  takeaway: "Write every percent as a multiplier, divide by the starting value for percent change, multiply changes in a row, and divide to undo a change."
};
