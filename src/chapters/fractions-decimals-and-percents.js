// Chapter: Fractions, decimals and percents (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Fractions, decimals and percents",
  unit: "Math · Basics · Chapter 5",
  minutes: 10,
  next: ["exponent-basics", "Exponent basics"],
  intro: "Fractions, decimals and percents are three ways to write the same thing. Once you can switch between them and work with each, a whole group of SAT questions gets easier.",
  inShort: [
    "To add or subtract fractions, get a common denominator first. To multiply, go straight across. To divide, flip the second and multiply.",
    "Percent means \"out of 100\": 35% = 35/100 = 0.35.",
    "\"Of\" means multiply: 35% of 80 is 0.35 × 80 = 28."
  ],
  keys: [
    { big: "a/b ÷ c/d", t: "Divide", d: "Keep, change, flip: a/b × d/c." },
    { big: "% ÷ 100", t: "Convert", d: "Move the decimal two places left: 7.5% = 0.075." },
    { big: "× 1.2 · × 0.8", t: "Change", d: "Up 20% is × 1.2. Down 20% is × 0.8." }
  ],
  sections: [
    {
      id: "fractions", title: "Working with fractions",
      short: "Common denominators for + and −, straight across for ×, flip and multiply for ÷.",
      body: `<p><b>Add or subtract:</b> rewrite both fractions over a common denominator (the least common multiple of the bottoms), then add the tops. ${M("2/3 + 3/4 = 8/12 + 9/12 = 17/12")}.</p>
<p><b>Multiply:</b> top times top, bottom times bottom. ${M("2/3 × 9/10 = 18/30 = 3/5")}. Cancel common factors first to keep numbers small.</p>
<p><b>Divide:</b> multiply by the reciprocal (the flipped fraction). ${M("5/6 ÷ 10/9 = 5/6 × 9/10 = 3/4")}.</p>
<p><b>Simplify</b> by dividing top and bottom by their greatest common factor: ${M("18/24 = 3/4")} (both divide by 6).</p>`,
      lab: { type: "steps", title: "Fraction and percent walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Add", steps: [
            ["2/3 + 3/4", "The denominators are 3 and 4. Their least common multiple is 12."],
            ["8/12 + 9/12", "Multiply top and bottom of each fraction to get 12 on the bottom."],
            ["17/12", "Add the tops; the bottom stays 12. (As a mixed number, 1 5/12.)"]] },
          { name: "Divide", steps: [
            ["5/6 ÷ 10/9", "Keep the first, change ÷ to ×, flip the second."],
            ["5/6 × 9/10", "Before multiplying, cancel: 5 with 10, and 9 with 6."],
            ["1/2 × 3/2", "5/10 = 1/2 and 9/6 = 3/2."],
            ["3/4", "Multiply straight across."]] },
          { name: "Percent of", steps: [
            ["35% of 80", "\"Of\" means multiply. Turn the percent into a decimal."],
            ["0.35 × 80", "35% = 35/100 = 0.35."],
            ["28", "Or: 10% of 80 is 8, so 30% is 24 and 5% is 4. 24 + 4 = 28."]] },
          { name: "Increase", steps: [
            ["$50, up 20%", "Increasing by 20% leaves 100% and adds 20%: 120% in all."],
            ["50 × 1.2", "120% = 1.2."],
            ["$60", "One multiplication. No need to find 20% and add it."]] }
        ] }
    },
    {
      id: "convert", title: "Switching between the three",
      short: "Fraction to decimal: divide. Decimal to percent: × 100. Percent to decimal: ÷ 100.",
      body: `<div class="ch-table" role="table" aria-label="Common conversions">
<div role="row" class="ch-th"><span role="columnheader">Fraction</span><span role="columnheader">Decimal</span><span role="columnheader">Percent</span></div>
<div role="row"><span role="cell">1/2</span><span role="cell">0.5</span><span role="cell">50%</span></div>
<div role="row"><span role="cell">1/4 · 3/4</span><span role="cell">0.25 · 0.75</span><span role="cell">25% · 75%</span></div>
<div role="row"><span role="cell">1/5</span><span role="cell">0.2</span><span role="cell">20%</span></div>
<div role="row"><span role="cell">1/8 · 3/8</span><span role="cell">0.125 · 0.375</span><span role="cell">12.5% · 37.5%</span></div>
<div role="row"><span role="cell">1/3</span><span role="cell">0.333…</span><span role="cell">about 33.3%</span></div></div>
<p>To turn a decimal into a fraction, read its place value: ${M("0.375")} is \"375 thousandths\", ${M("375/1000 = 3/8")}.</p>`
    },
    {
      id: "percents", title: "Percent questions",
      short: "Write the percent as a decimal and multiply. For a change, multiply by (1 + r) or (1 − r).",
      body: `<ul><li><b>Percent of a number:</b> 15% of 240 is ${M("0.15 × 240 = 36")}.</li>
<li><b>What percent:</b> \"12 is what percent of 48?\" ${M("12 / 48 = 0.25")}, so 25%. The \"of\" number goes on the bottom.</li>
<li><b>Increase or decrease:</b> up 8% is ${M("× 1.08")}, down 30% is ${M("× 0.70")}.</li></ul>`,
      trap: { title: "Trap: taking the percent off the wrong number", html: `<p>A shirt costs $40 after a 20% discount. What was the original price?</p><p><span class="ch-no">Wrong:</span> ${M("40 × 1.2 = 48")}. The 20% was taken from the original, not from $40.<br><span class="ch-yes">Right:</span> ${M("original × 0.8 = 40")}, so the original is ${M("40 ÷ 0.8 = 50")}.</p>` }
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the value of ${M("3/5 − 1/4")}?`, choices: [`${M("7/20")}`, `${M("2/9")}`, `${M("2")}`, `${M("3/20")}`], answer: 0,
      why: ["12/20 − 5/20 = 7/20.", "This subtracts the tops and adds the bottoms.", "This subtracts the tops and the bottoms separately: 2/1.", "This multiplies instead of subtracting."] },
    { lvl: "Easy", stem: `Which fraction is equal to ${M("0.625")}?`, choices: [`${M("5/8")}`, `${M("31/50")}`, `${M("5/6")}`, `${M("625/100")}`], answer: 0,
      why: ["0.625 = 625/1000, and dividing top and bottom by 125 gives 5/8.", "31/50 = 62/100 = 0.62. This drops the last digit.", "5/6 = 0.833…, not 0.625.", "625/100 = 6.25. Three decimal places means thousandths."] },
    { lvl: "Medium", stem: "What is 45% of 260?", num: 117,
      exp: "0.45 × 260 = 117. Or: 50% of 260 is 130 and 5% is 13, so 45% is 130 − 13 = 117." },
    { lvl: "Medium", stem: "A backpack that costs $80 is on sale for 25% off. What is the sale price, in dollars?", choices: ["60", "55", "20", "100"], answer: 0,
      why: ["80 × 0.75 = 60.", "This takes $25 off instead of 25%.", "$20 is the discount, not the sale price.", "This adds 25% instead of taking it off."] },
    { lvl: "Hard", stem: "After a price increase of 20%, a ticket costs $54. What was the price before the increase, in dollars?", num: 45,
      exp: "original × 1.2 = 54, so the original is 54 ÷ 1.2 = 45. (Taking 20% off $54 gives $43.20, which is the classic slip.)" }
  ],
  takeaway: "Use a common denominator to add, flip and multiply to divide, and turn every percent into a decimal multiplier. To undo a percent change, divide by the multiplier."
};
