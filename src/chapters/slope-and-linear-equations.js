// Chapter: Slope and linear equations (Math, Unit 1: Algebra, chapter 3). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Slope and linear equations",
  unit: "Math · Unit 1: Algebra · Chapter 3",
  minutes: 17,
  lesson: "linear-functions",
  next: ["systems-of-equations", "Systems of equations and solution counts"],
  intro: "Lines are the most common graph on SAT Math. This chapter starts with what makes a relationship linear, then covers slope, the three ways to write a line, how to build an equation from a table or a graph, what slope and intercept mean in a real situation, and how parallel and perpendicular lines are related.",
  inShort: [
    "Slope is rise over run: (y₂ − y₁) / (x₂ − x₁). It is the change in y for each 1 added to x.",
    "In y = mx + b, m is the slope and b is the y-intercept (the value when x = 0).",
    "Parallel lines have equal slopes; perpendicular slopes are negative reciprocals, like 2 and −1/2.",
    "From a table: the slope is the change in y over the change in x; the y-intercept is the y-value when x = 0."
  ],
  keys: [
    { big: "m = Δy / Δx", t: "Slope", d: "How much y changes for each step of 1 in x." },
    { big: "y = mx + b", t: "Slope-intercept", d: "The form you read meaning from fastest." },
    { big: "m₁ · m₂ = −1", t: "Perpendicular", d: "Flip the slope and change its sign." }
  ],
  sections: [
    {
      id: "why", title: "What makes a relationship linear",
      short: "A linear relationship changes by the same amount for every equal step. Its graph is a straight line.",
      body: `<p>A taxi charges $3 to start and $2 for every mile. The cost goes 3, 5, 7, 9, … for 0, 1, 2, 3 miles. Each extra mile adds exactly $2, every time. That steady, constant rate of change is what makes a relationship <b>linear</b>, and it's why the graph is a straight line: every step to the right climbs the same amount.</p>
<p>Two numbers describe the whole situation: the <b>rate</b> (2 dollars per mile) and the <b>starting value</b> (3 dollars at 0 miles). In the equation ${M("C = 2m + 3")}, those are the slope and the y-intercept. Nearly every SAT question about lines is really asking about one of those two numbers.</p>`
    },
    {
      id: "slope", title: "Slope",
      short: "Rise over run between any two points. Positive slopes go up to the right, negative slopes go down.",
      body: `<p>Between ${M("(1, 2)")} and ${M("(4, 11)")}, y rises 9 while x runs 3, so the slope is ${M("9 / 3 = 3")}. Subtract in the same order on top and bottom.</p>
<ul><li>A horizontal line has slope 0. A vertical line has no defined slope.</li>
<li>In a table, the slope is the change in y divided by the change in x between any two rows. If that ratio isn't the same everywhere, the table isn't linear.</li></ul>
<p>The size of the slope tells you steepness. A slope of 5 is steeper than a slope of 1; a slope of ${M("−5")} is just as steep as 5 but goes down. A slope of ${M("1/4")} is gentle: up 1 for every 4 across.</p>`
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
            ["y = 3x − 5", "Divide every term by −2. Slope 3, y-intercept −5."]] }
        ] }
    },
    {
      id: "parallel", title: "Parallel and perpendicular lines",
      short: "Parallel lines have the same slope. Perpendicular lines have slopes that are negative reciprocals.",
      body: `<p><b>Parallel lines</b> never meet, so they rise at exactly the same rate: their slopes are <b>equal</b>. ${M("y = 3x + 1")} and ${M("y = 3x − 5")} are parallel. Only the intercept differs. (If the intercept matched too, they would be the same line.)</p>
<p><b>Perpendicular lines</b> cross at a right angle. Their slopes are <b>negative reciprocals</b>: flip the fraction and change the sign. A slope of ${M("2")} pairs with ${M("−1/2")}; a slope of ${M("−3/4")} pairs with ${M("4/3")}. A quick check: the two slopes multiply to ${M("−1")}.</p>
<p><b>Special cases.</b> A horizontal line (slope 0) is perpendicular to a vertical line (undefined slope). Two horizontal lines are parallel, and so are two vertical lines.</p>
<p>On the SAT, the given line is often in standard form, like ${M("4x − 2y = 7")}. Rewrite it as ${M("y = mx + b")} first, or use the shortcut: the slope of ${M("Ax + By = C")} is ${M("−A/B")}.</p>`,
      lab: { type: "steps", title: "Build a perpendicular line",
        intro: "Step through it.",
        sets: [
          { name: "Perpendicular", steps: [
            ["Perpendicular to y = 2x + 1, through (4, 3)", "A perpendicular slope is the negative reciprocal of 2."],
            ["m = −1/2", "Flip 2 to 1/2 and change the sign."],
            ["3 = −1/2 · 4 + b", "Put in the point."],
            ["b = 5, so y = −1/2 x + 5", "3 = −2 + b gives b = 5."]] }
        ] },
      worked: { title: "Worked example: parallel line",
        stem: `Line k is parallel to ${M("4x − 2y = 7")} and passes through ${M("(0, −3)")}. Which equation defines line k?`,
        steps: [
          ["Find the slope of the given line.", `${M("−2y = −4x + 7")}, so ${M("y = 2x − 3.5")}. Slope 2.`],
          ["Parallel means the same slope.", "Line k also has slope 2."],
          ["Use the point.", "(0, −3) is the y-intercept, so b = −3."],
          ["Answer.", `${M("y = 2x − 3")}.`]] }
    },
    {
      id: "context", title: "Slope and intercept in context",
      short: "The slope is a rate: units of y per unit of x. The y-intercept is the starting value, when x = 0.",
      body: `<p>If a phone's battery charge, in percent, t hours after unplugging is ${M("B = 90 − 6t")}, then:</p>
<ul><li><b>90</b> is the charge at the start (t = 0).</li><li><b>−6</b> means the charge drops 6 percentage points each hour.</li><li>The t-intercept, where ${M("B = 0")}, is when the battery runs out: ${M("t = 15")} hours.</li></ul>
<p>Say the units out loud: \"percent per hour\" tells you it is a rate.</p>`,
      trap: { title: "Trap: the value after 1 unit", html: `<p>In ${M("B = 90 − 6t")}, 6 is <b>not</b> the charge after 1 hour (that is 84). It is the change per hour.</p>` }
    },
    {
      id: "build", title: "Building an equation from a table or graph",
      short: "Find the rate, then find the value at x = 0. Those two numbers are the whole equation.",
      body: `<p><b>From a table.</b> Pick two rows and find the slope. Then use one row to find b. For the table x: 1, 4, 7 and y: 2, 11, 20, the slope is ${M("9/3 = 3")}, and ${M("2 = 3(1) + b")} gives ${M("b = −1")}, so ${M("y = 3x − 1")}. If the table includes ${M("x = 0")}, that row's y-value is b straight away.</p>
<p><b>From a graph.</b> Read where the line crosses the y-axis for b. Then pick two points where the line crosses grid corners exactly, and count rise over run. Check the scale on each axis; one square may stand for 2 or 5 units.</p>
<p><b>Function notation.</b> If ${M("f")} is linear, ${M("f(4) = 10")} just means the point ${M("(4, 10)")} is on the line. Two such facts give you two points, and from there the slope and the equation.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Standard form in disguise, slopes in context, and unknown constants in points.",
      body: `<ul><li><b>Equations not in y = mx + b.</b> ${M("5x + 2y = 18")} has slope ${M("−5/2")}. Solve for y, or use ${M("−A/B")}.</li>
<li><b>Interpretation.</b> "What does 2.5 represent?" The slope is always a change per one unit of x, with units like "dollars per month". The intercept is the value when x is 0.</li>
<li><b>Unknown constants.</b> A line through ${M("(k, 5)")} and ${M("(4, k)")} with a given slope: set up the slope formula and solve for k.</li>
<li><b>Parallel and perpendicular in standard form.</b> Convert both lines to slopes first.</li>
<li><b>No solution or infinitely many.</b> Lines with the same slope and different intercepts never meet. That idea leads straight into the next chapter.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Read slope and intercept by eye; use Desmos to check a line through given points.",
      body: `<p>Most line questions take under a minute. Write the slope first, because nearly every follow-up step uses it.</p>
<p>In Desmos, type the points, such as ${M("(−1, 4)")} and ${M("(3, −8)")}, then type a candidate equation and see whether the line passes through both. For data in a table, ${M("y₁ ~ mx₁ + b")} gives the slope and intercept directly.</p>`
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
      exp: "The perpendicular slope is −4/3. Then 1 = (−4/3)(6) + b = −8 + b, so b = 9." },
    { lvl: "Medium", stem: "For a linear relationship, the table shows x-values of 2, 5 and 8 with y-values of 11, 20 and 29. Which equation fits the table?", choices: [`${M("y = 3x + 5")}`, `${M("y = 9x − 7")}`, `${M("y = 3x + 11")}`, `${M("y = (1/3)x + 5")}`], answer: 0,
      why: ["Slope (20 − 11)/(5 − 2) = 3. Then 11 = 3(2) + b, so b = 5.", "This works for x = 2 but gives 38 at x = 5.", "11 is the y-value at x = 2, not at x = 0.", "The slope is upside down: run over rise."] },
    { lvl: "Hard", stem: `A line with slope −2 passes through the points ${M("(k, 5)")} and ${M("(4, k)")}. What is the value of ${M("k")}?`, num: 3,
      exp: "Slope = (k − 5)/(4 − k) = −2, so k − 5 = −8 + 2k and k = 3. Check: (3, 5) and (4, 3) have slope (3 − 5)/(4 − 3) = −2 ✓." }
  ],
  takeaway: "A linear relationship has a constant rate. Find slope as rise over run, rearrange to y = mx + b to read slope and intercept, build equations from tables and graphs by finding the rate and the value at x = 0, and treat slope as a rate in context. Parallel lines share a slope; perpendicular slopes are negative reciprocals."
};
