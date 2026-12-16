// Chapter: Percentages and percent change (Math, Unit 3: Problem-Solving and Data Analysis, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Percentages and percent change",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 3",
  minutes: 17,
  lesson: "percentages",
  next: ["center-spread-and-outliers", "Center, spread and outliers"],
  intro: "Percent questions look easy and catch careful students anyway, usually by using the wrong starting number. This chapter starts from what \"percent\" means, then turns every percent question, from discounts to repeated growth to \"what percent of\" chains, into one multiplication.",
  inShort: [
    "Percent means \"per hundred\": 35% = 35/100 = 0.35.",
    "Percent change = (new − old) / old. Always divide by the starting value.",
    "Every increase or decrease is a multiplier: up 15% is × 1.15, down 15% is × 0.85.",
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
      id: "why", title: "What a percent is",
      short: "A percent is a fraction out of 100. Move the decimal point two places to switch forms.",
      body: `<p>\"Percent\" means \"per hundred\". 35% is 35 out of every 100, which is the fraction ${M("35/100")} or the decimal ${M("0.35")}. To turn a percent into a decimal, move the decimal point two places left (${M("7.5% = 0.075")}); to go back, move it two places right.</p>
<p>Percents let you compare parts of different-sized wholes. 18 out of 24 and 39 out of 52 are hard to compare as fractions, but both are 75%.</p>
<p><b>Benchmarks for mental math.</b> 10% is the number with the decimal point moved one place left (10% of 340 is 34). 1% is two places (3.4). 5% is half of 10%. So 15% of 340 is ${M("34 + 17 = 51")}. These help you check calculator answers in seconds.</p>`
    },
    {
      id: "basics", title: "Percent of, and what percent",
      short: "\"Of\" means multiply; \"what percent\" means divide part by whole.",
      body: `<p>Every basic percent question fits ${M("part = percent × whole")}. You know two of the three and find the third.</p>
<ul><li><b>Find the part:</b> 35% of 160 is ${M("0.35 × 160 = 56")}.</li>
<li><b>Find the percent:</b> \"What percent of 160 is 56?\" is ${M("56 / 160 = 0.35")}, or 35%.</li>
<li><b>Find the whole:</b> \"56 is 35% of what number?\" is ${M("56 / 0.35 = 160")}.</li></ul>
<p><b>Percentage points.</b> These are different from percent change: a rate rising from 4% to 6% went up 2 <b>percentage points</b>, but by ${M("2/4 = 50%")}. The SAT tests this difference directly.</p>`
    },
    {
      id: "change", title: "Percent change and multipliers",
      short: "Every increase or decrease is a multiplier: 1 + r or 1 − r. Chain them by multiplying.",
      body: `<p><b>Percent change</b> is the change divided by the starting value. From 80 to 92 is a change of 12, and ${M("12 / 80 = 15%")}. Divide by 80, the starting value. Going back from 92 to 80 is a ${M("12 / 92 ≈ 13%")} decrease, because the base is now 92.</p>
<p><b>Multipliers</b> do the change in one step. Increasing by 15% keeps the original 100% and adds 15%, so you multiply by ${M("1.15")}. Decreasing by 15% keeps 85%, so you multiply by ${M("0.85")}. A $60 bike helmet marked up 15% costs ${M("60 × 1.15 = $69")}.</p>
<p><b>Changes in a row.</b> Multiply the multipliers. Up 30% then down 30% is ${M("1.3 × 0.7 = 0.91")}: a 9% drop overall, not zero, because the second change is taken from a bigger number.</p>`,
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
      id: "repeat", title: "The same change, again and again",
      short: "A change of r% repeated n times is the multiplier raised to the n: (1 + r)ⁿ.",
      body: `<p>If a savings account grows 5% each year, each year multiplies the balance by 1.05. After 3 years, $2,000 becomes ${M("2,000 × 1.05 × 1.05 × 1.05 = 2,000(1.05)³ ≈ $2,315.25")}. That's more than ${M("2,000 × 1.15 = $2,300")}, because each year's growth is taken on a bigger balance.</p>
<p>Decreases work the same way. A car losing 12% of its value each year keeps 88%, so after ${M("t")} years its value is ${M("V(0.88)ᵗ")}. This is exponential growth and decay, which the Advanced Math chapter on exponential models covers in depth.</p>`
    },
    {
      id: "compare", title: "Comparing with percents",
      short: "Turn \"p is 30% more than q\" into p = 1.3q, then chain the multipliers.",
      body: `<p>\"A is 25% less than B\" means ${M("A = 0.75B")}. \"A is what percent of B\" means ${M("A / B × 100")}. Notice the base: the number after \"than\" or \"of\" is the one you multiply.</p>
<p>The comparison isn't symmetric. If A is 25% more than B, then ${M("A = 1.25B")} and ${M("B = A ÷ 1.25 = 0.8A")}, so B is 20% <i>less</i> than A, not 25% less.</p>`,
      worked: { title: "Worked example: a chain",
        stem: "p is 30% greater than q, and q is 20% less than r. p is what percent of r?",
        steps: [
          ["Write multipliers.", `${M("p = 1.3q")} and ${M("q = 0.8r")}.`],
          ["Substitute.", `${M("p = 1.3 × 0.8r = 1.04r")}.`],
          ["Answer.", "p is 104% of r. (Adding 30 − 20 = 10% is the classic slip.)"]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "The wrong base, percents in tables, percent of a percent, and backward questions.",
      body: `<ul><li><b>The wrong base.</b> \"By what percent did it decrease?\" divides by the starting value. If the question gives the new value first, it's still the old value that goes on the bottom.</li>
<li><b>Percent of a percent.</b> 40% of the students are seniors, and 25% of seniors drive. The drivers are ${M("0.4 × 0.25 = 0.10")}, or 10% of all students.</li>
<li><b>Tables.</b> \"What percent of the people who chose X are adults?\" uses the X total as the whole, not the grand total.</li>
<li><b>Backward problems.</b> A final price after a discount and tax: undo both by dividing by both multipliers.</li>
<li><b>Points versus percent.</b> A rate moving from 12% to 15% is a 3-point increase and a 25% increase.</li></ul>`,
      worked: { title: "Worked example: undoing two changes",
        stem: "A floor lamp was discounted 30%, and then 8% sales tax was added to the discounted price. The customer paid $75.60. What was the original price?",
        steps: [
          ["Write the multipliers.", "Discount keeps 70%: × 0.7. Tax adds 8%: × 1.08."],
          ["Build the equation.", `${M("original × 0.7 × 1.08 = 75.60")}, so ${M("original × 0.756 = 75.60")}.`],
          ["Divide.", "75.60 ÷ 0.756 = $100."],
          ["Check.", "$100 → $70 after the discount → $75.60 after tax ✓. Working forward from $75.60 instead (taking off 8%, then adding 30%) gives about $90.39, not $100."]] }
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Write the multiplier first. Use the 10% benchmark to sense-check the answer.",
      body: `<p>Most percent questions take under a minute if you write the multiplier straight away. Translate \"increase by 8%\" to ${M("× 1.08")} and \"20% off\" to ${M("× 0.8")} before you touch the numbers.</p>
<p>Then check with a benchmark: a 15% discount on $80 should be about $12 off, so a final price near $68 makes sense and $92 or $12 doesn't. Desmos is useful for repeated changes like ${M("2000(1.05)^3")} and for solving backward, such as ${M("x × 1.12 = 67.2")}.</p>`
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
      exp: "A = 1.25B and B = 0.8C, so A = 1.25 × 0.8C = 1.00C. Club A has 100% as many members as club C." },
    { lvl: "Medium", stem: "A town had 25,000 residents, and its population grew by 3% each year for 4 years. Which expression gives the population after the 4 years?", choices: ["25,000(1.03)⁴", "25,000(1.12)", "25,000(0.03)⁴", "25,000 + 4(3,000)"], answer: 0,
      why: ["Each year multiplies the population by 1.03, four times in a row.", "This adds the four 3% changes, ignoring growth on growth.", "This multiplies by 3% each year, which would shrink the town to almost nothing.", "This adds 3,000 each year, which is 12% of the start, not 3%."] },
    { lvl: "Hard", stem: "The price of item A is 60% greater than the price of item B. The price of item B is what percent less than the price of item A?", num: 37.5,
      exp: "A = 1.6B, so B = A ÷ 1.6 = 0.625A. B is 62.5% of A, which is 37.5% less." }
  ],
  takeaway: "Write every percent as a multiplier, divide by the starting value for percent change, multiply changes in a row (raising to a power when the same change repeats), and divide to undo a change. Watch the base in every comparison."
};
