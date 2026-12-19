// Chapter: Like terms and distributing (Math basics). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Like terms and distributing",
  unit: "Math · Basics · Chapter 4",
  minutes: 16,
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
<p><b>Like terms</b> have exactly the same letters raised to the same powers. ${M("7x²")} and ${M("2x²")} are like terms, so they combine to ${M("9x²")}. ${M("−3x")} has no partner: ${M("x²")} means ${M("x · x")}, a different unit from ${M("x")}. So the expression simplifies to ${M("9x² − 3x + 5")}. The order of letters doesn't matter, since multiplication can be done in any order: ${M("2mn")} and ${M("−5nm")} combine to ${M("−3mn")}. Answer choices usually list the highest power first and the constant last, so write yours that way too.</p>
<p><b>Parts you can't see.</b> A plain ${M("x")} has coefficient 1 and exponent 1, and ${M("−x")} has coefficient −1. Each sign travels with the term to its right: in ${M("8 − 2p + p³")}, the terms are 8, −2p and +p³.</p>
<p><b>Names by size.</b> An expression with one term is a <b>monomial</b> (${M("6k")}), with two terms a <b>binomial</b> (${M("x + 9")}), and with three a <b>trinomial</b> (${M("x² − 3x + 2")}).</p>`,
      labs: [ { type: "sort", title: "Like-terms sorter",
        intro: "Simplify 6m − 2m³ + 9 + 4m³ − m − 5pq + 3qp − 1. Put each term in its family.", bins: ["m", "m³", "pq", "Constant"],
        items: [
          ["6m", 0, "Letter m, power 1."],
          ["−2m³", 1, "m cubed is its own family: it can't join 6m. The minus sign comes with it."],
          ["9", 3, "No letter: a constant."],
          ["4m³", 1, "Same family as −2m³."],
          ["−m", 0, "Invisible coefficient: −1m."],
          ["−5pq", 2, "Letters p and q, each to the first power."],
          ["3qp", 2, "qp is the same as pq, so it joins −5pq."],
          ["−1", 3, "Constants combine only with constants."]
        ], end: "2m³ + 5m − 2pq + 8. (m³ terms: −2 + 4; m terms: 6 − 1; pq terms: −5 + 3; constants: 9 − 1.)" } ]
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
      body: `<p>${M("3(2x − 4) = 6x − 12")}. The 3 multiplies both the 2x and the −4. With a negative outside, every sign inside flips: ${M("−2(x − 5) = −2x + 10")}. The sign in front of the parentheses belongs to the multiplier: in ${M("x − 2(x + 3)")}, the multiplier is −2, so you get ${M("x − 2x − 6 = −x − 6")}.</p>
