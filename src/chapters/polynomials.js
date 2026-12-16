// Chapter: Polynomials and multiplying binomials (Math, Unit 2: Advanced Math, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Polynomials and multiplying binomials",
  unit: "Math · Unit 2: Advanced Math · Chapter 1",
  minutes: 17,
  lesson: "equivalent-expressions",
  next: ["exponent-and-radical-rules", "Exponent and radical rules"],
  intro: "Adding, subtracting and multiplying polynomials is the groundwork for every quadratic and \"equivalent expression\" question on the SAT. This chapter starts with the vocabulary, explains why each move works, and then makes those moves automatic, including the shortcut of finding one coefficient without expanding everything.",
  inShort: [
    "A polynomial is a sum of terms like 4x² − 3x + 2. Its degree is the highest power of x.",
    "Add or subtract polynomials by combining like terms. Subtracting a polynomial flips the sign of every one of its terms.",
    "To multiply, every term in the first factor multiplies every term in the second.",
    "Learn the special products: (a + b)², (a − b)² and (a + b)(a − b).",
    "If two polynomials are equal for all x, their matching coefficients are equal."
  ],
  keys: [
    { big: "−(a − b + c)", t: "Subtracting", d: "Flips every sign: −a + b − c." },
    { big: "every × every", t: "Multiplying", d: "2 terms × 3 terms makes 6 products before combining." },
    { big: "a² − b²", t: "Special product", d: "(a + b)(a − b): the middle terms cancel." }
  ],
  sections: [
    {
      id: "why", title: "The words you need",
      short: "Terms, coefficients, constants, degree and like terms.",
      body: `<p>A <b>term</b> is a number, a variable, or a product of them, like ${M("7x²")}, ${M("−3x")} or ${M("5")}. The number in front is the <b>coefficient</b> (7 and −3 here), and a term with no variable is the <b>constant</b>. A <b>polynomial</b> is a sum of terms with whole-number powers. Written from the highest power down, ${M("7x² − 3x + 5")} is in <b>standard form</b>, and its <b>degree</b> is 2.</p>
<p><b>Like terms</b> have exactly the same variable part: ${M("4x²")} and ${M("−x²")} are like terms, but ${M("4x²")} and ${M("4x")} are not. Only like terms can be combined, the same way 4 apples and 3 apples make 7 apples, but 4 apples and 3 oranges stay as they are.</p>
<p>Keep each term's sign attached to it. In ${M("7x² − 3x + 5")}, the middle term is ${M("−3x")}, not ${M("3x")}. Almost every polynomial mistake is a lost sign.</p>`
    },
    {
      id: "add", title: "Adding and subtracting",
      short: "Line up like terms. When you subtract, change the sign of every term in the second polynomial first.",
      body: `<p>To add, drop the parentheses and combine like terms: ${M("(4x² − 3x + 2) + (x² + 5x − 6) = 5x² + 2x − 4")}.</p>
<p>To subtract, distribute the minus first. Subtracting a polynomial means subtracting <i>every</i> term in it, so every sign inside flips: ${M("(4x² − 3x + 2) − (x² + 5x − 6) = 4x² − 3x + 2 − x² − 5x + 6 = 3x² − 8x + 8")}.</p>
<p>When a number multiplies a polynomial, it reaches every term too: ${M("3(2x² − x + 4) = 6x² − 3x + 12")}.</p>`,
      trap: { title: "Trap: only flipping the first sign", html: `<p><span class="ch-no">Wrong:</span> ${M("4x² − 3x + 2 − x² + 5x − 6")}.<br><span class="ch-yes">Right:</span> ${M("4x² − 3x + 2 − x² − 5x + 6")}. The minus reaches every term in the parentheses.</p>` }
    },
    {
      id: "multiply", title: "Multiplying",
      short: "Multiply each term of one factor by each term of the other, then combine like terms.",
      body: `<p>Multiplying polynomials is the distributive property used again and again. When you multiply, the coefficients multiply and the exponents add: ${M("3x · 2x = 6x²")} and ${M("x · x² = x³")}.</p>
<p>For two binomials, there are four products. ${M("(3x − 2)(2x + 5)")}: ${M("3x · 2x")}, ${M("3x · 5")}, ${M("−2 · 2x")}, ${M("−2 · 5")}. Then combine the middle two. Some people remember this as FOIL (first, outer, inner, last), but the real rule is simply \"every term times every term\".</p>
<p>The same idea works for longer factors; just keep track of every pair. A 2-term factor times a 3-term factor makes 6 products. A grid with one factor along the top and the other down the side helps you not miss any.</p>`,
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
      body: `<p>Three products appear so often that it pays to know them on sight:</p>
<ul><li>${M("(a + b)² = a² + 2ab + b²")}</li><li>${M("(a − b)² = a² − 2ab + b²")}</li><li>${M("(a + b)(a − b) = a² − b²")}</li></ul>
<p>The middle term ${M("2ab")} is the one people forget. ${M("(x + 6)²")} is ${M("x² + 12x + 36")}, not ${M("x² + 36")}. In the third pattern, the middle terms cancel: ${M("(2x + 7)(2x − 7) = 4x² − 49")}.</p>
<p>To divide a polynomial by a single term, divide <b>each</b> term: ${M("(6x³ − 9x² + 12x) / (3x) = 2x² − 3x + 4")}.</p>
<p>If two polynomials are equal for all x, their matching coefficients are equal. That turns a hard-looking question into a one-line equation.</p>`,
      worked: { title: "Worked example: find the constant",
        stem: `If ${M("(x + a)(x − 5) = x² + 2x − 35")} for all values of x, what is the value of a?`,
        steps: [
          ["Expand the left side.", `${M("x² − 5x + ax − 5a = x² + (a − 5)x − 5a")}.`],
          ["Match the x-coefficients.", `${M("a − 5 = 2")}, so a = 7.`],
          ["Check the constants.", "−5(7) = −35 ✓."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Answer choices that are all close, one coefficient asked for, and constants hidden in the factors.",
      body: `<ul><li><b>Choices that differ by one sign.</b> All four choices look alike, so a single dropped sign lands on a wrong answer. Write every term with its sign before combining.</li>
<li><b>Only one coefficient asked for.</b> \"What is the coefficient of x?\" You don't need the whole product, just the pairs that make an x-term. In ${M("(2x − 1)(x² + 5x − 3)")}, the x-terms come from ${M("2x · (−3)")} and ${M("−1 · 5x")}, so the coefficient is ${M("−6 − 5 = −11")}.</li>
<li><b>Unknown constants.</b> \"For all x\" with letters like a, b and k in the factors: expand, then match the x², x and constant parts one at a time.</li>
<li><b>Combinations of functions.</b> Given ${M("p(x)")} and ${M("q(x)")}, find ${M("p(x) − 2q(x)")}. Multiply all of q by 2 first, then subtract every term.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Expand carefully by hand, then use Desmos or a test value to check equivalence.",
      body: `<p>Most of these take 30 to 60 seconds by hand. If you're unsure whether two expressions are equivalent, there are two quick checks:</p>
<ul><li><b>Test a value.</b> Put ${M("x = 2")} into the original and into a choice. Equivalent expressions give the same number. (Avoid 0 and 1, which can make different expressions agree by accident.)</li>
<li><b>Graph both in Desmos.</b> Equivalent expressions draw exactly the same curve, so the second graph sits right on top of the first.</li></ul>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("(5x² − 2x + 7) − (2x² + 4x − 3)")}?`, choices: [`${M("3x² − 6x + 10")}`, `${M("3x² + 2x + 4")}`, `${M("3x² − 6x + 4")}`, `${M("7x² + 2x + 4")}`], answer: 0,
      why: ["Flip every sign in the second polynomial: 5x² − 2x² − 2x − 4x + 7 + 3.", "This subtracts only the x² term and adds the rest.", "This doesn't flip the sign of −3.", "This adds the polynomials instead of subtracting."] },
    { lvl: "Easy", stem: `When ${M("(2x + 3)(x − 7)")} is written as ${M("ax² + bx + c")}, what is the value of b?`, num: -11,
      exp: "2x · (−7) = −14x and 3 · x = 3x, so b = −14 + 3 = −11. (The full product is 2x² − 11x − 21.)" },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(5x − 3)²")}?`, choices: [`${M("25x² − 30x + 9")}`, `${M("25x² + 9")}`, `${M("25x² − 15x + 9")}`, `${M("10x² − 30x + 9")}`], answer: 0,
      why: ["(5x)² − 2(5x)(3) + 3² = 25x² − 30x + 9.", "This squares each term and loses the middle term.", "The middle term is 2 · 5x · 3 = 30x.", "(5x)² is 25x², not 10x²."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(8x³ + 12x² − 4x) / (4x)")}, for ${M("x ≠ 0")}?`, choices: [`${M("2x² + 3x − 1")}`, `${M("2x³ + 3x² − x")}`, `${M("2x² + 12x − 4")}`, `${M("8x² + 12x − 4")}`], answer: 0,
      why: ["Divide each term by 4x: 2x², 3x, −1.", "This divides the coefficients but not the x's.", "This divides only the first term.", "This divides by x but not by 4."] },
    { lvl: "Medium", stem: `If ${M("(x + a)(x + 6) = x² + 2x − 24")} for all values of ${M("x")}, what is the value of ${M("a")}?`, num: -4,
      exp: "The x-coefficient is a + 6 = 2, so a = −4. Check the constant: 6(−4) = −24 ✓." },
    { lvl: "Hard", stem: `If ${M("(ax + 3)(2x − b) = 6x² − 9x − 15")} for all values of ${M("x")}, where ${M("a")} and ${M("b")} are constants, what is the value of ${M("a + b")}?`, num: 8,
      exp: "x² terms: 2a = 6, so a = 3. Constants: −3b = −15, so b = 5. Check x-terms: −ab + 6 = −15 + 6 = −9 ✓. a + b = 8." },
    { lvl: "Medium", stem: `When ${M("(x + 3)(x² − 2x + 4)")} is expanded and simplified, what is the coefficient of ${M("x")}?`, num: -2,
      exp: "The x-terms come from x · 4 = 4x and 3 · (−2x) = −6x. Together 4x − 6x = −2x, so the coefficient is −2. (The full product is x³ + x² − 2x + 12.)" },
    { lvl: "Hard", stem: `Given ${M("p(x) = 2x² − 3x + 1")} and ${M("q(x) = x² + 4x − 5")}, which expression is equivalent to ${M("p(x) − 2q(x)")}?`, choices: [`${M("−11x + 11")}`, `${M("−11x + 6")}`, `${M("5x − 9")}`, `${M("4x² + 5x − 9")}`], answer: 0,
      why: ["2q(x) = 2x² + 8x − 10. Then 2x² − 3x + 1 − 2x² − 8x + 10 = −11x + 11.", "This doesn't multiply the −5 by 2.", "This flips only the first sign of 2q(x).", "This adds 2q(x) instead of subtracting it."] }
  ],
  takeaway: "Combine only like terms, let a minus sign reach every term, and multiply every term by every term. Know the three special products, match coefficients when expressions are equal for all x, and find a single coefficient by multiplying only the pairs that make it."
};
