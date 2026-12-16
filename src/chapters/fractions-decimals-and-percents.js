// Chapter: Fractions, decimals and percents (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Fractions, decimals and percents",
  unit: "Math · Basics · Chapter 5",
  minutes: 14,
  next: ["exponent-basics", "Exponent basics"],
  intro: "Fractions, decimals and percents are three ways to write the same thing. This chapter starts with what a fraction really is, then covers the four operations, comparing fractions, switching between the three forms, percent questions of every kind, and the fraction moves the SAT uses inside equations.",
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
      id: "why", title: "What a fraction really says",
      short: "A fraction is a division: the top divided by the bottom. Equal fractions name the same number.",
      body: `<p>The fraction ${M("3/4")} means \"3 divided by 4\". Picture a pizza cut into 4 equal slices, and you take 3. The bottom (the denominator) says how many equal parts make one whole; the top (the numerator) says how many parts you have.</p>
<p>Because a fraction is a division, its decimal is just that division done out: ${M("3 ÷ 4 = 0.75")}. And a percent is a fraction with 100 on the bottom: ${M("0.75 = 75/100 = 75%")}. Three outfits, one number.</p>
<p><b>Equivalent fractions.</b> Multiplying or dividing the top and bottom by the same number never changes the value, because you are really multiplying by 1. ${M("3/4 = 6/8 = 9/12 = 75/100")}. This one idea powers common denominators, simplifying and converting to percents.</p>
<p><b>Mixed numbers.</b> ${M("2 1/3")} means ${M("2 + 1/3")}. Turn it into a single fraction before doing any math with it: ${M("2 × 3 + 1 = 7")}, so ${M("2 1/3 = 7/3")}.</p>`
    },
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
      id: "compare", title: "Comparing and ordering fractions",
      short: "Cross-multiply to compare two fractions, or turn them all into decimals.",
      body: `<p>Which is bigger, ${M("5/7")} or ${M("7/10")}? Two quick ways:</p>
<ul><li><b>Cross-multiply.</b> Multiply each top by the other bottom: ${M("5 × 10 = 50")} and ${M("7 × 7 = 49")}. The bigger product sits on the side of the bigger fraction, so ${M("5/7 > 7/10")}.</li>
<li><b>Decimals.</b> ${M("5/7 ≈ 0.714")} and ${M("7/10 = 0.7")}. With three or more fractions, this is usually the fastest way to put them in order.</li></ul>
<p>Two shortcuts help: with the same top, the smaller bottom wins (${M("3/5 > 3/8")}, because the pieces are bigger), and with the same bottom, the bigger top wins.</p>
<p>Watch negatives: ${M("−1/2")} is greater than ${M("−3/4")}, because it sits closer to zero.</p>`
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
    },
    {
      id: "sat", title: "Fractions inside equations",
      short: "Multiply every term by the common denominator to clear the fractions in one move.",
      body: `<p>On the SAT, fractions usually show up inside equations rather than on their own. The fastest move is to clear them: multiply <b>every term on both sides</b> by a common denominator.</p>
<div class="ch-worked"><p><b>Example.</b> Solve ${M("x/3 + x/4 = 14")}.</p>
<p>The common denominator is 12. Multiply every term by 12: ${M("4x + 3x = 168")}, so ${M("7x = 168")} and ${M("x = 24")}.</p>
<p>Check: ${M("24/3 + 24/4 = 8 + 6 = 14")}. ✓</p></div>
<p>The slip to avoid is multiplying only the fraction terms. In ${M("x/2 + 5 = 9")}, multiplying by 2 gives ${M("x + 10 = 18")}, not ${M("x + 5 = 18")}.</p>
<p><b>Percent equations</b> work the same way. \"18 is 15% of what number?\" becomes ${M("0.15n = 18")}, so ${M("n = 120")}. Set it up as \"part = percent × whole\" and the unknown can sit in any of the three spots.</p>
<p><b>Percent change</b> is ${M("(new − old) / old")}. From 40 to 50 is ${M("10/40 = 25%")} up; from 50 to 40 is ${M("10/50 = 20%")} down. The starting value always goes on the bottom, which is why the two answers differ.</p>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Benchmarks like 1/4 = 25% save time. Desmos turns any fraction into a decimal instantly.",
      body: `<p>Knowing the table above by heart saves real time. You'll see 1/4, 1/5, 1/8 and 1/3 constantly, and spotting \"0.125 is 1/8\" is faster than any calculation.</p>
<p>Desmos is helpful for checking: type ${M("17/12")} and it shows about 1.4167. It can also turn a decimal back into a fraction if you click the small fraction button next to the answer. Use it to check your work, not to replace the setup. Most percent mistakes happen in the setup, choosing which number goes on the bottom, and no calculator catches that.</p>
<p>Two successive changes multiply: up 10% then down 10% is ${M("1.1 × 0.9 = 0.99")}, a 1% loss overall, not \"back to where it started\".</p>`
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
      exp: "original × 1.2 = 54, so the original is 54 ÷ 1.2 = 45. (Taking 20% off $54 gives $43.20, which is the classic slip.)" },
    { lvl: "Medium", stem: `Which of the following is the greatest?`, choices: [`${M("4/7")}`, `${M("5/9")}`, `${M("0.55")}`, `${M("54%")}`], answer: 0,
      why: ["4/7 ≈ 0.571, the largest of the four.", "5/9 ≈ 0.556, a little less than 4/7.", "0.55 is less than both fractions.", "54% = 0.54, the smallest."] },
    { lvl: "Medium", stem: `If ${M("x/5 + x/2 = 21")}, what is the value of ${M("x")}?`, num: 30,
      exp: "Multiply every term by 10: 2x + 5x = 210, so 7x = 210 and x = 30. Check: 30/5 + 30/2 = 6 + 15 = 21." },
    { lvl: "Hard", stem: "A town's population fell from 2,500 to 2,150. By what percent did the population decrease?", choices: ["14%", "16.3%", "35%", "86%"], answer: 0,
      why: ["The drop is 350, and 350 ÷ 2,500 = 0.14, or 14%.", "This divides 350 by the new value, 2,150. The original value goes on the bottom.", "This treats the 350 drop as a percent of 1,000.", "2,150 is 86% of 2,500. That is what is left, not the decrease."] }
  ],
  takeaway: "Use a common denominator to add, flip and multiply to divide, and turn every percent into a decimal multiplier. To undo a percent change, divide by the multiplier."
};
