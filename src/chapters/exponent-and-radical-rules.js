// Chapter: Exponent and radical rules (Math, Unit 2: Advanced Math, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Exponent and radical rules",
  unit: "Math · Unit 2: Advanced Math · Chapter 2",
  minutes: 12,
  lesson: "equivalent-expressions",
  next: ["factoring", "Factoring patterns"],
  intro: "This chapter builds on Exponent basics with the forms the SAT likes in harder questions: fractional exponents, radicals with variables, and equations where the unknown is in the exponent.",
  inShort: [
    "A fractional exponent is a root: x^(m/n) means the nth root of x to the mth power.",
    "Every radical can be rewritten as an exponent, so all the exponent rules apply to roots too.",
    "If two powers of the same base are equal, their exponents are equal. Rewrite both sides with a common base first."
  ],
  keys: [
    { big: "x^(m/n) = ⁿ√xᵐ", t: "Fraction exponent", d: "The bottom is the root, the top is the power." },
    { big: "√x = x^(1/2)", t: "Roots as powers", d: "Then add, subtract and multiply exponents as usual." },
    { big: "2ᵃ = 2ᵇ → a = b", t: "Same base", d: "Rewrite 4, 8, 16 and 32 as powers of 2." }
  ],
  sections: [
    {
      id: "fractional", title: "Fractional exponents",
      short: "The denominator is the root and the numerator is the power. Take the root first to keep numbers small.",
      body: `<p>${M("x^(1/2) = √x")}, ${M("x^(1/3) = ∛x")}, and in general ${M("x^(m/n) = (ⁿ√x)ᵐ")}.</p>
<p>${M("625^(3/4)")}: the fourth root of 625 is 5, and ${M("5³ = 125")}. Taking the root first is easier than computing ${M("625³")}.</p>
<p>A negative exponent still means a reciprocal: ${M("27^(−2/3) = 1 / 27^(2/3) = 1/9")}.</p>`
    },
    {
      id: "combine", title: "Combining rules with variables",
      short: "Handle the numbers and each variable separately, applying the same rules to each.",
      body: `<p>In ${M("(2x³y⁻²)³ / (4x⁵y⁻⁴)")}, work in pieces:</p>
<ul><li>Numbers: ${M("2³ / 4 = 8 / 4 = 2")}.</li><li>x: ${M("x⁹ / x⁵ = x⁴")}.</li><li>y: ${M("y⁻⁶ / y⁻⁴ = y⁻²")}.</li></ul>
<p>So the result is ${M("2x⁴y⁻²")}, or ${M("2x⁴ / y²")}. To simplify a radical with variables, pull out perfect squares: ${M("√(50x³) = √(25x² · 2x) = 5x√(2x)")} for ${M("x ≥ 0")}.</p>`,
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
      id: "equations", title: "Equations with exponents",
      short: "Rewrite both sides as powers of one base, then set the exponents equal.",
      body: `<p>For ${M("4ˣ⁺¹ = 8ˣ")}: ${M("4 = 2²")} and ${M("8 = 2³")}, so ${M("2²ˣ⁺² = 2³ˣ")}, which gives ${M("2x + 2 = 3x")} and ${M("x = 2")}.</p>
<p>For equations with a fractional exponent, undo it with the reciprocal power: if ${M("x^(3/2) = 27")}, raise both sides to the ${M("2/3")}: ${M("x = 27^(2/3) = 9")}.</p>`,
      worked: { title: "Worked example: match the exponents",
        stem: `For ${M("x > 0")}, ${M("(x³)ᵏ · x^(1/2) = √(x¹⁹)")}. What is the value of k?`,
        steps: [
          ["Write everything as a power of x.", `Left: ${M("x^(3k + 1/2)")}. Right: ${M("x^(19/2)")}.`],
          ["Set the exponents equal.", `${M("3k + 1/2 = 19/2")}.`],
          ["Solve.", `${M("3k = 9")}, so k = 3.`]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the value of ${M("81^(3/4)")}?`, choices: ["27", "60.75", "729", "3"], answer: 0,
      why: ["The fourth root of 81 is 3, and 3³ = 27.", "This multiplies 81 by 3/4.", "729 is 81^(3/2): the fraction is flipped.", "3 is 81^(1/4); it still needs cubing."] },
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("∛(x²)")}, for ${M("x > 0")}?`, choices: [`${M("x^(2/3)")}`, `${M("x^(3/2)")}`, `${M("x⁶")}`, `${M("x^(−1/3)")}`], answer: 0,
      why: ["The root (3) goes in the denominator and the power (2) in the numerator.", "This puts the root on top.", "This multiplies 2 and 3 instead of dividing.", "This uses 1 − 2 = −1 on top, or treats the root as a negative power."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(3x²y⁻³)² / (3x³y⁻⁵)")}, for nonzero x and y?`, choices: [`${M("3x / y")}`, `${M("3xy")}`, `${M("x / y")}`, `${M("3x / y¹¹")}`], answer: 0,
      why: ["9/3 = 3, x⁴/x³ = x, and y⁻⁶/y⁻⁵ = y⁻¹ = 1/y.", "−6 − (−5) is −1, not +1.", "The 3 inside must be squared too: 3² = 9, and 9/3 = 3.", "This subtracts 5 instead of −5: −6 − 5."] },
    { lvl: "Medium", stem: `If ${M("8ˣ⁺¹ = 16ˣ")}, what is the value of ${M("x")}?`, num: 3,
      exp: "8 = 2³ and 16 = 2⁴, so 2³ˣ⁺³ = 2⁴ˣ. Then 3x + 3 = 4x and x = 3. Check: 8⁴ = 4,096 = 16³ ✓." },
    { lvl: "Medium", stem: `For ${M("x ≥ 0")}, which expression is equivalent to ${M("√(72x³)")}?`, choices: [`${M("6x√(2x)")}`, `${M("36x√(2x)")}`, `${M("6x√(2x³)")}`, `${M("2x√(6x)")}`], answer: 0,
      why: ["72x³ = 36x² · 2x, and √(36x²) = 6x.", "This takes 36 out without its square root.", "This takes x out but leaves x³ inside: that is 6x²√(2x).", "2x√(6x) = √(24x³)."] },
    { lvl: "Hard", stem: `For ${M("x > 0")}, ${M("4x^(−3/2) = 1/2")}. What is the value of ${M("x")}?`, num: 4,
      exp: "Divide by 4: x^(−3/2) = 1/8. Take reciprocals: x^(3/2) = 8. Raise both sides to the 2/3 power: x = 8^(2/3) = (∛8)² = 2² = 4. Check: 4^(3/2) = 8, and 4 · (1/8) = 1/2 ✓." }
  ],
  takeaway: "Read x^(m/n) as root n, power m, and rewrite radicals as exponents so the usual rules apply. When the unknown is in the exponent, rewrite both sides with a common base and set the exponents equal."
};
