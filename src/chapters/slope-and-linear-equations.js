// Chapter: Slope and linear equations (Math, Unit 1: Algebra, chapter 3). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Slope and linear equations",
  unit: "Math · Unit 1: Algebra · Chapter 3",
  minutes: 13,
  lesson: "linear-functions",
  next: ["systems-of-equations", "Systems of equations and solution counts"],
  intro: "Lines are the most common graph on SAT Math. This chapter covers slope, the three ways to write a line, how to move between them, and what slope and intercept mean in a real situation.",
  inShort: [
    "Slope is rise over run: (y₂ − y₁) / (x₂ − x₁). It is the change in y for each 1 added to x.",
    "In y = mx + b, m is the slope and b is the y-intercept (the value when x = 0).",
    "Parallel lines have equal slopes; perpendicular slopes are negative reciprocals, like 2 and −1/2."
  ],
  keys: [
    { big: "m = Δy / Δx", t: "Slope", d: "How much y changes for each step of 1 in x." },
    { big: "y = mx + b", t: "Slope-intercept", d: "The form you read meaning from fastest." },
    { big: "m₁ · m₂ = −1", t: "Perpendicular", d: "Flip the slope and change its sign." }
  ],
  sections: [
    {
      id: "slope", title: "Slope",
      short: "Rise over run between any two points. Positive slopes go up to the right, negative slopes go down.",
      body: `<p>Between ${M("(1, 2)")} and ${M("(4, 11)")}, y rises 9 while x runs 3, so the slope is ${M("9 / 3 = 3")}. Subtract in the same order on top and bottom.</p>
<ul><li>A horizontal line has slope 0. A vertical line has no defined slope.</li>
<li>In a table, the slope is the change in y divided by the change in x between any two rows. If that ratio isn't the same everywhere, the table isn't linear.</li></ul>`
    },
    {
      id: "forms", title: "Three ways to write a line",
      short: "Slope-intercept, point-slope and standard form all describe the same line. Rearrange to the one that answers the question.",
      body: `<ul><li><b>Slope-intercept:</b> ${M("y = mx + b")}. Read the slope and y-intercept directly.</li>
<li><b>Point-slope:</b> ${M("y − y₁ = m(x − x₁)")}. Use it when you know a point and the slope.</li>
<li><b>Standard:</b> ${M("Ax + By = C")}. The slope is ${M("−A/B")}; the intercepts come from setting x = 0 or y = 0.</li></ul>`,
      lab: { type: "steps", title: "Find the equation",
        intro: "Step through each one.",
        sets: [
          { name: "Two points", steps: [
            ["Line through (−1, 4) and (3, −8)", "Find the slope first."],
            ["m = (−8 − 4) / (3 − (−1)) = −12 / 4 = −3", "Same order on top and bottom."],
            ["4 = −3(−1) + b", "Put one point into y = −3x + b."],
            ["b = 1, so y = −3x + 1", "Check the other point: −3(3) + 1 = −8 ✓"]] },
          { name: "Standard form", steps: [
            ["6x − 2y = 10", "Get y alone to read the slope."],
            ["−2y = −6x + 10", "Subtract 6x from both sides."],
            ["y = 3x − 5", "Divide every term by −2. Slope 3, y-intercept −5."]] },
          { name: "Perpendicular", steps: [
            ["Perpendicular to y = 2x + 1, through (4, 3)", "A perpendicular slope is the negative reciprocal of 2."],
            ["m = −1/2", "Flip 2 to 1/2 and change the sign."],
            ["3 = −1/2 · 4 + b", "Put in the point."],
            ["b = 5, so y = −1/2 x + 5", "3 = −2 + b gives b = 5."]] }
        ] }
    },
    {
      id: "context", title: "Slope and intercept in context",
      short: "The slope is a rate: units of y per unit of x. The y-intercept is the starting value, when x = 0.",
      body: `<p>If a phone's battery charge, in percent, t hours after unplugging is ${M("B = 90 − 6t")}, then:</p>
<ul><li><b>90</b> is the charge at the start (t = 0).</li><li><b>−6</b> means the charge drops 6 percentage points each hour.</li><li>The t-intercept, where ${M("B = 0")}, is when the battery runs out: ${M("t = 15")} hours.</li></ul>
<p>Say the units out loud: \"percent per hour\" tells you it is a rate.</p>`,
      trap: { title: "Trap: the value after 1 unit", html: `<p>In ${M("B = 90 − 6t")}, 6 is <b>not</b> the charge after 1 hour (that is 84). It is the change per hour.</p>` },
      worked: { title: "Worked example: parallel line",
        stem: `Line k is parallel to ${M("4x − 2y = 7")} and passes through ${M("(0, −3)")}. Which equation defines line k?`,
        steps: [
          ["Find the slope of the given line.", `${M("−2y = −4x + 7")}, so ${M("y = 2x − 3.5")}. Slope 2.`],
          ["Parallel means the same slope.", "Line k also has slope 2."],
          ["Use the point.", "(0, −3) is the y-intercept, so b = −3."],
          ["Answer.", `${M("y = 2x − 3")}.`]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the slope of the line through ${M("(2, −1)")} and ${M("(5, 11)")}?`, num: 4,
      exp: "(11 − (−1)) / (5 − 2) = 12 / 3 = 4." },
    { lvl: "Easy", stem: `What is the y-intercept of the graph of ${M("3x + 4y = 24")}?`, choices: ["(0, 6)", "(0, 8)", "(0, 24)", "(0, 3/4)"], answer: 0,
      why: ["Set x = 0: 4y = 24, so y = 6.", "8 comes from setting y = 0: that is the x-intercept.", "This forgets to divide by 4.", "This divides 3 by 4, which isn't an intercept."] },
    { lvl: "Medium", stem: `As snow melts, the depth ${M("d")}, in centimeters, of a snowpack ${M("t")} days after a thaw begins is ${M("d = 48 − 2.5t")}. What is the best interpretation of 2.5?`, choices: ["The depth decreases by 2.5 centimeters each day.", "The depth is 2.5 centimeters when the thaw begins.", "The snow is gone 2.5 days after the thaw begins.", "The depth is 2.5 centimeters after 1 day."], answer: 0,
      why: ["2.5 is multiplied by t and subtracted: a decrease per day.", "The depth when the thaw begins (t = 0) is 48, not 2.5.", "The snow is gone when 48 − 2.5t = 0, after 19.2 days.", "After 1 day the depth is 48 − 2.5 = 45.5. The 2.5 is the change, not the depth."] },
    { lvl: "Medium", stem: `Which equation defines a line perpendicular to ${M("y = −3x + 4")}?`, choices: [`${M("y = (1/3)x − 2")}`, `${M("y = −3x − 2")}`, `${M("y = 3x + 4")}`, `${M("y = −(1/3)x + 4")}`], answer: 0,
      why: ["The negative reciprocal of −3 is 1/3.", "Same slope: this line is parallel.", "This changes the sign but doesn't flip the number.", "This flips the number but keeps the sign."] },
    { lvl: "Medium", stem: `A line has slope −2 and passes through ${M("(2, 7)")}. What is the x-coordinate of its x-intercept?`, num: 5.5,
      exp: "y − 7 = −2(x − 2) gives y = −2x + 11. Set y = 0: x = 5.5." },
    { lvl: "Hard", stem: `Line ℓ is perpendicular to ${M("y = (3/4)x + 2")} and passes through ${M("(6, 1)")}. What is the y-coordinate of the y-intercept of line ℓ?`, num: 9,
      exp: "The perpendicular slope is −4/3. Then 1 = (−4/3)(6) + b = −8 + b, so b = 9." }
  ],
  takeaway: "Find slope as rise over run, rearrange to y = mx + b to read slope and intercept, and treat slope as a rate in context. Parallel lines share a slope; perpendicular slopes are negative reciprocals."
};
