// Chapter: Polynomials and multiplying binomials (Math, Unit 2: Advanced Math, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Polynomials and multiplying binomials",
  unit: "Math · Unit 2: Advanced Math · Chapter 1",
  minutes: 12,
  lesson: "equivalent-expressions",
  next: ["exponent-and-radical-rules", "Exponent and radical rules"],
  intro: "Adding, subtracting and multiplying polynomials is the groundwork for every quadratic and \"equivalent expression\" question on the SAT. This chapter makes those moves automatic.",
  inShort: [
    "Add or subtract polynomials by combining like terms. Subtracting a polynomial flips the sign of every one of its terms.",
    "To multiply, every term in the first factor multiplies every term in the second.",
    "Learn the special products: (a + b)², (a − b)² and (a + b)(a − b)."
  ],
  keys: [
    { big: "−(a − b + c)", t: "Subtracting", d: "Flips every sign: −a + b − c." },
    { big: "every × every", t: "Multiplying", d: "2 terms × 3 terms makes 6 products before combining." },
    { big: "a² − b²", t: "Special product", d: "(a + b)(a − b): the middle terms cancel." }
  ],
  sections: [
    {
      id: "add", title: "Adding and subtracting",
      short: "Line up like terms. When you subtract, change the sign of every term in the second polynomial first.",
      body: `<p>A <b>polynomial</b> is a sum of terms like ${M("4x² − 3x + 2")}. Its <b>degree</b> is the highest power of x (here 2).</p>
<p>${M("(4x² − 3x + 2) + (x² + 5x − 6) = 5x² + 2x − 4")}. To subtract, distribute the minus first: ${M("(4x² − 3x + 2) − (x² + 5x − 6) = 4x² − 3x + 2 − x² − 5x + 6 = 3x² − 8x + 8")}.</p>`,
      trap: { title: "Trap: only flipping the first sign", html: `<p><span class="ch-no">Wrong:</span> ${M("4x² − 3x + 2 − x² + 5x − 6")}.<br><span class="ch-yes">Right:</span> ${M("4x² − 3x + 2 − x² − 5x + 6")}. The minus reaches every term in the parentheses.</p>` }
    },
    {
      id: "multiply", title: "Multiplying",
      short: "Multiply each term of one factor by each term of the other, then combine like terms.",
      body: `<p>For two binomials, there are four products. ${M("(3x − 2)(2x + 5)")}: ${M("3x · 2x")}, ${M("3x · 5")}, ${M("−2 · 2x")}, ${M("−2 · 5")}. Then combine the middle two.</p>
<p>The same idea works for longer factors; just keep track of every pair. A grid with one factor along the top and the other down the side helps.</p>`,
      lab: { type: "steps", title: "Multiply it out",
        intro: "Step through each product.",
        sets: [
          { name: "Two binomials", steps: [
            ["(3x − 2)(2x + 5)", "Four products: first, outer, inner, last."],
            ["6x² + 15x − 4x − 10", "3x · 2x, 3x · 5, −2 · 2x, −2 · 5."],
            ["6x² + 11x − 10", "Combine the x-terms: 15x − 4x."]] },
          { name: "A square", steps: [
            ["(x − 4)²", "This means (x − 4)(x − 4), not x² − 16."],
            ["x² − 4x − 4x + 16", "Four products."],
            ["x² − 8x + 16", "Pattern: (a − b)² = a² − 2ab + b²."]] },
          { name: "2 × 3 terms", steps: [
            ["(x + 2)(x² − 3x + 1)", "Six products: x times each of three terms, then 2 times each."],
            ["x³ − 3x² + x + 2x² − 6x + 2", "Keep every sign with its term."],
            ["x³ − x² − 5x + 2", "Combine: −3x² + 2x² = −x² and x − 6x = −5x."]] }
        ] }
    },
    {
      id: "special", title: "Special products and matching",
      short: "Recognize the three patterns, and match coefficients when two expressions are equal for every x.",
      body: `<ul><li>${M("(a + b)² = a² + 2ab + b²")}</li><li>${M("(a − b)² = a² − 2ab + b²")}</li><li>${M("(a + b)(a − b) = a² − b²")}</li></ul>
<p>To divide a polynomial by a single term, divide <b>each</b> term: ${M("(6x³ − 9x² + 12x) / (3x) = 2x² − 3x + 4")}.</p>
<p>If two polynomials are equal for all x, their matching coefficients are equal. That turns a hard-looking question into a one-line equation.</p>`,
      worked: { title: "Worked example: find the constant",
        stem: `If ${M("(x + a)(x − 5) = x² + 2x − 35")} for all values of x, what is the value of a?`,
        steps: [
          ["Expand the left side.", `${M("x² − 5x + ax − 5a = x² + (a − 5)x − 5a")}.`],
          ["Match the x-coefficients.", `${M("a − 5 = 2")}, so a = 7.`],
          ["Check the constants.", "−5(7) = −35 ✓."]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("(4x² − 3x + 2) − (x² + 5x − 6)")}?`, choices: [`${M("3x² − 8x + 8")}`, `${M("3x² + 2x − 4")}`, `${M("3x² − 8x − 4")}`, `${M("5x² + 2x − 4")}`], answer: 0,
      why: ["Flip every sign in the second polynomial: 4x² − x² − 3x − 5x + 2 + 6.", "This subtracts only the x² term and adds the rest.", "This doesn't flip the sign of −6.", "This adds the polynomials instead of subtracting."] },
    { lvl: "Easy", stem: `When ${M("(2x + 3)(x − 7)")} is written as ${M("ax² + bx + c")}, what is the value of b?`, num: -11,
      exp: "2x · (−7) = −14x and 3 · x = 3x, so b = −14 + 3 = −11. (The full product is 2x² − 11x − 21.)" },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(5x − 3)²")}?`, choices: [`${M("25x² − 30x + 9")}`, `${M("25x² + 9")}`, `${M("25x² − 15x + 9")}`, `${M("10x² − 30x + 9")}`], answer: 0,
      why: ["(5x)² − 2(5x)(3) + 3² = 25x² − 30x + 9.", "This squares each term and loses the middle term.", "The middle term is 2 · 5x · 3 = 30x.", "(5x)² is 25x², not 10x²."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(6x³ − 9x² + 12x) / (3x)")}, for ${M("x ≠ 0")}?`, choices: [`${M("2x² − 3x + 4")}`, `${M("2x³ − 3x² + 4x")}`, `${M("2x² − 9x + 12")}`, `${M("3x² − 6x + 9")}`], answer: 0,
      why: ["Divide each term by 3x: 2x², −3x, 4.", "This divides the coefficients but not the x's.", "This divides only the first term.", "This subtracts 3 instead of dividing by 3x."] },
    { lvl: "Hard", stem: `If ${M("(x + a)(x + 6) = x² + 2x − 24")} for all values of ${M("x")}, what is the value of ${M("a")}?`, num: -4,
      exp: "The x-coefficient is a + 6 = 2, so a = −4. Check the constant: 6(−4) = −24 ✓." },
    { lvl: "Hard", stem: `If ${M("(ax + 3)(2x − b) = 6x² − 9x − 15")} for all values of ${M("x")}, where ${M("a")} and ${M("b")} are constants, what is the value of ${M("a + b")}?`, num: 8,
      exp: "x² terms: 2a = 6, so a = 3. Constants: −3b = −15, so b = 5. Check x-terms: −ab + 6 = −15 + 6 = −9 ✓. a + b = 8." }
  ],
  takeaway: "Subtracting flips every sign, multiplying pairs every term with every term, and the three special products save time. When two expressions are equal for all x, match coefficients."
};
