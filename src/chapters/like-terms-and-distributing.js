// Chapter: Like terms and distributing (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Like terms and distributing",
  unit: "Math · Basics · Chapter 4",
  minutes: 13,
  next: ["fractions-decimals-and-percents", "Fractions, decimals and percents"],
  intro: "Simplifying an expression comes down to two moves: multiply out the parentheses, then combine what matches. Almost every algebra question on the SAT starts with them. This chapter explains why those moves work, walks through the sign slips that cause most errors, and shows how the SAT uses them in \"equivalent expression\" questions.",
  inShort: [
    "Like terms have the same letters with the same exponents: 3x² and −5x² match, 3x² and 3x don't.",
    "To combine like terms, add the numbers in front (the coefficients) and keep the letter part.",
    "Distribute to every term inside the parentheses, signs included."
  ],
  keys: [
    { big: "4x + 2x = 6x", t: "Combine", d: "Add the coefficients; the x stays x." },
    { big: "a(b + c) = ab + ac", t: "Distribute", d: "The outside number reaches every term inside." },
    { big: "−(x − 4) = −x + 4", t: "Minus outside", d: "A minus in front flips every sign inside." }
  ],
  sections: [
    {
      id: "terms", title: "Terms and like terms",
      short: "A term is a number, letters, or both multiplied together. Like terms have matching letter parts.",
      body: `<p>Think of a letter as a label for an unknown amount. ${M("3x")} means three of the same unknown thing, just as "3 boxes" means three boxes of the same size. ${M("3x + 4x")} is 7 of those things, but ${M("3x + 4y")} is three of one thing and four of another; they can't merge into one term. That is the whole idea behind like terms.</p>
<p>In ${M("7x² − 3x + 2x² + 5")} there are four terms. The <b>coefficient</b> is the number in front: 7, −3, 2. A term with no letter, like 5, is a <b>constant</b>.</p>
<p><b>Like terms</b> have exactly the same letters raised to the same powers. ${M("7x²")} and ${M("2x²")} are like terms, so they combine to ${M("9x²")}. ${M("−3x")} has no partner, so the expression simplifies to ${M("9x² − 3x + 5")}.</p>
<p>${M("xy")} and ${M("yx")} are like terms (order doesn't matter in multiplication). ${M("x²")} and ${M("x")} are not.</p>`
    },
    {
      id: "why", title: "Why distributing works",
      short: "Multiplying a sum means multiplying each part. A rectangle split in two shows it.",
      body: `<p>Picture a rectangle 3 units tall and ${M("(x + 4)")} units wide. Its area is ${M("3(x + 4)")}. Split it into two smaller rectangles, one ${M("3 × x")} and one ${M("3 × 4")}. The total area hasn't changed, so ${M("3(x + 4) = 3x + 12")}.</p>
<p>That's the <b>distributive property</b>: the outside factor has to reach every part inside. It works in reverse too. Seeing ${M("6x + 15")} as ${M("3(2x + 5)")} is called <b>factoring</b>, and it's the first step for many harder questions.</p>`
    },
    {
      id: "distribute", title: "Distributing",
      short: "Multiply the outside term by each term inside. Watch the signs.",
      body: `<p>${M("3(2x − 4) = 6x − 12")}. The 3 multiplies both the 2x and the −4. With a negative outside, every sign inside flips: ${M("−2(x − 5) = −2x + 10")}.</p>
<p>Two sets of parentheses work the same way, just with more pieces: multiply each term in the first by each term in the second, then combine like terms.</p>`,
      lab: { type: "steps", title: "Expand and simplify",
        intro: "Step through each expression.",
        sets: [
          { name: "Two parts", steps: [
            ["3(2x − 4) − 2(x − 5)", "Start. Distribute 3 to the first group and −2 to the second."],
            ["6x − 12 − 2x + 10", "−2 times −5 is +10. This is where most sign slips happen."],
            ["(6x − 2x) + (−12 + 10)", "Group the like terms."],
            ["4x − 2", "Combine."]] },
          { name: "Two brackets", steps: [
            ["(x + 3)(x − 5)", "Each term in the first multiplies each term in the second: four products."],
            ["x² − 5x + 3x − 15", "x · x, x · (−5), 3 · x, 3 · (−5)."],
            ["x² − 2x − 15", "Combine the two x-terms: −5x + 3x = −2x."]] },
          { name: "Factor it back", steps: [
            ["12x² − 8x", "Factoring is distributing in reverse. Find what both terms share."],
            ["4x · 3x − 4x · 2", "Both share a 4 and an x."],
            ["4x(3x − 2)", "Pull out 4x. Check by distributing: 12x² − 8x ✓"]] }
        ] },
      trap: { title: "Trap: subtracting a whole group", html: `<p>${M("(5x + 2) − (3x − 4)")} means subtract <b>both</b> terms of the second group.</p><p><span class="ch-no">Wrong:</span> ${M("5x + 2 − 3x − 4 = 2x − 2")}.<br><span class="ch-yes">Right:</span> ${M("5x + 2 − 3x + 4 = 2x + 6")}.</p>` }
    },
    {
      id: "match", title: "Matching coefficients",
      short: "If two expressions are equal for every x, their matching terms are equal.",
      body: `<p>A common SAT question says an expression with an unknown constant equals another expression \"for all values of x\". Simplify both sides, then set the x-coefficients equal and the constants equal.</p>`,
      worked: { title: "Worked example: find the constant",
        stem: `The expression ${M("3(ax − 2) + 4x")} is equivalent to ${M("19x − 6")}, where ${M("a")} is a constant. What is the value of ${M("a")}?`,
        steps: [
          ["Distribute.", `${M("3ax − 6 + 4x")}.`],
          ["Combine the x-terms.", `${M("(3a + 4)x − 6")}.`],
          ["Match with 19x − 6.", `${M("3a + 4 = 19")}, and −6 matches −6 ✓.`],
          ["Solve.", `${M("3a = 15")}, so a = 5.`]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Answer choices built from sign slips, unknown constants, and expressions in context.",
      body: `<ul><li><b>Sign slips in the choices.</b> Expect a choice for each common mistake: forgetting to distribute to the second term, not flipping signs after a minus, adding unlike terms.</li>
<li><b>\"For all values of x\".</b> This phrase means the two sides are the same expression, so you can match coefficients.</li>
<li><b>Expressions in context.</b> A rectangle's perimeter ${M("2(l + w)")} with ${M("l = 3x − 2")} and ${M("w = x + 5")} is ${M("2(4x + 3) = 8x + 6")}. The area would be a product instead: ${M("(3x − 2)(x + 5)")}.</li>
<li><b>Fractions with a sum on top.</b> ${M("(6x + 9)/3 = 2x + 3")}. Divide every term on top, not just the first.</li></ul>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Test a value like x = 2 in the original and your answer. Equivalent expressions always match.",
      body: `<p>To check an \"equivalent expression\" answer, plug in a simple value like ${M("x = 2")} into both the original and your choice. If they give different numbers, they aren't equivalent. Avoid 0 and 1, which make many expressions look alike, and if your two results match, try a second value: one match can be luck.</p>
<p>In Desmos, graph the original and a choice; if they're equivalent, the two graphs lie exactly on top of each other.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("5x + 3y − 2x + y")}?`, choices: [`${M("3x + 4y")}`, `${M("3x + 3y")}`, `${M("7x + 4y")}`, `${M("7xy")}`], answer: 0,
      why: ["5x − 2x = 3x and 3y + y = 4y.", "y on its own has a coefficient of 1, so 3y + y = 4y.", "The −2x is subtracted, not added.", "x-terms and y-terms are not like terms, so they can't combine."] },
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("−4(3 − 2x)")}?`, choices: [`${M("8x − 12")}`, `${M("−12 − 8x")}`, `${M("8x + 12")}`, `${M("−12 − 2x")}`], answer: 0,
      why: ["−4 · 3 = −12 and −4 · (−2x) = +8x.", "This misses that negative times negative is positive.", "This flips the sign of the 12 too.", "This only multiplies the first term."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("2(x² − 3x) − (x² − 6x + 1)")}?`, choices: [`${M("x² − 1")}`, `${M("x² − 12x − 1")}`, `${M("x² − 12x + 1")}`, `${M("3x² − 12x + 1")}`], answer: 0,
      why: ["2x² − 6x − x² + 6x − 1 = x² − 1. The x-terms cancel.", "This doesn't flip the sign of −6x when subtracting the group.", "This flips none of the signs in the second group.", "This adds the second group instead of subtracting it."] },
    { lvl: "Medium", stem: `When ${M("(2x + 3)(x − 4)")} is written as ${M("ax² + bx + c")}, what is the value of ${M("b")}?`, num: -5,
      exp: "2x · x = 2x², 2x · (−4) = −8x, 3 · x = 3x, 3 · (−4) = −12. The x-terms give −8x + 3x = −5x, so b = −5." },
    { lvl: "Hard", stem: `The expression ${M("k(4x − 6) + 2x")} is equivalent to ${M("14x − 18")}, where ${M("k")} is a constant. What is the value of ${M("k")}?`, num: 3,
      exp: "k(4x − 6) + 2x = (4k + 2)x − 6k. Matching: 4k + 2 = 14 gives k = 3, and −6k = −18 also gives k = 3 ✓" },
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("4(x + 2) + 3(x − 1)")}?`, choices: [`${M("7x + 5")}`, `${M("7x + 11")}`, `${M("7x − 1")}`, `${M("7x + 1")}`], answer: 0,
      why: ["4x + 8 + 3x − 3 = 7x + 5.", "This makes 3 · (−1) positive.", "This doesn't multiply the 2 by 4.", "This multiplies only the x-terms, leaving + 2 and − 1."] },
    { lvl: "Medium", stem: `A rectangle has a length of ${M("3x − 2")} and a width of ${M("x + 5")}. Which expression gives its perimeter?`, choices: [`${M("8x + 6")}`, `${M("4x + 3")}`, `${M("8x + 14")}`, `${M("3x² + 13x − 10")}`], answer: 0,
      why: ["2(3x − 2) + 2(x + 5) = 6x − 4 + 2x + 10 = 8x + 6.", "This adds the length and width once; a perimeter goes around both pairs of sides.", "This treats −2 as +2.", "That's the area, length times width."] },
    { lvl: "Hard", stem: `If ${M("(ax + 3)(x − 2) − ax² = 5x − 6")} for all values of ${M("x")}, where ${M("a")} is a constant, what is the value of ${M("a")}?`, num: -1,
      exp: "Expand: ax² − 2ax + 3x − 6 − ax² = (3 − 2a)x − 6. Matching with 5x − 6: 3 − 2a = 5, so a = −1." }
  ],
  takeaway: "Distribute to every term (signs included), then combine only terms with matching letter parts. If two expressions are equal for all x, match their coefficients."
};
