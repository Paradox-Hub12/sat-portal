// Chapter: The quadratic formula and the discriminant (Math, Unit 2: Advanced Math, chapter 5). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "The quadratic formula and the discriminant",
  unit: "Math · Unit 2: Advanced Math · Chapter 5",
  minutes: 17,
  lesson: "nonlinear-equations-and-systems",
  next: ["exponential-models", "Exponential models"],
  intro: "When a quadratic won't factor neatly, the quadratic formula always works. Its middle part, the discriminant, tells you how many solutions there are without solving at all, and the SAT asks about that a lot. This chapter shows where the formula comes from, how to use it without sign slips, how to read the discriminant, and how to pick the fastest method for any quadratic.",
  inShort: [
    "For ax² + bx + c = 0, x = (−b ± √(b² − 4ac)) / (2a). Get the equation equal to 0 first.",
    "The discriminant b² − 4ac: positive means 2 real solutions, zero means 1, negative means none.",
    "The same test counts where a line meets a parabola.",
    "The solutions add to −b/a and multiply to c/a.",
    "Factor if it's quick, take square roots if there's no x-term, otherwise use the formula or Desmos."
  ],
  keys: [
    { big: "(−b ± √D) / 2a", t: "The formula", d: "Works on every quadratic, factorable or not." },
    { big: "D = b² − 4ac", t: "Discriminant", d: "+ : two, 0 : one, − : none." },
    { big: "−b/a · c/a", t: "Sum · product", d: "Of the two solutions, with no solving." }
  ],
  sections: [
    {
      id: "why", title: "Where the formula comes from",
      short: "It is completing the square, done once for every quadratic at the same time.",
      body: `<p>In the last chapter, completing the square turned ${M("x² − 6x + 5")} into ${M("(x − 3)² − 4")}. Setting that equal to 0 gives ${M("(x − 3)² = 4")}, so ${M("x − 3 = ±2")} and ${M("x = 1")} or ${M("x = 5")}.</p>
<p>Do the same steps with letters instead of numbers, starting from ${M("ax² + bx + c = 0")}, and you arrive at ${M("x = (−b ± √(b² − 4ac)) / (2a)")}. You don't need to repeat the derivation, but it explains two things. The ${M("±")} is there because a square has two square roots, which is why there are usually two solutions. And the two solutions are equally far on either side of ${M("−b/(2a)")}, the axis of symmetry from the last chapter.</p>
<p>The formula is printed nowhere on the SAT reference sheet, so it is worth knowing by heart.</p>`
    },
    {
      id: "formula", title: "Using the formula",
      short: "Write the equation as ax² + bx + c = 0, read off a, b and c (with their signs), and substitute.",
      body: `<p>Move everything to one side first. In ${M("2x² = 4x + 3")}, that gives ${M("2x² − 4x − 3 = 0")}, so a = 2, b = −4, c = −3. Each sign belongs to its number.</p>
<p>Then compute in this order to avoid mistakes: first the discriminant ${M("b² − 4ac")}, then its square root, then the whole fraction. Note that ${M("−b")} means \"the opposite of b\", so when b is negative, ${M("−b")} is positive.</p>
<p>Simplify the square root by pulling out perfect squares, then divide <b>every</b> term on top by the bottom.</p>`,
      lab: { type: "steps", title: "Formula and discriminant",
        intro: "Step through each one.",
        sets: [
          { name: "Formula", steps: [
            ["2x² − 4x − 3 = 0", "a = 2, b = −4, c = −3."],
            ["x = (4 ± √(16 + 24)) / 4", "−b = 4. b² − 4ac = 16 − 4(2)(−3) = 16 + 24."],
            ["x = (4 ± √40) / 4 = (4 ± 2√10) / 4", "√40 = √4 · √10 = 2√10."],
            ["x = (2 ± √10) / 2", "Divide every term by 2."]] },
          { name: "Count", steps: [
            ["3x² + 5x + 4 = 0", "How many real solutions? Check the discriminant."],
            ["25 − 4(3)(4) = 25 − 48", "b² − 4ac."],
            ["−23 < 0", "Negative: no real solutions. The parabola never touches the x-axis."]] },
          { name: "Line meets curve", steps: [
            ["y = x² + 1 and y = 2x + k", "For which k do they touch at exactly one point?"],
            ["x² − 2x + 1 − k = 0", "Set them equal and move everything to one side."],
            ["4 − 4(1 − k) = 4k", "The discriminant."],
            ["4k = 0, so k = 0", "One solution means the discriminant is 0. The line y = 2x touches the parabola at (1, 2)."]] }
        ] },
      trap: { title: "Trap: dividing only part of the top", html: `<p>${M("(6 ± √8) / 2")} is ${M("3 ± √2")}, because ${M("√8 / 2 = 2√2 / 2 = √2")}. <span class="ch-no">Wrong:</span> ${M("3 ± √8")}.</p>` }
    },
    {
      id: "discriminant", title: "The discriminant",
      short: "b² − 4ac is under the square root. Its sign decides how many real solutions there are.",
      body: `<p>The discriminant is the part under the square root. You can't take the square root of a negative number (in real numbers), and the square root of 0 is just 0, so the ${M("±")} makes no difference. That gives three cases:</p>
<ul><li><b>Positive:</b> two real solutions. The parabola crosses the x-axis twice.</li>
<li><b>Zero:</b> one real solution (a repeated root). The vertex sits on the x-axis.</li>
<li><b>Negative:</b> no real solutions. The parabola is entirely above or below the x-axis.</li></ul>
<p>If the discriminant is a perfect square (like 49 or 100), the solutions are rational, which also means the quadratic factors nicely (when a, b and c are integers).</p>
<p>The same test counts where a line meets a parabola: set them equal, move everything to one side, and check the discriminant.</p>`
    },
    {
      id: "sum", title: "Sum and product of the solutions",
      short: "For ax² + bx + c = 0, the solutions add to −b/a and multiply to c/a.",
      body: `<p>Add the two solutions from the formula and the square roots cancel, leaving ${M("−2b/(2a) = −b/a")}. Multiply them and you get ${M("c/a")}. For ${M("3x² − 12x + 7 = 0")}, the two solutions add to ${M("12/3 = 4")} and multiply to ${M("7/3")}, even though they are messy numbers. This is a quick path when a question asks only for a sum or product.</p>
<p>It also finds a missing solution. If one solution of ${M("x² − 9x + 14 = 0")} is 2, the other must be ${M("9 − 2 = 7")}, since they add to 9.</p>`,
      worked: { title: "Worked example: a parameter",
        stem: `For what values of c does ${M("x² + 6x + c = 0")} have two real solutions?`,
        steps: [
          ["Two real solutions means a positive discriminant.", `${M("36 − 4c > 0")}.`],
          ["Solve the inequality.", `${M("36 > 4c")}, so ${M("c < 9")}.`],
          ["Check the boundary.", "At c = 9, x² + 6x + 9 = (x + 3)², a single solution. So c must be less than 9."]] }
    },
    {
      id: "method", title: "Choosing a method",
      short: "Square roots, factoring, the formula or Desmos. Pick by the look of the equation.",
      body: `<ul><li><b>No x-term</b>, like ${M("3x² − 75 = 0")}: isolate ${M("x²")} and take square roots. ${M("x² = 25")}, so ${M("x = ±5")}. Don't forget the negative.</li>
<li><b>Already a square</b>, like ${M("(x + 2)² = 7")}: take square roots of both sides, ${M("x = −2 ± √7")}.</li>
<li><b>Small, friendly numbers</b>: try factoring for 20 seconds.</li>
<li><b>Anything else</b>: the formula, or graph it in Desmos and read the x-intercepts.</li></ul>
<p>If the choices contain square roots, the formula (or completing the square) is the expected route. If the choices are decimals, Desmos is often fastest.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Unknown constants, systems in disguise, and answers left in radical form.",
      body: `<ul><li><b>Constants in the equation.</b> \"For what value of k does … have exactly one solution?\" Set the discriminant to 0 and solve for k.</li>
<li><b>Systems.</b> \"The line and the parabola intersect at exactly one point.\" Substitute to get one quadratic, then use the discriminant.</li>
<li><b>Radical answers.</b> Simplify ${M("√(b² − 4ac)")} and reduce the fraction fully; the choices are usually in simplest form.</li>
<li><b>Equations not set to 0.</b> ${M("x² = 3x + 10")} has ${M("b = −3")} and ${M("c = −10")}, not 3 and 10.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Discriminant questions take 30 seconds. Full formula questions take about a minute; Desmos can be faster.",
      body: `<p>Counting solutions needs only ${M("b² − 4ac")}, so those are quick points. A full formula calculation takes longer and has more room for sign slips, so write a, b and c down first.</p>
<p>In Desmos, graph ${M("y = 2x² − 4x − 3")} and click the x-intercepts to see the solutions as decimals (about −0.58 and 2.58). To match radical choices, type each choice into Desmos and compare the decimals.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `How many real solutions does ${M("x² + 14x + 49 = 0")} have?`, choices: ["Exactly one", "Zero", "Exactly two", "Infinitely many"], answer: 0,
      why: ["b² − 4ac = 196 − 196 = 0. It is (x + 7)² = 0.", "Zero would need a negative discriminant.", "Two would need a positive discriminant.", "A quadratic has at most two solutions."] },
    { lvl: "Easy", stem: `What is the value of the discriminant of ${M("3x² − 5x − 2 = 0")}?`, num: 49,
      exp: "b² − 4ac = 25 − 4(3)(−2) = 25 + 24 = 49. A positive perfect square: two rational solutions." },
    { lvl: "Medium", stem: `What are the solutions to ${M("x² − 6x + 4 = 0")}?`, choices: [`${M("3 ± √5")}`, `${M("−3 ± √5")}`, `${M("3 ± 2√5")}`, `${M("3 ± √13")}`], answer: 0,
      why: ["x = (6 ± √(36 − 16))/2 = (6 ± 2√5)/2 = 3 ± √5.", "−b is +6, so the center is +3.", "This doesn't divide the root by 2.", "This uses 36 + 16 instead of 36 − 16."] },
    { lvl: "Medium", stem: `What is the sum of the solutions to ${M("2x² − 10x + 3 = 0")}?`, num: 5,
      exp: "The sum is −b/a = −(−10)/2 = 10/2 = 5. The discriminant, 100 − 24 = 76, is positive, so there are two real solutions to add." },
    { lvl: "Hard", stem: `For which values of ${M("c")} does ${M("x² + 8x + c = 0")} have no real solutions?`, choices: [`${M("c > 16")}`, `${M("c < 16")}`, `${M("c = 16")}`, `${M("c > 64")}`], answer: 0,
      why: ["No real solutions needs 64 − 4c < 0, so c > 16.", "c < 16 gives two real solutions.", "c = 16 gives exactly one.", "This forgets the 4 in 4ac."] },
    { lvl: "Hard", stem: `The system ${M("y = x² − 4x + 7")} and ${M("y = 2x + k")} has exactly one solution. What is the value of ${M("k")}?`, num: -2,
      exp: "Set equal: x² − 6x + 7 − k = 0. One solution needs 36 − 4(7 − k) = 0, so 8 + 4k = 0 and k = −2." },
    { lvl: "Medium", stem: `The equation ${M("x² + kx + 25 = 0")}, where ${M("k")} is a positive constant, has exactly one real solution. What is the value of ${M("k")}?`, num: 10,
      exp: "One solution means the discriminant is 0: k² − 4(1)(25) = 0, so k² = 100 and k = 10 (k is positive). The equation is (x + 5)² = 0." },
    { lvl: "Hard", stem: `One solution of ${M("2x² + bx − 6 = 0")}, where ${M("b")} is a constant, is ${M("x = 3")}. What is the other solution?`, num: -1,
      exp: "The solutions multiply to c/a = −6/2 = −3. Since one is 3, the other is −3 ÷ 3 = −1. (Check: b = −4, and 2x² − 4x − 6 = 2(x − 3)(x + 1).)" }
  ],
  takeaway: "Get the equation equal to 0, read a, b and c with their signs, and use the formula, which is completing the square done once for all quadratics. Use the discriminant to count solutions, including where a line meets a parabola, and −b/a and c/a for the sum and product."
};
