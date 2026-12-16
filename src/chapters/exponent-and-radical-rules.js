// Chapter: Exponent and radical rules (Math, Unit 2: Advanced Math, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const RULES = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Rule</th><th scope="col">Pattern</th><th scope="col">Example</th></tr></thead>
<tbody><tr><th scope="row">Multiply, same base</th><td>${M("xᵃ · xᵇ = xᵃ⁺ᵇ")}</td><td>${M("x³ · x⁴ = x⁷")}</td></tr>
<tr><th scope="row">Divide, same base</th><td>${M("xᵃ / xᵇ = xᵃ⁻ᵇ")}</td><td>${M("x⁹ / x⁵ = x⁴")}</td></tr>
<tr><th scope="row">Power of a power</th><td>${M("(xᵃ)ᵇ = xᵃᵇ")}</td><td>${M("(x²)⁵ = x¹⁰")}</td></tr>
<tr><th scope="row">Power of a product</th><td>${M("(xy)ᵃ = xᵃyᵃ")}</td><td>${M("(3x)² = 9x²")}</td></tr>
<tr><th scope="row">Zero exponent</th><td>${M("x⁰ = 1")}</td><td>${M("17⁰ = 1")}</td></tr>
<tr><th scope="row">Negative exponent</th><td>${M("x⁻ᵃ = 1 / xᵃ")}</td><td>${M("2⁻³ = 1/8")}</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Exponent and radical rules",
  unit: "Math · Unit 2: Advanced Math · Chapter 2",
  minutes: 17,
  lesson: "equivalent-expressions",
  next: ["factoring", "Factoring patterns"],
  intro: "This chapter builds on Exponent basics with the forms the SAT likes in harder questions: fractional exponents, radicals with variables, adding and multiplying radicals, and equations where the unknown is in the exponent. Each rule comes with the reason it works, so you can rebuild it under pressure instead of guessing.",
  inShort: [
    "A fractional exponent is a root: x^(m/n) means the nth root of x to the mth power.",
    "Every radical can be rewritten as an exponent, so all the exponent rules apply to roots too.",
    "Simplify a radical by pulling out perfect squares. Only like radicals can be added.",
    "If two powers of the same base are equal, their exponents are equal. Rewrite both sides with a common base first."
  ],
  keys: [
    { big: "x^(m/n) = ⁿ√xᵐ", t: "Fraction exponent", d: "The bottom is the root, the top is the power." },
    { big: "√x = x^(1/2)", t: "Roots as powers", d: "Then add, subtract and multiply exponents as usual." },
    { big: "2ᵃ = 2ᵇ → a = b", t: "Same base", d: "Rewrite 4, 8, 16 and 32 as powers of 2." }
  ],
  sections: [
    {
      id: "why", title: "The six rules, and where they come from",
      short: "An exponent counts repeated multiplication. Every rule follows from counting factors.",
      body: `${RULES}<p>Each rule is just counting. ${M("x³ · x⁴")} is three x's times four x's, which is seven x's. Dividing cancels matching x's, so you subtract. ${M("(x²)⁵")} is five groups of two x's, ten in all.</p>
<p>The zero and negative rules keep the pattern going. Each step down in the exponent divides by x: ${M("x² → x¹ → x⁰ → x⁻¹")} means ${M("x² → x → 1 → 1/x")}. So ${M("x⁰ = 1")} and a negative exponent means a reciprocal, not a negative number.</p>
<p>All the rules need the <b>same base</b>. ${M("2³ · 5²")} can't be combined into one power; it's just ${M("8 × 25 = 200")}.</p>`
    },
    {
      id: "fractional", title: "Fractional exponents",
      short: "The denominator is the root and the numerator is the power. Take the root first to keep numbers small.",
      body: `<p>Why does ${M("x^(1/2)")} mean ${M("√x")}? Use the power rule: ${M("(x^(1/2))² = x^(1/2 · 2) = x¹ = x")}. A number that squares to x is the square root of x. In the same way, ${M("x^(1/3) = ∛x")}, and in general ${M("x^(m/n) = (ⁿ√x)ᵐ")}.</p>
<p>${M("625^(3/4)")}: the fourth root of 625 is 5, and ${M("5³ = 125")}. Taking the root first is easier than computing ${M("625³")}.</p>
<p>A negative exponent still means a reciprocal: ${M("27^(−2/3) = 1 / 27^(2/3) = 1/9")}. Deal with the three parts in any order: the minus sign flips, the denominator roots, the numerator powers.</p>`
    },
    {
      id: "combine", title: "Combining rules with variables",
      short: "Handle the numbers and each variable separately, applying the same rules to each.",
      body: `<p>In ${M("(2x³y⁻²)³ / (4x⁵y⁻⁴)")}, work in pieces:</p>
<ul><li>Numbers: ${M("2³ / 4 = 8 / 4 = 2")}.</li><li>x: ${M("x⁹ / x⁵ = x⁴")}.</li><li>y: ${M("y⁻⁶ / y⁻⁴ = y⁻²")}.</li></ul>
<p>So the result is ${M("2x⁴y⁻²")}, or ${M("2x⁴ / y²")}. Note that the power outside the parentheses reaches the coefficient too: ${M("(2x³)³")} is ${M("8x⁹")}, not ${M("2x⁹")}.</p>`,
      lab: { type: "steps", title: "Rewrite and solve",
        intro: "Step through each one.",
        sets: [
          { name: "Roots as powers", steps: [
            ["(x^(2/3))^(3/4) · √x", "Write the root as an exponent: √x = x^(1/2)."],
            ["x^(1/2) · x^(1/2)", "Power of a power: (2/3)(3/4) = 1/2."],
            ["x", "Add the exponents: 1/2 + 1/2 = 1."]] },
          { name: "Evaluate", steps: [
            ["8^(2/3)", "Bottom of the fraction: cube root. Top: square."],
            ["(∛8)²", "Root first."],
            ["2² = 4", "Much easier than 8² = 64 and then a cube root."]] },
          { name: "Same base", steps: [
            ["9ˣ = 27ˣ⁻¹", "Both 9 and 27 are powers of 3."],
            ["3²ˣ = 3³⁽ˣ⁻¹⁾", "9 = 3² and 27 = 3³."],
            ["2x = 3x − 3", "Same base, so the exponents are equal."],
            ["x = 3", "Check: 9³ = 729 and 27² = 729 ✓"]] }
        ] },
      trap: { title: "Trap: multiplying bases", html: `<p>${M("2³ · 4²")} is not ${M("8⁵")}. The rules only combine powers of the <b>same</b> base. Rewrite first: ${M("2³ · 2⁴ = 2⁷")}.</p>` }
    },
    {
      id: "radicals", title: "Working with radicals",
      short: "Pull out perfect squares. Add only like radicals. Multiply under one root sign.",
      body: `<p><b>Simplifying.</b> Look for the largest perfect-square factor: ${M("√48 = √(16 · 3) = 4√3")}. With variables, pull out even powers: ${M("√(50x³) = √(25x² · 2x) = 5x√(2x)")} for ${M("x ≥ 0")}.</p>
<p><b>Adding.</b> Radicals add like like terms, only when the part under the root matches: ${M("3√5 + 4√5 = 7√5")}. ${M("√9 + √16")} is ${M("3 + 4 = 7")}, not ${M("√25 = 5")}. Simplify first, and unlike-looking radicals sometimes become like: ${M("√12 + √27 = 2√3 + 3√3 = 5√3")}.</p>
<p><b>Multiplying.</b> Roots multiply under one sign: ${M("√6 · √15 = √90 = 3√10")}.</p>
<p><b>Rationalizing.</b> To clear a root from a denominator, multiply top and bottom by it: ${M("10/√5 = 10√5/5 = 2√5")}.</p>`
    },
    {
      id: "equations", title: "Equations with exponents",
      short: "Rewrite both sides as powers of one base, then set the exponents equal.",
      body: `<p>For ${M("4ˣ⁺¹ = 8ˣ")}: ${M("4 = 2²")} and ${M("8 = 2³")}, so ${M("2²ˣ⁺² = 2³ˣ")}, which gives ${M("2x + 2 = 3x")} and ${M("x = 2")}. Know the common families: powers of 2 (2, 4, 8, 16, 32, 64), of 3 (3, 9, 27, 81, 243) and of 5 (5, 25, 125, 625).</p>
<p>For equations with a fractional exponent, undo it with the reciprocal power: if ${M("x^(3/2) = 27")}, raise both sides to the ${M("2/3")}: ${M("x = 27^(2/3) = 9")}.</p>`,
      worked: { title: "Worked example: match the exponents",
        stem: `For ${M("x > 0")}, ${M("(x³)ᵏ · x^(1/2) = √(x¹⁹)")}. What is the value of k?`,
        steps: [
          ["Write everything as a power of x.", `Left: ${M("x^(3k + 1/2)")}. Right: ${M("x^(19/2)")}.`],
          ["Set the exponents equal.", `${M("3k + 1/2 = 19/2")}.`],
          ["Solve.", `${M("3k = 9")}, so k = 3.`]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Equivalent forms in the choices, mixed bases, and roots written as exponents.",
      body: `<ul><li><b>Equivalent forms.</b> The right answer may be ${M("x^(5/2)")} while your work gives ${M("x²√x")}. They're the same. Converting everything to exponents makes matching easy.</li>
<li><b>Mixed bases.</b> ${M("8ˣ · 4")} or ${M("27 / 9ˣ")}: rewrite every number as a power of the same small base before using any rule.</li>
<li><b>Negative and fractional together.</b> ${M("16^(−3/4)")}: root (2), power (8), reciprocal (1/8).</li>
<li><b>\"Which is equivalent for x > 0\".</b> The condition is there because roots of negative numbers misbehave; it just tells you to use the rules freely.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Rewrite as one base, then apply rules. Desmos checks equivalence by graphing.",
      body: `<p>Most exponent questions are fast once everything is written with one base. If you're stuck between two choices, Desmos can decide: graph the original and the choice, and the right one lies exactly on top.</p>
<p>For equations like ${M("9ˣ = 27ˣ⁻¹")}, Desmos can solve them directly: graph ${M("y = 9^x")} and ${M("y = 27^(x − 1)")} and click where they cross. Type fractional exponents with parentheses, such as ${M("x^(3/2)")}, or Desmos will read them differently.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the value of ${M("81^(3/4)")}?`, choices: ["27", "60.75", "729", "3"], answer: 0,
      why: ["The fourth root of 81 is 3, and 3³ = 27.", "This multiplies 81 by 3/4.", "729 is 81^(3/2): the fraction is flipped.", "3 is 81^(1/4); it still needs cubing."] },
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("∛(x²)")}, for ${M("x > 0")}?`, choices: [`${M("x^(2/3)")}`, `${M("x^(3/2)")}`, `${M("x⁶")}`, `${M("x^(−1/3)")}`], answer: 0,
      why: ["The root (3) goes in the denominator and the power (2) in the numerator.", "This puts the root on top.", "This multiplies 2 and 3 instead of dividing.", "A negative exponent means a reciprocal, not a root; ∛(x²) has the positive exponent 2/3."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(3x²y⁻³)² / (3x³y⁻⁵)")}, for nonzero x and y?`, choices: [`${M("3x / y")}`, `${M("3xy")}`, `${M("x / y")}`, `${M("3x / y¹¹")}`], answer: 0,
      why: ["9/3 = 3, x⁴/x³ = x, and y⁻⁶/y⁻⁵ = y⁻¹ = 1/y.", "−6 − (−5) is −1, not +1.", "The 3 inside must be squared too: 3² = 9, and 9/3 = 3.", "This subtracts 5 instead of −5: −6 − 5."] },
    { lvl: "Medium", stem: `If ${M("8ˣ⁺¹ = 16ˣ")}, what is the value of ${M("x")}?`, num: 3,
      exp: "8 = 2³ and 16 = 2⁴, so 2³ˣ⁺³ = 2⁴ˣ. Then 3x + 3 = 4x and x = 3. Check: 8⁴ = 4,096 = 16³ ✓." },
    { lvl: "Medium", stem: `For ${M("x ≥ 0")}, which expression is equivalent to ${M("√(72x³)")}?`, choices: [`${M("6x√(2x)")}`, `${M("36x√(2x)")}`, `${M("6x√(2x³)")}`, `${M("2x√(6x)")}`], answer: 0,
      why: ["72x³ = 36x² · 2x, and √(36x²) = 6x.", "This takes 36 out without its square root.", "This takes x out but leaves x³ inside: that is 6x²√(2x).", "2x√(6x) = √(24x³)."] },
    { lvl: "Hard", stem: `For ${M("x > 0")}, ${M("4x^(−3/2) = 1/2")}. What is the value of ${M("x")}?`, num: 4,
      exp: "Divide by 4: x^(−3/2) = 1/8. Take reciprocals: x^(3/2) = 8. Raise both sides to the 2/3 power: x = 8^(2/3) = (∛8)² = 2² = 4. Check: 4^(3/2) = 8, and 4 · (1/8) = 1/2 ✓." },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("√18 + √50")}?`, choices: [`${M("8√2")}`, `${M("√68")}`, `${M("15√2")}`, `${M("8√4")}`], answer: 0,
      why: ["√18 = 3√2 and √50 = 5√2, so the sum is 8√2.", "Radicals don't add by adding what's under the root.", "This multiplies 3 and 5 instead of adding.", "This adds the radicands, 2 + 2, as well as the coefficients."] },
    { lvl: "Hard", stem: `If ${M("2ˣ · 8ˣ⁻¹ = 4ˣ⁺³")}, what is the value of ${M("x")}?`, num: 4.5,
      exp: "Rewrite with base 2: 2ˣ · 2³⁽ˣ⁻¹⁾ = 2²⁽ˣ⁺³⁾, so 2^(4x − 3) = 2^(2x + 6). Then 4x − 3 = 2x + 6, 2x = 9 and x = 4.5." }
  ],
  takeaway: "Every exponent rule comes from counting factors, and they only combine powers of the same base. Read x^(m/n) as root n, power m, rewrite radicals as exponents, add only like radicals, and when the unknown is in the exponent, rewrite both sides with a common base and set the exponents equal."
};
