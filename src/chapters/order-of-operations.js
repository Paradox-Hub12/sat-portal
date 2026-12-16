// Chapter: Order of operations (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Order of operations",
  unit: "Math · Basics · Chapter 2",
  minutes: 8,
  next: ["positive-and-negative-numbers", "Positive and negative numbers"],
  intro: "Every expression on the SAT has exactly one value, because everyone works it out in the same order. This chapter shows that order and the three spots where students slip.",
  inShort: [
    "Grouping first, then exponents, then × and ÷ left to right, then + and − left to right.",
    "× doesn't beat ÷, and + doesn't beat −. Ties go left to right.",
    "−3² is −9, but (−3)² is 9. When you plug in a negative, put it in parentheses."
  ],
  keys: [
    { big: "( ) → xⁿ", t: "Groups first", d: "Parentheses, brackets, fraction bars and square roots all group." },
    { big: "× ÷ then + −", t: "Two tiers", d: "Within each tier, work strictly from left to right." },
    { big: "(−3)² = 9", t: "Negatives", d: "Without parentheses, the exponent happens before the minus sign." }
  ],
  sections: [
    {
      id: "order", title: "The order",
      short: "Groups, exponents, multiply and divide, add and subtract. Two steps on the same tier go left to right.",
      body: `<ol><li><b>Grouping:</b> anything in parentheses or brackets, the top and bottom of a fraction bar, and what is under a square root.</li>
<li><b>Exponents</b> (powers and roots).</li>
<li><b>Multiplication and division</b>, together, from left to right.</li>
<li><b>Addition and subtraction</b>, together, from left to right.</li></ol>
<p>Many people learn this as PEMDAS. The memory aid hides one thing: M and D are one tier, and so are A and S. In ${M("12 ÷ 3 × 2")}, divide first because it comes first: ${M("4 × 2 = 8")}, not ${M("12 ÷ 6 = 2")}.</p>`,
      lab: { type: "steps", title: "One step at a time",
        intro: "Step through each expression and watch which operation goes next.",
        sets: [
          { name: "Ties", steps: [
            ["18 − 12 ÷ 3 × 2 + 4²", "Start. No parentheses, so do the exponent first."],
            ["18 − 12 ÷ 3 × 2 + 16", "4² = 16. Now × and ÷, left to right."],
            ["18 − 4 × 2 + 16", "12 ÷ 3 = 4 comes first because it is further left."],
            ["18 − 8 + 16", "4 × 2 = 8. Now − and +, left to right."],
            ["26", "18 − 8 = 10, then 10 + 16 = 26."]] },
          { name: "Brackets", steps: [
            ["2(5 − 8)² − 10 ÷ (4 + 1)", "Start with both sets of parentheses."],
            ["2(−3)² − 10 ÷ 5", "5 − 8 = −3 and 4 + 1 = 5."],
            ["2(9) − 10 ÷ 5", "Exponent: (−3)² = 9, because the −3 is inside the parentheses."],
            ["18 − 2", "Multiply and divide: 2 × 9 = 18 and 10 ÷ 5 = 2."],
            ["16", "Subtract last."]] },
          { name: "Fraction bar", steps: [
            ["(12 + 3 × 4) / (2³ − 2)", "A fraction bar groups the whole top and the whole bottom."],
            ["(12 + 12) / (8 − 2)", "Top: 3 × 4 first. Bottom: 2³ = 8 first."],
            ["24 / 6", "Finish each part."],
            ["4", "Divide last."]] }
        ] }
    },
    {
      id: "negatives", title: "Negatives and exponents",
      short: "An exponent touches only what is right next to it. Parentheses decide whether the minus sign is included.",
      body: `<p>${M("−3²")} means \"the negative of 3²\", so it is ${M("−9")}. ${M("(−3)²")} means \"−3 times −3\", so it is ${M("9")}.</p>
<p>The same idea applies to letters. ${M("2x²")} squares only the x, not the 2. If x = 5, it is ${M("2 · 25 = 50")}, not ${M("10² = 100")}.</p>`,
      trap: { title: "Trap: plugging in a negative", html: `<p>If ${M("x = −4")}, what is ${M("x²")}? Write it as ${M("(−4)² = 16")}.</p><p><span class="ch-no">Wrong:</span> ${M("−4² = −16")}.<br><span class="ch-yes">Right:</span> always wrap a substituted negative in parentheses first.</p>` }
    },
    {
      id: "substitute", title: "Plugging in values",
      short: "Replace each letter with its value in parentheses, then follow the order.",
      body: `<p>Many SAT questions say \"if x = …, what is the value of …?\" The method never changes: swap each letter for its value, in parentheses, then simplify in order.</p>`,
      worked: { title: "Worked example: a negative input",
        stem: `What is the value of ${M("3x² − 4x + 1")} when ${M("x = −2")}?`,
        steps: [
          ["Substitute with parentheses.", `${M("3(−2)² − 4(−2) + 1")}.`],
          ["Exponent first.", `${M("(−2)² = 4")}, so ${M("3(4) − 4(−2) + 1")}.`],
          ["Multiply.", `${M("12 + 8 + 1")}. Note that ${M("−4(−2) = +8")}.`],
          ["Add.", "21. Writing 3 · (−4) or 12 − 8 are the usual slips."]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the value of ${M("20 − 6 × 2 + 8 ÷ 4")}?`, choices: ["10", "30", "9", "4"], answer: 0,
      why: ["Multiply and divide first: 20 − 12 + 2. Then left to right: 8 + 2 = 10.", "This subtracts before multiplying: (20 − 6) × 2 + 2.", "This works every step left to right, ignoring the tiers.", "This treats the whole of 20 − 12 + 8 as the top of a fraction."] },
    { lvl: "Easy", stem: `What is the value of ${M("−2² + (−2)²")}?`, num: 0,
      exp: "−2² = −4 (the square happens first) and (−2)² = 4, so the sum is 0." },
    { lvl: "Medium", stem: `If ${M("x = −3")}, what is the value of ${M("2x² − x")}?`, choices: ["21", "39", "−15", "15"], answer: 0,
      why: ["2(−3)² − (−3) = 2(9) + 3 = 21.", "This squares 2x instead of only x: (−6)² + 3.", "This makes (−3)² negative: 2(−9) + 3.", "This forgets that subtracting −3 adds 3: 18 − 3."] },
    { lvl: "Medium", stem: `What is the value of ${M("(18 − 2 × 3) / (3² − 5)")}?`, num: 3,
      exp: "The fraction bar groups the top and the bottom. Top: 2 × 3 = 6 first, then 18 − 6 = 12. Bottom: 3² = 9 first, then 9 − 5 = 4. 12 ÷ 4 = 3." },
    { lvl: "Hard", stem: `If ${M("a = 4")} and ${M("b = −2")}, what is the value of ${M("(a − 3b)² ÷ (a + b)")}?`, choices: ["50", "2", "5", "200"], answer: 0,
      why: ["a − 3b = 4 − 3(−2) = 10, so 10² = 100. a + b = 2. 100 ÷ 2 = 50.", "This uses 4 − 6 = −2 for a − 3b, losing the sign: (−2)² ÷ 2.", "This forgets to square: 10 ÷ 2.", "This multiplies by (a + b) instead of dividing."] }
  ],
  takeaway: "Groups, then exponents, then × and ÷ left to right, then + and − left to right. Put every substituted negative in parentheses so the exponent and the signs come out right."
};
