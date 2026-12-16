// Lesson: Equivalent expressions (Advanced Math). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Equivalent expressions: expand, factor, rewrite",
  intro: "Two expressions are equivalent when they give the same value for every x. SAT questions ask you to expand, factor, simplify and match forms. Learn the handful of patterns that do almost all the work, and a fast way to check any answer.",
  hook: { stem: `Which expression is equivalent to ${M("(2x + 3)² − 4x²")}?`,
    choices: [M("12x + 9"), M("9"), M("6x + 9"), M("8x² + 12x + 9")], answer: 0,
    why: ["(2x + 3)² = 4x² + 12x + 9. Subtract 4x² and 12x + 9 is left.", "This squares each term separately: (2x + 3)² is not 4x² + 9. The middle term 2(2x)(3) = 12x is missing.", "The middle term is 2 × 2x × 3 = 12x, not 6x.", "The 4x² is subtracted, so the x² terms cancel instead of adding up."] },
  basics: [
    { title: "Distribute and combine like terms",
      html: "<p><b>Distribute</b>: multiply the outside term by every term inside. " + M("−2(3x − 5) = −6x + 10") + ".</p><p><b>Combine like terms</b>: terms with exactly the same variable part. 3x² and −x² combine to 2x²; 3x² and 3x do <b>not</b> combine.</p><p>To multiply two binomials, multiply each term in the first by each term in the second (4 products), then combine.</p>",
      visual: '<div class="ls-vis"><div class="ls-box"><b>(x + 4)(x − 2)</b></div><div class="ls-flow"><span class="a">x·x = x²</span><span class="a">x·(−2) = −2x</span><span class="g">4·x = 4x</span><span class="g">4·(−2) = −8</span></div><div class="ls-flow"><span>x² + 2x − 8</span></div></div>',
      check: { stem: `Which is equivalent to ${M("(x + 5)(x − 3)")}?`, choices: [M("x² + 2x − 15"), M("x² − 15"), M("x² + 8x − 15"), M("x² − 2x − 15")], answer: 0,
        why: ["x² − 3x + 5x − 15 = x² + 2x − 15.", "This skips the two middle products, −3x and 5x.", "The middle terms are −3x and +5x, which add to 2x, not 8x.", "The signs of the middle terms are swapped: it's +5x − 3x."] } },
    { title: "Three patterns to know by sight",
      html: "<ul><li>" + M("(a + b)² = a² + 2ab + b²") + "</li><li>" + M("(a − b)² = a² − 2ab + b²") + "</li><li>" + M("(a + b)(a − b) = a² − b²") + " (difference of squares)</li></ul><p>The classic trap: " + M("(x + 3)²") + " is <b>not</b> " + M("x² + 9") + ". It's " + M("x² + 6x + 9") + ". Always include the middle term 2ab.</p><p>Spot them in reverse too: " + M("x² − 49 = (x + 7)(x − 7)") + ".</p>",
      check: { stem: `Which is equivalent to ${M("x² − 10x + 25")}?`, choices: [M("(x − 5)²"), M("(x + 5)²"), M("(x − 5)(x + 5)"), M("(x − 25)(x − 1)")], answer: 0,
        why: ["a = x, b = 5: x² − 2(5)x + 25. That's the (a − b)² pattern.", "(x + 5)² has +10x, not −10x.", "That's x² − 25, with no x-term.", "That multiplies out to x² − 26x + 25."] } },
    { title: "Factoring: undo the multiplying",
      html: "<p><b>Factoring</b> writes an expression as a product. Try in this order:</p><ol><li><b>Greatest common factor</b> first: " + M("6x² + 9x = 3x(2x + 3)") + ".</li><li><b>Trinomials</b> " + M("x² + bx + c") + ": find two numbers that <b>multiply to c</b> and <b>add to b</b>. For x² − 2x − 15: −5 and 3, so " + M("(x − 5)(x + 3)") + ".</li><li><b>Patterns</b>: difference of squares and perfect squares.</li></ol><p>Check any factoring by multiplying it back out.</p>",
      check: { stem: `Which is a factored form of ${M("x² + x − 12")}?`, choices: [M("(x + 4)(x − 3)"), M("(x − 4)(x + 3)"), M("(x + 6)(x − 2)"), M("(x + 12)(x − 1)")], answer: 0,
        why: ["4 × (−3) = −12 and 4 + (−3) = 1. ✓", "−4 + 3 = −1, so this gives −x, not +x.", "6 + (−2) = 4, so this gives 4x.", "12 + (−1) = 11, so this gives 11x."] } },
    { title: "Exponent rules",
      html: "<ul><li>Multiply same base: <b>add</b> exponents. " + M("x³ · x⁴ = x⁷") + "</li><li>Divide: <b>subtract</b>. " + M("x⁹ / x² = x⁷") + "</li><li>Power of a power: <b>multiply</b>. " + M("(x³)² = x⁶") + "</li><li>" + M("x⁰ = 1") + " and " + M("x⁻² = 1/x²") + " (for x ≠ 0)</li><li>Fraction exponents are roots: " + M("x<sup>1/2</sup> = √x") + " and " + M("x<sup>3/4</sup> = ⁴√(x³)") + " (the bottom number is the root)</li></ul>",
      check: { stem: `Which is equivalent to ${M("(x³)² · x⁴")}?`, choices: [M("x¹⁰"), M("x⁹"), M("x²⁴"), M("x²⁰")], answer: 0,
        why: ["(x³)² = x⁶, then x⁶ · x⁴ = x¹⁰.", "This adds all three numbers. The 2 is a power of a power, so multiply 3 × 2.", "This multiplies everything. When you multiply same-base terms, add the exponents.", "This adds 3 + 2 and then multiplies by 4. Only (x³)² multiplies exponents (6); then add: 6 + 4."] } },
    { title: "Match the coefficients",
      html: "<p>A common hard question: \"" + M("(ax + 3)(2x − 5) = 6x² + bx − 15") + " for all x. What is b?\"</p><p>\"For all x\" means the two sides are the <b>same expression</b>. Expand the left side, then match the numbers in front of x², x and the constant one by one.</p><p>Also for rational expressions: factor top and bottom, then cancel common <b>factors</b> (never single terms). " + M("(x² − 9)/(x + 3) = x − 3") + " (for x ≠ −3).</p>",
      check: { stem: `If ${M("(x + k)² = x² + 8x + 16")} for all values of ${M("x")}, what is ${M("k")}?`, choices: ["4", "8", "16", "2"], answer: 0,
        why: ["(x + k)² = x² + 2kx + k². So 2k = 8 and k² = 16: k = 4.", "8 is 2k, not k.", "16 is k², not k.", "2k = 8 gives k = 4, not 2."] } }
  ],
  glossary: [
    ["Equivalent expressions", "Expressions that have the same value for every value of the variable."], ["Term", "A part of an expression separated by + or −, like 3x² or −5."],
    ["Like terms", "Terms with exactly the same variable and power, like 4x² and −x²."], ["Coefficient", "The number multiplying a variable part, like 6 in 6x²."],
    ["Binomial / trinomial", "An expression with two terms / three terms."], ["Factor", "To write an expression as a product, like x² − 9 = (x + 3)(x − 3)."],
    ["Difference of squares", "a² − b² = (a + b)(a − b)."], ["Exponent", "The small raised number showing repeated multiplication."],
    ["Rational expression", "A fraction with polynomials on top and bottom."]
  ],
  practice: { type: "sort", label: "Match", title: "Practice: find the equivalent forms",
    intro: "Tap an expression, then tap the expression it's equivalent to. One group is for expressions that match none of them.",
    buckets: [{ k: "sq", name: "x² + 6x + 9" }, { k: "ds", name: "x² − 9" }, { k: "gc", name: "x² + 3x" }, { k: "no", name: "None of these", hint: "the traps" }],
    items: [["(x + 3)²", "sq", "(x + 3)(x + 3) = x² + 3x + 3x + 9."], ["(x − 3)(x + 3)", "ds", "Difference of squares: x² − 3²."], ["x(x + 3)", "gc", "x times x is x², x times 3 is 3x."],
      ["x² + 9", "no", "This is the classic trap. (x + 3)² has a middle term, 6x; x² + 9 has none, and it can't be factored over the real numbers."], ["−9 + x²", "ds", "Same terms, different order."], ["(3 + x)²", "sq", "Order inside doesn't matter: 9 + 6x + x²."],
      ["3x + x²", "gc", "Same terms, different order."], ["(x + 9)(x − 1)", "no", "This expands to x² + 8x − 9."], ["(x − 3)²", "no", "This is x² − 6x + 9. The middle sign matters."], ["x · x + 3 · x", "gc", "x · x = x², and 3 · x = 3x."]],
    done: "Expand anything you aren't sure of. If two expressions match term by term, they're equivalent." },
  worked: { stem: `If ${M("(ax + 3)(2x − 5) = 6x² + bx − 15")} for all values of ${M("x")}, where ${M("a")} and ${M("b")} are constants, what is the value of ${M("b")}?`,
    choices: ["−9", "9", "−21", "−15"], answer: 0,
    steps: [["Expand the left side.", M("(ax + 3)(2x − 5) = 2ax² − 5ax + 6x − 15") + "."],
      ["Match the x² terms.", M("2a = 6") + ", so " + M("a = 3") + "."],
      ["Match the x terms.", "The x terms are −5ax + 6x = (−5a + 6)x. With a = 3: −15 + 6 = −9."],
      ["So b = −9.", "The constants also match: −15 = −15 ✓.", "reveal"],
      ["Why the others are wrong.", "9 drops a minus sign. −21 subtracts 6 instead of adding it. −15 forgets the 6x from 3 × 2x.", "eliminate"]] },
  yourTurnIntro: "Your turn: expand one, then factor one.",
  yourTurn: [
    { type: "fill", stem: `Expand ${M("(x − 4)(x + 7)")} into ${M("x² + bx + c")}.`,
      rows: [{ pre: "Middle term: 7x − 4x, so b =", label: "b", answer: 3, hint: "7 − 4 = ?", ok: "b = 3." },
        { pre: "Constant: (−4)(7), so c =", label: "c", answer: -28, hint: "A negative times a positive is negative.", ok: "c = −28, so the expression is x² + 3x − 28." }],
      done: "x² + 3x − 28." },
    { type: "mc", stem: "Now factor completely.", q: { stem: `Which is equivalent to ${M("3x² − 12")}?`,
      choices: [M("3(x − 2)(x + 2)"), M("3(x − 2)²"), M("(3x − 2)(x + 6)"), M("3(x² − 12)")], answer: 0,
      why: ["Take out 3: 3(x² − 4). Then x² − 4 is a difference of squares: (x − 2)(x + 2).", "(x − 2)² = x² − 4x + 4, which has an x-term.", "That expands to 3x² + 16x − 12.", "3(x² − 12) = 3x² − 36. Each term inside must be divided by 3."] } }
  ],
  checks: [
    { stem: `Which is equivalent to ${M("(6x² + 9x)/(3x)")}, for ${M("x ≠ 0")}?`, choices: [M("2x + 3"), M("2x + 9"), M("6x + 3"), M("2x² + 3x")], answer: 0,
      why: ["Divide each term by 3x: 6x²/3x = 2x and 9x/3x = 3.", "Both terms must be divided by 3x, including 9x.", "The 6x² must be divided by 3x too.", "This divides by 3 but not by x."] },
    { stem: `Which is equivalent to ${M("4x² − 25")}?`, choices: [M("(2x − 5)(2x + 5)"), M("(2x − 5)²"), M("(4x − 5)(x + 5)"), M("4(x − 5)(x + 5)")], answer: 0,
      why: ["4x² = (2x)² and 25 = 5², so it's a difference of squares.", "(2x − 5)² has a middle term, −20x.", "That expands to 4x² + 15x − 25.", "That's 4x² − 100."] },
    { stem: `Which is equivalent to ${M("x⁻³ · x⁵")}, for ${M("x ≠ 0")}?`, choices: [M("x²"), M("x⁸"), M("x⁻¹⁵"), M("1/x²")], answer: 0,
      why: ["Add the exponents: −3 + 5 = 2.", "This ignores the minus sign on −3.", "Multiplying powers with the same base means adding the exponents, not multiplying them.", "−3 + 5 is +2, not −2."] }
  ],
  drill: [
    { skill: "Distribute", lvl: "Easy", stem: `Which is equivalent to ${M("3(2x − 4) − (x − 5)")}?`, choices: [M("5x − 7"), M("5x − 17"), M("5x − 9"), M("7x − 7")], answer: 0, exp: "6x − 12 − x + 5 = 5x − 7. The minus in front of (x − 5) changes −5 to +5." },
    { skill: "Exponents", lvl: "Easy", stem: `Which is equivalent to ${M("x⁵ · x³")}?`, choices: [M("x⁸"), M("x¹⁵"), M("2x⁸"), M("x²")], answer: 0, exp: "Same base, multiply: add the exponents, 5 + 3 = 8." },
    { skill: "Expand", lvl: "Easy", stem: `If ${M("(x + 6)(x − 2) = x² + bx − 12")} for all ${M("x")}, what is the value of ${M("b")}?`, answer: 4, exp: "The x terms are −2x + 6x = 4x, so b = 4." },
    { skill: "Factor", lvl: "Medium", stem: `Which is a factored form of ${M("x² − 2x − 15")}?`, choices: [M("(x − 5)(x + 3)"), M("(x + 5)(x − 3)"), M("(x − 15)(x + 1)"), M("(x − 5)(x − 3)")], answer: 0, exp: "Need two numbers that multiply to −15 and add to −2: −5 and 3." },
    { skill: "Exponents", lvl: "Medium", stem: `Which is equivalent to ${M("(4x²y)(3xy³)")}?`, choices: [M("12x³y⁴"), M("7x³y⁴"), M("12x²y³"), M("12x³y³")], answer: 0, exp: "Multiply the numbers (12), then add exponents for each letter: x²·x = x³, y·y³ = y⁴." },
    { skill: "Match coefficients", lvl: "Medium", stem: `If ${M("(3x + k)² = 9x² + 24x + 16")} for all values of ${M("x")}, what is the value of ${M("k")}?`, answer: 4, exp: "(3x + k)² = 9x² + 6kx + k². So 6k = 24, which gives k = 4 (and k² = 16 checks)." },
    { skill: "Fraction exponents", lvl: "Medium", stem: `For ${M("x > 0")}, which is equivalent to ${M("x<sup>3/4</sup>")}?`, choices: [M("⁴√(x³)"), M("³√(x⁴)"), M("(3/4)x"), M("x³/4")], answer: 0, exp: "The bottom of the fraction is the root and the top is the power: the 4th root of x³." },
    { skill: "Rational", lvl: "Hard", stem: `Which is equivalent to ${M("(x² − 9)/(x² + 6x + 9)")}, for ${M("x ≠ −3")}?`, choices: [M("(x − 3)/(x + 3)"), M("(x + 3)/(x − 3)"), M("−9/(6x + 9)"), M("x − 3")], answer: 0, exp: "Factor: (x − 3)(x + 3) over (x + 3)(x + 3). Cancel one (x + 3) factor. (−9/(6x + 9) comes from crossing out the x² terms, but you can only cancel factors, never terms.)" },
    { skill: "Match coefficients", lvl: "Hard", stem: `If ${M("2x² + kx − 6 = (2x + 3)(x − 2)")} for all values of ${M("x")}, what is the value of ${M("k")}?`, answer: -1, exp: "(2x + 3)(x − 2) = 2x² − 4x + 3x − 6 = 2x² − x − 6, so k = −1." },
    { skill: "Fraction exponents", lvl: "Hard", stem: `For ${M("x > 0")}, which is equivalent to ${M("(8x⁶)<sup>2/3</sup>")}?`, choices: [M("4x⁴"), M("16x⁴"), M("4x⁹"), M("(16/3)x⁴")], answer: 0, exp: "8<sup>2/3</sup> = (cube root of 8)² = 2² = 4, and (x⁶)<sup>2/3</sup> = x⁴." }
  ],
  takeaway: "Equivalent means equal for every x. Expand with all four products, remember the 2ab middle term, factor by common factor then pattern, and match coefficients when they say \"for all x.\"",
  sheet: "<b>Equivalent expressions:</b> (a ± b)² = a² ± 2ab + b², a² − b² = (a + b)(a − b). Exponents: multiply → add, power of power → multiply, x<sup>m/n</sup> = n-th root of x<sup>m</sup>. \"For all x\" → match coefficients."
};