<p><b>Squaring a group.</b> ${M("(x + 3)²")} means ${M("(x + 3)(x + 3) = x² + 3x + 3x + 9 = x² + 6x + 9")}. It is not ${M("x² + 9")}: squaring each term separately loses the middle term. The patterns are ${M("(a + b)² = a² + 2ab + b²")} and ${M("(a − b)² = a² − 2ab + b²")}.</p>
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
      trap: { title: "Trap: subtracting a whole group", html: `<p>${M("(5x + 2) − (3x − 4)")} means subtract <b>both</b> terms of the second group.</p><p><span class="ch-no">Wrong:</span> ${M("5x + 2 − 3x − 4 = 2x − 2")}.<br><span class="ch-yes">Right:</span> ${M("5x + 2 − 3x + 4 = 2x + 6")}.</p>` },
      labs: [ { type: "explore", title: "Sign tracker",
        intro: "Pick an expression. Each step shows what the outside number does to every term inside, sign included.",
        presets: [ ["−(4a + 7b − 2)", { e: 0 }], ["−5(2 − 3x) + 4x", { e: 1 }], ["x − 2(x + 3)", { e: 2 }], ["(x + 9)²", { e: 3 }] ], init: { e: 0 },
        calc: "const S=[[['−(4a + 7b − 2)','Start. A lone minus sign in front means multiply by −1.'],['(−1)(4a) + (−1)(7b) + (−1)(−2)','All three terms get the −1.'],['−4a − 7b + 2','The positive terms turn negative; the negative one turns positive.']],[['−5(2 − 3x) + 4x','Start. The multiplier is −5, sign included.'],['−10 + 15x + 4x','−5 times −3x is +15x.'],['19x − 10','Combine the x-terms: 15 + 4 = 19.']],[['x − 2(x + 3)','Start. The −2 belongs to the group: do not work out x − 2 first.'],['x − 2x − 6','−2 times +3 is −6.'],['−x − 6','Combine the x-terms: 1 − 2 = −1.']],[['(x + 9)²','Start. Squaring means the group times itself.'],['(x + 9)(x + 9)','Write it as two groups.'],['x² + 9x + 9x + 81','Each term times each term: four products.'],['x² + 18x + 81','Combine the middle terms: the pattern is a² + 2ab + b².']]][e]; const W=['−4a + 7b − 2 (only the first sign flipped)','−11x − 10 (wrote −5 times −3x as −15x)','−x + 6 (wrote −2 times +3 as +6)','x² + 81 (squared each term and lost the middle 18x)'][e]; return {S,W,ans:S[S.length-1][0]};",
        read: [ ["k1", "= ${ans}"] ],
        note: "${S.map((s,i)=>(i?'→ ':'')+'<b>'+s[0]+'</b> <i>'+s[1]+'</i>').join('<br>')}<br>Trap choice: ${W}." } ]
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
<li><b>Fractions with a sum on top.</b> ${M("(6x + 9)/3 = 2x + 3")}. Divide every term on top, not just the first.</li></ul>
<p><b>Treat a repeated chunk as one thing.</b> In ${M("(y + 6)/4 = (y + 6)/2 − 3")}, the chunk ${M("y + 6")} appears twice. Call it U: ${M("U/4 = U/2 − 3")}, so ${M("U/4 = 3")} and ${M("U = 12")}. If the question asks for ${M("y + 6")}, the answer is 12, and solving all the way to ${M("y = 6")} gives a trap choice.</p>
<p><b>Plug in a smart value.</b> If ${M("(x + 5)(x − 1) + 2 = ax² + bx + c")} for all x, then ${M("x = 0")} wipes out the a and b terms: ${M("c = (5)(−1) + 2 = −3")}. In the same way, ${M("x = 1")} turns the right side into ${M("a + b + c")}.</p>
<p><b>Geometry with terms.</b> A triangle has sides ${M("2x + 1")}, ${M("3x − 4")} and ${M("x + 6")}. Its perimeter is the sum of all three: ${M("6x + 3")}. Trap choices add only two of the sides or turn the −4 into +4.</p>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Test a value like x = 2 in the original and your answer. Equivalent expressions always match.",
      body: `<p>To check an \"equivalent expression\" answer, plug in a simple value like ${M("x = 2")} into both the original and your choice. If they give different numbers, they aren't equivalent. Avoid 0 and 1, which make many expressions look alike, and if your two results match, try a second value: one match can be luck.</p>
<p>In Desmos, graph the original and a choice; if they're equivalent, the two graphs lie exactly on top of each other.</p>
<p>Desmos has limits, though. It won't simplify an expression for you, and an expression with an unknown constant like ${M("k")} only graphs if you add a slider for it. When the question asks for a constant or the choices use letters other than x, doing the algebra is usually faster.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("5x + 3y − 2x + y")}?`, choices: [`${M("3x + 4y")}`, `${M("3x + 3y")}`, `${M("7x + 4y")}`, `${M("7xy")}`], answer: 0,
      why: ["5x − 2x = 3x and 3y + y = 4y.", "y on its own has a coefficient of 1, so 3y + y = 4y.", "The −2x is subtracted, not added.", "x-terms and y-terms are not like terms, so they can't combine."] },
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("−4(3 − 2x)")}?`, choices: [`${M("8x − 12")}`, `${M("−12 − 8x")}`, `${M("8x + 12")}`, `${M("−12 − 2x")}`], answer: 0,
      why: ["−4 · 3 = −12 and −4 · (−2x) = +8x.", "This misses that negative times negative is positive.", "This flips the sign of the 12 too.", "This only multiplies the first term."] },
    { lvl: "Easy", stem: `Which expression is equivalent to ${M("4(x + 2) + 3(x − 1)")}?`, choices: [`${M("7x + 5")}`, `${M("7x + 11")}`, `${M("7x − 1")}`, `${M("7x + 1")}`], answer: 0,
      why: ["4x + 8 + 3x − 3 = 7x + 5.", "This makes 3 · (−1) positive.", "This doesn't multiply the 2 by 4.", "This multiplies only the x-terms, leaving + 2 and − 1."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("2(x² − 3x) − (x² − 6x + 1)")}?`, choices: [`${M("x² − 1")}`, `${M("x² − 12x − 1")}`, `${M("x² − 12x + 1")}`, `${M("3x² − 12x + 1")}`], answer: 0,
      why: ["2x² − 6x − x² + 6x − 1 = x² − 1. The x-terms cancel.", "This doesn't flip the sign of −6x when subtracting the group.", "This flips none of the signs in the second group.", "This adds the second group instead of subtracting it."] },
    { lvl: "Medium", stem: `When ${M("(2x + 3)(x − 4)")} is written as ${M("ax² + bx + c")}, what is the value of ${M("b")}?`, num: -5,
      exp: "2x · x = 2x², 2x · (−4) = −8x, 3 · x = 3x, 3 · (−4) = −12. The x-terms give −8x + 3x = −5x, so b = −5." },
    { lvl: "Medium", stem: `A rectangle has a length of ${M("4x − 3")} and a width of ${M("2x + 1")}. Which expression gives its perimeter?`, choices: [`${M("12x − 4")}`, `${M("6x − 2")}`, `${M("12x + 8")}`, `${M("8x² − 2x − 3")}`], answer: 0,
      why: ["2(4x − 3) + 2(2x + 1) = 8x − 6 + 4x + 2 = 12x − 4.", "This adds the length and width once; a perimeter goes around both pairs of sides.", "This treats −3 as +3: 2(6x + 4).", "That's the area, length times width."] },
    { lvl: "Medium", stem: `If ${M("6(x + 2) − 5 = 2(x + 2) + 11")}, what is the value of ${M("x + 2")}?`, choices: ["2", "4", "16", "1.5"], answer: 1,
      why: ["That is x. The question asks for x + 2.", "Treat x + 2 as one unknown U: 6U − 5 = 2U + 11, so 4U = 16 and U = 4.", "16 is 4U, before dividing by 4.", "This moves the −5 across without changing its sign: 4U = 11 − 5 = 6, so U = 1.5."] },
    { lvl: "Medium", stem: `Which expression is equivalent to ${M("(x − 6)²")}?`, choices: [`${M("x² − 12x + 36")}`, `${M("x² + 36")}`, `${M("x² − 36")}`, `${M("x² − 6x + 36")}`], answer: 0,
      why: ["(x − 6)(x − 6) = x² − 6x − 6x + 36 = x² − 12x + 36.", "This squares each term separately and drops the middle term, −12x.", "This squares each term, loses the middle term and gives 36 a minus sign.", "This writes only one of the two −6x middle products."] },
    { lvl: "Hard", stem: `The expression ${M("k(4x − 6) + 2x")} is equivalent to ${M("14x − 18")}, where ${M("k")} is a constant. What is the value of ${M("k")}?`, num: 3,
      exp: "k(4x − 6) + 2x = (4k + 2)x − 6k. Matching: 4k + 2 = 14 gives k = 3, and −6k = −18 also gives k = 3 ✓" },
    { lvl: "Hard", stem: `If ${M("(ax + 3)(x − 2) − ax² = 5x − 6")} for all values of ${M("x")}, where ${M("a")} is a constant, what is the value of ${M("a")}?`, num: -1,
      exp: "Expand: ax² − 2ax + 3x − 6 − ax² = (3 − 2a)x − 6. Matching with 5x − 6: 3 − 2a = 5, so a = −1." },
    { lvl: "Hard", stem: `If ${M("(3x + 1)² − 2x = ax² + bx + c")} for all values of ${M("x")}, where ${M("a")}, ${M("b")} and ${M("c")} are constants, what is the value of ${M("a − b + c")}?`, num: 6, exp: "Put x = −1 into both sides. The right side becomes a − b + c. The left side is (−3 + 1)² − 2(−1) = 4 + 2 = 6. (Expanding gives 9x² + 4x + 1, and 9 − 4 + 1 = 6.)" }
  ],
  takeaway: "Distribute to every term (signs included), then combine only terms with matching letter parts. If two expressions are equal for all x, match their coefficients."
};
