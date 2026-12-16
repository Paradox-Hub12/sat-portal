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
    { lvl: "Easy", stem: "A price rose from $40 to $52. By what percent did it increase?", num: 30,
      exp: "The change is 12, and 12 ÷ 40 = 0.30, so 30%. Divide by 40, the starting price." },
    { lvl: "Easy", stem: "What is 45% of 120?", choices: ["54", "66", "174", "5.4"], answer: 0,
      why: ["0.45 × 120 = 54.", "66 is 120 − 54: what is left after taking 45%.", "174 is 120 + 54.", "This moves the decimal one place too far."] },
    { lvl: "Medium", stem: "After a 20% discount, a backpack costs $68. What was the price, in dollars, before the discount?", num: 85,
      exp: "A 20% discount keeps 80%, so price × 0.8 = 68 and price = 68 ÷ 0.8 = 85. (68 × 1.2 = 81.60 is the classic slip.)" },
    { lvl: "Medium", stem: "A store raises a price by 20% and then lowers the new price by 25%. What is the overall change from the original price?", choices: ["A 10% decrease", "A 5% decrease", "No change", "A 10% increase"], answer: 0,
      why: ["1.2 × 0.75 = 0.90, so the final price is 90% of the original.", "This subtracts the percents: 20 − 25.", "The changes don't cancel.", "The final price is below the original, not above it."] },
    { lvl: "Medium", stem: "At a school, the share of students who bike to school rose from 5% to 8%. By what percent did the share increase?", choices: ["60%", "3%", "160%", "37.5%"], answer: 0,
      why: ["The change is 3 points, and 3 ÷ 5 = 60%.", "3 is the change in percentage points, not the percent change.", "160% is the new share as a percent of the old share.", "This divides by the new share, 8."] },
    { lvl: "Hard", stem: "The number of members in club A is 25% greater than in club B, and club B has 20% fewer members than club C. The number of members in club A is what percent of the number in club C?", num: 100,
      exp: "A = 1.25B and B = 0.8C, so A = 1.25 × 0.8C = 1.00C. Club A has 100% as many members as club C." }
  ],
  takeaway: "Write every percent as a multiplier, divide by the starting value for percent change, multiply changes in a row, and divide to undo a change."
};
