// Chapter: Linear inequalities (Math, Unit 1: Algebra, chapter 2). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Linear inequalities",
  unit: "Math · Unit 1: Algebra · Chapter 2",
  minutes: 17,
  lesson: "linear-inequalities",
  next: ["slope-and-linear-equations", "Slope and linear equations"],
  intro: "Inequalities work almost exactly like equations, with one extra rule and a different kind of answer: a whole range of values instead of one. This chapter starts with what that range looks like, then covers solving, writing inequalities from words, graphing them in two variables, and the systems of inequalities that the SAT builds word problems on.",
  inShort: [
    "Solve like an equation, but flip the sign when you multiply or divide both sides by a negative.",
    "\"At least\" means ≥ and \"at most\" means ≤. Round to whole numbers in the direction the situation allows.",
    "For a two-variable inequality, the line is dashed for < or > and solid for ≤ or ≥. Test a point to see which side to shade.",
    "A system of inequalities is solved by the overlap of the shaded regions; a point must make every inequality true."
  ],
  keys: [
    { big: "÷ (−) flips", t: "The one new rule", d: "Multiplying or dividing by a negative reverses the sign." },
    { big: "≥ · ≤", t: "At least · at most", d: "The most common translations in word problems." },
    { big: "Test (0, 0)", t: "Which side?", d: "Plug in a point to decide where to shade." }
  ],
  sections: [
    {
      id: "why", title: "What an inequality says",
      short: "An inequality describes a whole range of values. On a number line, it's a ray or a segment.",
      body: `<p>An equation like ${M("x = 4")} has one answer. An inequality like ${M("x > 4")} has infinitely many: 4.1, 5, 100, and every other number bigger than 4. The set of all the numbers that work is the <b>solution set</b>.</p>
<p>On a number line, the solution set of ${M("x > 4")} is an <b>open circle</b> at 4 (4 itself doesn't count) with an arrow pointing right. For ${M("x ≥ 4")}, the circle is <b>filled in</b>, because 4 does count. A compound inequality like ${M("−1 < x ≤ 3")} is a segment between the two values, open at −1 and closed at 3.</p>
<p>Read the symbol from the variable's point of view: ${M("x < 7")} says "x is less than 7". If the variable is on the right, as in ${M("7 > x")}, it means the same thing; rewrite it with x first to avoid confusion.</p>`
    },
    {
      id: "solve", title: "Solving an inequality",
      short: "Use the same moves as an equation. Flip the sign only when you multiply or divide by a negative number.",
      body: `<p>${M("2x + 5 < 17")} solves just like an equation: ${M("2x < 12")}, so ${M("x < 6")}. The answer is every number less than 6.</p>
<p>The new rule: multiplying or dividing both sides by a negative <b>reverses</b> the inequality. Why? ${M("2 < 5")} is true, but ${M("−2 < −5")} is false; negatives swap the order, so the sign must swap too.</p>
<p>A <b>compound inequality</b> like ${M("−1 ≤ 2x − 5 < 7")} has three parts. Do every move to all three parts at once.</p>`,
      lab: { type: "steps", title: "Inequality walkthrough",
        intro: "Step through each one and watch for the flip.",
        sets: [
          { name: "Flip", steps: [
            ["−4x + 3 > 19", "Start. Subtract 3 from both sides."],
            ["−4x > 16", "Now divide by −4. Dividing by a negative flips the sign."],
            ["x < −4", "> became <. Check with x = −5: 20 + 3 = 23 > 19 ✓"]] },
          { name: "Three parts", steps: [
            ["−1 ≤ 2x − 5 < 7", "Start. Add 5 to all three parts."],
            ["4 ≤ 2x < 12", "Divide all three parts by 2 (positive, so no flip)."],
            ["2 ≤ x < 6", "x can be 2, or anything up to but not including 6."]] },
          { name: "From words", steps: [
            ["A student has 96 points and needs at least 150. Each quiz is worth 9 points.", "Let q be the number of quizzes, assuming full marks on each."],
            ["96 + 9q ≥ 150", "\"At least 150\" means ≥ 150."],
            ["9q ≥ 54", "Subtract 96."],
            ["q ≥ 6", "The student needs at least 6 more quizzes."]] }
        ] },
      trap: { title: "Trap: forgetting to flip", html: `<p>${M("−3x ≤ 12")}.</p><p><span class="ch-no">Wrong:</span> ${M("x ≤ −4")}.<br><span class="ch-yes">Right:</span> ${M("x ≥ −4")}. Quick check: x = 0 works in the original (0 ≤ 12), and 0 ≥ −4 ✓.</p>` }
    },
    {
      id: "words", title: "Writing inequalities from words",
      short: "Translate the limit, solve, then round the way the situation allows.",
      body: `<div class="ch-table" role="table" aria-label="Words to inequality signs">
<div role="row" class="ch-th"><span role="columnheader">Words</span><span role="columnheader">Sign</span></div>
<div role="row"><span role="cell">at least, no less than, minimum</span><span role="cell">≥</span></div>
<div role="row"><span role="cell">at most, no more than, maximum, up to</span><span role="cell">≤</span></div>
<div role="row"><span role="cell">more than, exceeds</span><span role="cell">&gt;</span></div>
<div role="row"><span role="cell">fewer than, less than</span><span role="cell">&lt;</span></div></div>
<p>Counts of people or objects must be whole numbers. If ${M("b ≤ 7.6")} boxes fit, the answer is 7, not 8: rounding up would break the limit. If you need ${M("n ≥ 4.2")} more sales to reach a goal, round up to 5: 4 sales would fall short.</p>`,
      worked: { title: "Worked example: a budget",
        stem: "A gardener has $60. Bags of soil cost $7 each, and a trowel costs $11. If the gardener buys one trowel, what is the greatest number of bags of soil the gardener can buy?",
        steps: [
          ["Write the inequality.", `Cost must be at most 60: ${M("7b + 11 ≤ 60")}.`],
          ["Solve.", `${M("7b ≤ 49")}, so ${M("b ≤ 7")}.`],
          ["Answer.", "7 bags (7 × 7 + 11 = 60, exactly the budget)."]] }
    },
    {
      id: "graphs", title: "Inequalities in two variables",
      short: "Graph the boundary line, dashed or solid, then shade the side where the inequality is true.",
      body: `<p>${M("y > 2x − 1")} is true for a whole region of points. To graph it:</p>
<ol><li>Graph the line ${M("y = 2x − 1")}. Make it <b>dashed</b> for &lt; or &gt; (points on the line don't count) and <b>solid</b> for ≤ or ≥.</li>
<li>Test a point not on the line, usually ${M("(0, 0)")}: ${M("0 > −1")} is true, so shade the side containing the origin.</li></ol>
<p>When the SAT asks which point is a solution, just substitute each choice. For a <b>system</b> of inequalities, a point must make every inequality true.</p>`,
      worked: { title: "Worked example: which side?",
        stem: `Which describes the graph of ${M("3x + 2y < 12")}?`,
        steps: [
          ["Find the boundary.", `${M("3x + 2y = 12")} crosses the axes at (4, 0) and (0, 6).`],
          ["Dashed or solid?", "The sign is <, so the line is dashed."],
          ["Test (0, 0).", `${M("0 < 12")} is true.`],
          ["Shade.", "Shade the side of the dashed line that contains the origin, below and to the left of the line."]] }
    },
    {
      id: "systems", title: "Systems of inequalities",
      short: "The solution region is where all the shaded regions overlap.",
      body: `<p>Word problems with two limits, like a budget and a time limit, become a <b>system</b> of inequalities. Graph each one and shade; the solutions are the points in the region where <i>all</i> the shadings overlap. To test a point, check it in every inequality; one failure rules it out.</p>
<p>Example: a club sells muffins for $2 and cookies for $1. It wants at least $40 and can bake at most 30 items. With m muffins and c cookies: ${M("2m + c ≥ 40")} and ${M("m + c ≤ 30")}. Is (12, 15) a solution? ${M("24 + 15 = 39")}, which is not at least 40, so no. Is (15, 12)? ${M("30 + 12 = 42 ≥ 40")} ✓ and ${M("27 ≤ 30")} ✓, so yes.</p>
<p>The greatest or least value of something often happens at a corner of the region, where two boundary lines meet. Solving the two boundary equations together finds that corner.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Negative coefficients, rounding in context, and constants that control the region.",
      body: `<ul><li><b>Hidden negatives.</b> ${M("5 − 3x ≥ 20")} needs a flip when you divide by −3. The x-term doesn't have to be first for the rule to apply.</li>
<li><b>Rounding.</b> "Greatest number of items" rounds down; "least number needed" rounds up. A decimal answer is almost never right in a counting problem.</li>
<li><b>Which inequality models the situation?</b> Check the direction (≥ or ≤) and that each term has the right units, like dollars per item times items.</li>
<li><b>Constants in the system.</b> "For which k does the system have no solution?" Picture the regions. Two parallel boundaries with the shading facing away from each other leave no overlap.</li>
<li><b>Graph matching.</b> Use the y-intercept, the slope, dashed versus solid, and a test point, in that order.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Solve by hand in seconds. For two-variable inequalities, Desmos draws and shades them for you.",
      body: `<p>One-variable inequalities take about as long as equations. After solving, test one value from your answer in the original inequality; it catches a missed flip immediately.</p>
<p>Desmos graphs inequalities directly: type ${M("y > 2x − 1")} and it draws a dashed line and shades the correct side (here, above the line). Type a second inequality and the overlap appears darker. To test a point, type it as ${M("(15, 12)")} and see whether it sits in the overlap.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which inequality is equivalent to ${M("−5x + 2 ≤ 32")}?`, choices: [`${M("x ≥ −6")}`, `${M("x ≤ −6")}`, `${M("x ≥ 6")}`, `${M("x ≤ 6")}`], answer: 0,
      why: ["−5x ≤ 30. Dividing by −5 flips the sign: x ≥ −6.", "This forgets to flip the sign.", "This loses the negative sign when dividing.", "This loses the sign and forgets to flip."] },
    { lvl: "Easy", stem: `Which value of ${M("x")} is a solution to ${M("2x − 7 > 9")}?`, choices: ["9", "8", "0", "−9"], answer: 0,
      why: ["2x > 16, so x > 8. 9 is greater than 8.", "x must be greater than 8; 2(8) − 7 = 9 is not greater than 9.", "2(0) − 7 = −7, not greater than 9.", "2(−9) − 7 = −25, not greater than 9."] },
    { lvl: "Medium", stem: `Which point is in the solution set of ${M("y > x + 1")}?`, choices: ["(2, 4)", "(0, 0)", "(1, 2)", "(3, 3)"], answer: 0,
      why: ["4 > 2 + 1 = 3 ✓.", "0 > 0 + 1 = 1 is false. The origin is not always on the shaded side.", "2 > 2 is false: the point is on the dashed line.", "3 > 4 is false."] },
    { lvl: "Medium", stem: `How many integers ${M("x")} satisfy ${M("−2 < 3x + 4 ≤ 13")}?`, num: 5,
      exp: "Subtract 4: −6 < 3x ≤ 9. Divide by 3: −2 < x ≤ 3. The integers are −1, 0, 1, 2, 3." },
    { lvl: "Medium", stem: "A ferry can carry at most 2,000 kilograms of cargo. It is already carrying 380 kilograms. Each crate weighs 45 kilograms. What is the greatest number of crates that can be added?", num: 36,
      exp: "380 + 45c ≤ 2,000, so 45c ≤ 1,620 and c ≤ 36. 36 crates fit exactly." },
    { lvl: "Hard", stem: `The point ${M("(a, 2a)")} is a solution to the system ${M("y ≤ −x + 6")} and ${M("y > x")}. Which could be the value of ${M("a")}?`, choices: ["2", "3", "0", "−1"], answer: 0,
      why: ["4 ≤ −2 + 6 = 4 ✓ and 4 > 2 ✓.", "6 ≤ 3 is false.", "0 > 0 is false: the point is on the dashed line y = x.", "−2 > −1 is false."] },
    { lvl: "Medium", stem: "On a number line, the solution set of an inequality is shown as a filled-in circle at −3 with an arrow pointing to the right. Which inequality has this solution set?", choices: [`${M("4 − 2x ≤ 10")}`, `${M("4 − 2x ≥ 10")}`, `${M("2x + 4 ≤ −2")}`, `${M("2x − 4 > −10")}`], answer: 0,
      why: ["−2x ≤ 6, and dividing by −2 flips the sign: x ≥ −3, a filled circle at −3 going right.", "This gives x ≤ −3, which points left.", "This gives x ≤ −3, which points left.", "This gives x > −3, with an open circle at −3."] },
    { lvl: "Hard", stem: `In the system ${M("y ≥ 2x + 5")} and ${M("y ≤ 2x + k")}, ${M("k")} is a constant. What is the least value of ${M("k")} for which the system has at least one solution?`, num: 5,
      exp: "The boundaries are parallel lines. A point must have 2x + 5 ≤ y ≤ 2x + k, which is possible only if 2x + 5 ≤ 2x + k, so k ≥ 5. When k = 5, the solutions are the points on the line y = 2x + 5." }
  ],
  takeaway: "An inequality describes a range of values. Solve it like an equation, flipping the sign when you multiply or divide by a negative. Translate \"at least\" and \"at most\" carefully, round the way the situation allows, test a point to decide where to shade, and for a system, find where every region overlaps."
};
