// Chapter: Exponent basics (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Exponent basics",
  unit: "Math · Basics · Chapter 6",
  minutes: 9,
  next: ["word-problems-into-algebra", "Turning word problems into algebra"],
  intro: "Exponents show up in growth models, quadratics and radicals. A handful of rules handles nearly all of them, and each rule comes from one idea: an exponent counts how many times you multiply.",
  inShort: [
    "Same base: multiply means add the exponents, divide means subtract them.",
    "A power of a power multiplies the exponents: (x³)² = x⁶.",
    "x⁰ = 1, and a negative exponent means a reciprocal: x⁻² = 1/x²."
  ],
  keys: [
    { big: "xᵃ · xᵇ = xᵃ⁺ᵇ", t: "Multiply", d: "Only when the bases match." },
    { big: "(xᵃ)ᵇ = xᵃᵇ", t: "Power of a power", d: "Multiply the exponents." },
    { big: "x⁻ⁿ = 1/xⁿ", t: "Negative", d: "A negative exponent flips, it doesn't make the number negative." }
  ],
  sections: [
    {
      id: "meaning", title: "What an exponent means",
      short: "The exponent counts how many copies of the base are multiplied together.",
      body: `<p>${M("2⁵ = 2 · 2 · 2 · 2 · 2 = 32")}. The 2 is the <b>base</b> and the 5 is the <b>exponent</b>. Every rule below follows from counting copies:</p>
<ul><li>${M("x³ · x⁴")} is 3 copies times 4 copies, so 7 copies: ${M("x⁷")}.</li>
<li>${M("x⁶ / x²")}: 2 copies cancel from 6, leaving ${M("x⁴")}.</li>
<li>${M("(x³)²")} is ${M("x³ · x³ = x⁶")}.</li>
<li>${M("(2x)³ = 2³x³ = 8x³")}: the exponent applies to every factor inside the parentheses.</li></ul>`
    },
    {
      id: "zero-negative", title: "Zero and negative exponents",
      short: "Anything (except 0) to the power 0 is 1. A negative exponent means take the reciprocal.",
      body: `<p>Follow the pattern down: ${M("2³ = 8, 2² = 4, 2¹ = 2")}. Each step divides by 2, so ${M("2⁰ = 1")} and ${M("2⁻¹ = 1/2")}, ${M("2⁻² = 1/4")}.</p>
<p>A negative exponent never makes the answer negative. ${M("3⁻² = 1/9")}, not −9.</p>`,
      lab: { type: "steps", title: "Simplify with the rules",
        intro: "Step through each one and name the rule used.",
        sets: [
          { name: "Mixed rules", steps: [
            ["(2x³)² · x⁴ / (4x⁵)", "Start with the power of a power."],
            ["4x⁶ · x⁴ / (4x⁵)", "(2x³)² = 2² · x⁶ = 4x⁶. The 2 gets squared too."],
            ["4x¹⁰ / (4x⁵)", "Multiply same base: add exponents, 6 + 4 = 10."],
            ["x⁵", "Divide: 4/4 = 1 and 10 − 5 = 5."]] },
          { name: "Negative", steps: [
            ["2⁻³ × 2⁵", "Same base, so add the exponents: −3 + 5."],
            ["2²", "The negative exponent didn't need its own step."],
            ["4", "Check: 1/8 × 32 = 4 ✓"]] },
          { name: "Square root", steps: [
            ["√72", "Look for the biggest perfect square that divides 72."],
            ["√(36 · 2)", "36 is a perfect square."],
            ["√36 · √2", "The root of a product is the product of the roots."],
            ["6√2", "Simplified radical form."]] }
        ] }
    },
    {
      id: "roots", title: "Square roots",
      short: "√x undoes squaring. Simplify a root by pulling out perfect squares.",
      body: `<p>${M("√49 = 7")} because ${M("7² = 49")}. Learn the perfect squares up to ${M("15² = 225")}: they make roots quick.</p>
<p>A root is also an exponent: ${M("√x = x^(1/2)")}. So ${M("√x · √x = x")}.</p>
<p>${M("√(a · b) = √a · √b")}, but ${M("√(a + b)")} is <b>not</b> ${M("√a + √b")}: ${M("√(9 + 16) = √25 = 5")}, not 3 + 4 = 7.</p>`,
      trap: { title: "Trap: adding exponents when you add", html: `<p>The exponent rules are for multiplying and dividing. ${M("x² + x³")} can't be combined, and ${M("2³ + 2³ = 2 · 2³ = 2⁴")}, not ${M("2⁶")}.</p>` }
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("x⁶ · x²")}?`, choices: [`${M("x⁸")}`, `${M("x¹²")}`, `${M("2x⁸")}`, `${M("x⁴")}`], answer: 0,
      why: ["Same base: add the exponents, 6 + 2 = 8.", "This multiplies the exponents, which is the rule for a power of a power.", "Nothing doubles the coefficient; it is still 1.", "This subtracts the exponents, which is the rule for dividing."] },
    { lvl: "Easy", stem: `What is the value of ${M("5⁻² × 5⁴")}?`, num: 25,
      exp: "Add the exponents: −2 + 4 = 2, and 5² = 25." },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(3x²)³")}?`, choices: [`${M("27x⁶")}`, `${M("9x⁶")}`, `${M("27x⁵")}`, `${M("3x⁶")}`], answer: 0,
      why: ["3³ = 27 and (x²)³ = x⁶.", "This squares the 3 instead of cubing it.", "This adds the exponents 2 + 3 instead of multiplying.", "The 3 inside the parentheses has to be cubed too."] },
    { lvl: "Medium", stem: `Which expression is equal to ${M("√48")}?`, choices: [`${M("4√3")}`, `${M("2√6")}`, `${M("6√2")}`, `${M("16√3")}`], answer: 0,
      why: ["48 = 16 · 3, and √16 = 4.", "2√6 = √24.", "6√2 = √72.", "This pulls out 16 without taking its square root."] },
    { lvl: "Hard", stem: `If ${M("2ˣ = 32")}, what is the value of ${M("2ˣ⁻¹")}?`, num: 16,
      exp: "2ˣ⁻¹ = 2ˣ / 2 = 32 / 2 = 16. (Or: 2⁵ = 32, so x = 5 and 2⁴ = 16.)" }
  ],
  takeaway: "Multiply: add exponents. Divide: subtract. Power of a power: multiply. Zero gives 1 and negative means reciprocal. Simplify roots by pulling out perfect squares."
};
