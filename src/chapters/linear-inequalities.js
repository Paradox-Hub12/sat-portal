// Chapter: Linear inequalities (Math, Unit 1: Algebra, chapter 2). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Linear inequalities",
  unit: "Math · Unit 1: Algebra · Chapter 2",
  minutes: 12,
  lesson: "linear-inequalities",
  next: ["slope-and-linear-equations", "Slope and linear equations"],
  intro: "Inequalities work almost exactly like equations, with one extra rule and a different kind of answer: a whole range of values instead of one. This chapter covers solving them, graphing them and writing them from words.",
  inShort: [
    "Solve like an equation, but flip the sign when you multiply or divide both sides by a negative.",
    "\"At least\" means ≥ and \"at most\" means ≤. Round to whole numbers in the direction the situation allows.",
    "For a two-variable inequality, the line is dashed for < or > and solid for ≤ or ≥. Test a point to see which side to shade."
  ],
  keys: [
    { big: "÷ (−) flips", t: "The one new rule", d: "Multiplying or dividing by a negative reverses the sign." },
    { big: "≥ · ≤", t: "At least · at most", d: "The most common translations in word problems." },
    { big: "Test (0, 0)", t: "Which side?", d: "Plug in a point to decide where to shade." }
  ],
  sections: [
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
            ["A student has 96 points and needs at least 150. Each quiz is worth up to 9 points.", "Let q be the number of quizzes, assuming full marks on each."],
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
      why: ["4 ≤ −2 + 6 = 4 ✓ and 4 > 2 ✓.", "6 ≤ 3 is false.", "0 > 0 is false: the point is on the dashed line y = x.", "−2 > −1 is false."] }
  ],
  takeaway: "Solve inequalities like equations, flipping the sign when you multiply or divide by a negative. Translate \"at least\" and \"at most\" carefully, round the way the situation allows, and test a point to decide where to shade."
};
