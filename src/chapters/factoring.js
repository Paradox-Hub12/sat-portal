// Chapter: Factoring patterns (Math, Unit 2: Advanced Math, chapter 3). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Factoring patterns",
  unit: "Math · Unit 2: Advanced Math · Chapter 3",
  minutes: 18,
  lesson: "equivalent-expressions",
  next: ["quadratic-forms", "Quadratic forms: standard, vertex and factored"],
  intro: "Factoring is multiplying in reverse. It solves quadratics, simplifies fractions with x in them, and reveals the x-intercepts of a graph. This chapter explains why factoring is so useful, then walks through the five patterns that cover almost every SAT case, plus grouping and the factor test for bigger polynomials.",
  inShort: [
    "Always pull out the greatest common factor first.",
    "For x² + bx + c, find two numbers that multiply to c and add to b.",
    "When the leading coefficient isn't 1, split the middle term using a · c, then group.",
    "Watch for a² − b² = (a + b)(a − b) and perfect squares like x² + 10x + 25 = (x + 5)².",
    "(x − k) is a factor of a polynomial exactly when plugging in k gives 0."
  ],
  keys: [
    { big: "GCF first", t: "Step one", d: "Take out what every term shares." },
    { big: "× c, + b", t: "Trinomials", d: "Two numbers that multiply to c and add to b." },
    { big: "a² − b²", t: "Difference of squares", d: "Factors to (a + b)(a − b) every time." }
  ],
  sections: [
    {
      id: "why", title: "Why factor at all",
      short: "A product is zero only when one of its factors is zero. Factoring turns one hard equation into easy ones.",
      body: `<p>Multiplying takes ${M("(x − 3)(x + 5)")} and gives ${M("x² + 2x − 15")}. Factoring goes the other way. Why bother? Because of one simple fact: <b>if a product equals zero, at least one of the factors is zero</b>.</p>
<p>The equation ${M("x² + 2x − 15 = 0")} looks hard. Factored, it is ${M("(x − 3)(x + 5) = 0")}, which only works if ${M("x − 3 = 0")} or ${M("x + 5 = 0")}. So ${M("x = 3")} or ${M("x = −5")}. Those are also the x-intercepts of the graph of ${M("y = x² + 2x − 15")}.</p>
<p>Factoring also simplifies fractions with x in them, the same way ${M("12/18")} simplifies to ${M("2/3")} by cancelling a common factor of 6. And you can always check a factoring by multiplying it back out.</p>`
    },
    {
      id: "gcf", title: "Common factors and simple trinomials",
      short: "Pull out the GCF, then look for two numbers with the right product and sum.",
      body: `<p><b>GCF:</b> the greatest common factor is the biggest thing every term shares, numbers and variables. ${M("12x³ − 18x² = 6x²(2x − 3)")}. Check by distributing back. Always do this first; it makes everything after it smaller.</p>
<p><b>x² + bx + c:</b> when ${M("(x + p)(x + q)")} is multiplied out, it gives ${M("x² + (p + q)x + pq")}. So you need two numbers whose <b>product is c</b> and whose <b>sum is b</b>. For ${M("x² − 3x − 28")}, find two numbers that multiply to −28 and add to −3: −7 and 4. So ${M("(x − 7)(x + 4)")}.</p>
<p>Sign hints: if c is positive, both numbers have the same sign as b. If c is negative, the numbers have opposite signs, and the bigger one (in size) takes the sign of b. List factor pairs of c in order (1 × 28, 2 × 14, 4 × 7) until one pair works.</p>`
    },
    {
      id: "patterns", title: "Leading coefficients and special patterns",
      short: "When a ≠ 1, split the middle term using a · c. Recognize squares on sight.",
      body: `<p>For ${M("ax² + bx + c")} with ${M("a ≠ 1")}, find two numbers that multiply to ${M("a · c")} and add to b, split the middle term into those two pieces, and factor in pairs (grouping). The lab below shows each step.</p>
<p>Three special patterns are worth spotting before you start any search:</p>
<ul><li>${M("a² − b² = (a + b)(a − b)")}: ${M("4x² − 81 = (2x + 9)(2x − 9)")}. Two perfect squares with a minus between them.</li>
<li>${M("a² + 2ab + b² = (a + b)²")}: ${M("x² + 14x + 49 = (x + 7)²")}. First and last terms are squares, and the middle is twice their roots multiplied.</li>
<li>${M("a² − 2ab + b² = (a − b)²")}: ${M("9x² − 12x + 4 = (3x − 2)²")}.</li></ul>`,
      lab: { type: "steps", title: "Factor it",
        intro: "Step through each pattern.",
        sets: [
          { name: "a = 1", steps: [
            ["x² − 3x − 28", "Need two numbers: product −28, sum −3."],
            ["−7 and 4", "−7 × 4 = −28 and −7 + 4 = −3."],
            ["(x − 7)(x + 4)", "Check: x² + 4x − 7x − 28 ✓"]] },
          { name: "a ≠ 1", steps: [
            ["6x² + 7x − 3", "a · c = 6 × (−3) = −18. Need product −18, sum 7."],
            ["9 and −2", "9 × (−2) = −18 and 9 − 2 = 7."],
            ["6x² + 9x − 2x − 3", "Split the middle term."],
            ["3x(2x + 3) − 1(2x + 3)", "Factor each pair."],
            ["(3x − 1)(2x + 3)", "Pull out the shared (2x + 3)."]] },
          { name: "Squares", steps: [
            ["4x² − 81", "Two perfect squares with a minus between them."],
            ["(2x)² − 9²", "4x² = (2x)² and 81 = 9²."],
            ["(2x + 9)(2x − 9)", "a² − b² = (a + b)(a − b)."]] }
        ] },
      trap: { title: "Trap: a² + b² doesn't factor", html: `<p>${M("x² + 25")} is not ${M("(x + 5)(x − 5)")}, which equals ${M("x² − 25")}. A sum of two squares like x² + 25 can't be factored into real linear factors.</p>` }
    },
    {
      id: "bigger", title: "Grouping and the factor test",
      short: "Four terms: group in pairs. For any polynomial, (x − k) is a factor if p(k) = 0.",
      body: `<p><b>Grouping.</b> With four terms, factor the first pair and the last pair separately, and hope for a shared factor. ${M("x³ − 5x² + 2x − 10 = x²(x − 5) + 2(x − 5) = (x² + 2)(x − 5)")}.</p>
<p><b>The factor test.</b> For any polynomial ${M("p(x)")}, the expression ${M("(x − k)")} is a factor exactly when ${M("p(k) = 0")}. Why? If ${M("(x − k)")} is a factor, plugging in ${M("x = k")} makes that factor 0, so the whole product is 0. It also works backward. So to test whether ${M("(x + 2)")} is a factor, plug in ${M("x = −2")} (note the sign flip) and see if you get 0.</p>
<p>The SAT often states this in words: \"${M("p(4) = 0")}\" means ${M("(x − 4)")} is a factor, and the graph of ${M("y = p(x)")} crosses the x-axis at 4.</p>`
    },
    {
      id: "use", title: "Using factoring",
      short: "Set each factor to zero to solve, and cancel common factors to simplify fractions.",
      body: `<p><b>Solving:</b> if a product is 0, one of the factors is 0. ${M("3x² − 12x = 0")} becomes ${M("3x(x − 4) = 0")}, so ${M("x = 0")} or ${M("x = 4")}. Never divide both sides by x; you would lose the solution x = 0. Make sure one side is 0 before factoring: ${M("x² = 5x + 14")} must become ${M("x² − 5x − 14 = 0")} first.</p>
<p><b>Simplifying:</b> factor the top and bottom, then cancel a shared factor: ${M("(x² − x − 12) / (x − 4) = (x − 4)(x + 3) / (x − 4) = x + 3")} for ${M("x ≠ 4")}. Only whole factors cancel, never single terms.</p>`,
      worked: { title: "Worked example: a perfect square",
        stem: `If ${M("4x² + bx + 49 = (2x + c)²")} for all x, where b and c are positive constants, what is the value of b?`,
        steps: [
          ["Expand the right side.", `${M("(2x + c)² = 4x² + 4cx + c²")}.`],
          ["Match the constants.", `${M("c² = 49")}, so c = 7 (c is positive).`],
          ["Match the x-terms.", `${M("b = 4c = 28")}.`]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Hidden GCFs, disguised squares, and questions about factors instead of solutions.",
      body: `<ul><li><b>A hidden GCF.</b> ${M("2x² − 18")} looks stuck until you pull out 2: ${M("2(x² − 9) = 2(x + 3)(x − 3)")}.</li>
<li><b>Squares in disguise.</b> ${M("x⁴ − 16 = (x² + 4)(x² − 4) = (x² + 4)(x + 2)(x − 2)")}. Keep factoring until nothing more factors.</li>
<li><b>Factors versus solutions.</b> The solution ${M("x = −3")} matches the factor ${M("(x + 3)")}. The signs are opposite; a common trap choice flips them.</li>
<li><b>Sum or product of solutions.</b> Sometimes the question asks for the sum or product, not the solutions themselves. Factor, solve, then do what's asked.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Try product-and-sum for 20 seconds. If nothing comes, graph it.",
      body: `<p>Spend about 20 seconds looking for a factoring. If no pair of numbers appears, the quadratic may not factor nicely, and the next chapters' tools (the quadratic formula, or Desmos) are faster.</p>
<p>In Desmos, graph ${M("y = 6x² + 7x − 3")} and click the x-intercepts: ${M("−1.5")} and ${M("0.333")}. Those match the factors ${M("(2x + 3)")} and ${M("(3x − 1)")}. This also checks your factoring in seconds.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("x² + 9x + 14")}?`, choices: [`${M("(x + 2)(x + 7)")}`, `${M("(x + 1)(x + 14)")}`, `${M("(x − 2)(x − 7)")}`, `${M("(x + 2)(x − 7)")}`], answer: 0,
      why: ["2 × 7 = 14 and 2 + 7 = 9.", "1 × 14 = 14, but 1 + 14 = 15.", "This gives x² − 9x + 14.", "This gives x² − 5x − 14."] },
    { lvl: "Easy", stem: `What is the fully factored form of ${M("15x³ − 25x²")}?`, choices: [`${M("5x²(3x − 5)")}`, `${M("5x(3x² − 5)")}`, `${M("5x²(3x + 5)")}`, `${M("15x²(x − 25)")}`], answer: 0,
      why: ["5x² is the greatest common factor, and 15x³ ÷ 5x² = 3x, 25x² ÷ 5x² = 5.", "This distributes to 15x³ − 25x, not 25x².", "The sign inside should be minus.", "This takes out 15x² but leaves 25 undivided, so it distributes to 15x³ − 375x²."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("9x² − 25")}?`, choices: [`${M("(3x + 5)(3x − 5)")}`, `${M("(3x − 5)²")}`, `${M("(9x − 5)(x + 5)")}`, `${M("(3x − 25)(3x + 1)")}`], answer: 0,
      why: ["Difference of squares: (3x)² − 5².", "This gives 9x² − 30x + 25.", "This gives 9x² + 40x − 25.", "This gives 9x² − 72x − 25."] },
    { lvl: "Medium", stem: `For ${M("x ≠ −5")}, which expression is equivalent to ${M("(x² + 2x − 15) / (x + 5)")}?`, choices: [`${M("x − 3")}`, `${M("x + 3")}`, `${M("x + 5")}`, `${M("x − 15")}`], answer: 0,
      why: ["x² + 2x − 15 = (x + 5)(x − 3), and (x + 5) cancels.", "The factors are (x + 5)(x − 3), so the sign is minus.", "This cancels the wrong factor.", "This drops the x² and 2x terms instead of factoring."] },
    { lvl: "Medium", stem: `What is the sum of the solutions to ${M("5x² + 20x = 0")}?`, num: -4,
      exp: "5x(x + 4) = 0, so x = 0 or x = −4. The sum is −4. (Dividing by x would lose the solution 0.)" },
    { lvl: "Hard", stem: `The expression ${M("2x² + 5x − 12")} can be written as ${M("(2x − 3)(x + k)")}. What is the value of ${M("k")}?`, num: 4,
      exp: "(2x − 3)(x + k) = 2x² + (2k − 3)x − 3k. Matching: −3k = −12, so k = 4. Check the middle term: 2(4) − 3 = 5 ✓." },
    { lvl: "Medium", stem: `For the polynomial ${M("p(x) = x³ − 4x² + x + 6")}, which of the following is a factor of ${M("p(x)")}?`, choices: [`${M("x − 2")}`, `${M("x + 2")}`, `${M("x − 1")}`, `${M("x + 3")}`], answer: 0,
      why: ["p(2) = 8 − 16 + 2 + 6 = 0, so (x − 2) is a factor.", "p(−2) = −8 − 16 − 2 + 6 = −20, not 0.", "p(1) = 1 − 4 + 1 + 6 = 4, not 0.", "p(−3) = −27 − 36 − 3 + 6 = −60, not 0."] },
    { lvl: "Hard", stem: `What is the sum of all solutions to ${M("x³ + 3x² − 4x − 12 = 0")}?`, num: -3,
      exp: "Group: x²(x + 3) − 4(x + 3) = (x² − 4)(x + 3) = (x + 2)(x − 2)(x + 3). The solutions are −2, 2 and −3, which add to −3." }
  ],
  takeaway: "Factoring turns one hard equation into easy ones, because a product is zero only when a factor is zero. Take out the GCF, use product-and-sum for trinomials, the a · c split when a ≠ 1, grouping for four terms, and the square patterns on sight. (x − k) is a factor exactly when p(k) = 0."
};
