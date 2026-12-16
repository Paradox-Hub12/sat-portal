// Chapter: Nonlinear systems and transformations (Math, Unit 2: Advanced Math, chapter 7). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Nonlinear systems and transformations",
  unit: "Math · Unit 2: Advanced Math · Chapter 7",
  minutes: 17,
  lesson: "nonlinear-equations-and-systems",
  intro: "Two last Advanced Math ideas: solving a system where one equation is a curve, and predicting how a graph moves when its equation changes. Both come from one picture: a solution is a point where graphs meet, and a transformation moves every point of a graph the same way. Both reward a quick sketch or a Desmos check.",
  inShort: [
    "A solution to a system is a point on both graphs. A line and a parabola meet 0, 1 or 2 times.",
    "To solve a line-and-parabola system, set the expressions for y equal and solve the quadratic.",
    "f(x) + k moves the graph up k; f(x − h) moves it right h. Inside the parentheses, the direction is the opposite of the sign.",
    "−f(x) flips the graph over the x-axis; f(−x) flips it over the y-axis.",
    "Track one key point, like a vertex, through each change."
  ],
  keys: [
    { big: "f = g", t: "Systems", d: "Set equal, move to one side, solve or use the discriminant." },
    { big: "f(x − h) + k", t: "Shifts", d: "Right h, up k." },
    { big: "−f(x)", t: "Reflection", d: "Every y-value changes sign." }
  ],
  sections: [
    {
      id: "why", title: "What a solution looks like",
      short: "A solution is an (x, y) pair that works in every equation: a point where the graphs cross.",
      body: `<p>A system of equations asks for the points that make <i>every</i> equation true at once. On a graph, each equation is a line or curve, and the solutions are exactly the points where they cross or touch.</p>
<p>Two straight lines meet once, never (parallel), or everywhere (the same line). Once a curve is involved, there are more possibilities. A line and a parabola can cross twice, touch once (the line is tangent to the curve), or miss entirely. Two parabolas of the form y = ax² + bx + c meet at most twice (unless they are the same parabola), because subtracting one equation from the other leaves at most a quadratic.</p>
<p>Picturing the graphs first tells you how many answers to expect before you do any algebra.</p>`
    },
    {
      id: "systems", title: "Systems with a curve",
      short: "Substitute, get a quadratic equal to 0, and solve. Each x gives one intersection point.",
      body: `<p>When both equations start with \"y =\", set the right sides equal. That removes y and leaves one equation in x. For ${M("y = x² − 2x − 3")} and ${M("y = x + 1")}: set them equal, ${M("x² − 3x − 4 = 0")}, so ${M("(x − 4)(x + 1) = 0")}. The points are (4, 5) and (−1, 0). Always put each x back into the <b>simpler</b> equation (usually the line) to get its y.</p>
<p>If one equation isn't solved for y, solve it first, or substitute the line into the other equation. For a circle like ${M("x² + y² = 50")} and the line ${M("y = x")}, substitution gives ${M("2x² = 50")}, so ${M("x = ±5")} and the points are (5, 5) and (−5, −5).</p>
<p>If a question asks only how many solutions, the discriminant of that quadratic answers it. In Desmos, graph both and count the crossings.</p>`,
      lab: { type: "steps", title: "Solve a system",
        intro: "Step through each one.",
        sets: [
          { name: "Line and parabola", steps: [
            ["y = x² − 2x − 3 and y = x + 1", "Set the right sides equal."],
            ["x² − 3x − 4 = 0", "Subtract x + 1 from both sides."],
            ["(x − 4)(x + 1) = 0", "x = 4 or x = −1."],
            ["(4, 5) and (−1, 0)", "Put each x into y = x + 1."]] }
        ] }
    },
    {
      id: "count", title: "Counting intersections",
      short: "A horizontal line y = k meets a parabola twice, once (at the vertex) or not at all.",
      body: `<p>For ${M("f(x) = x² − 4x")}, the minimum is at x = 2, where f(2) = −4. The line y = k meets the graph twice if k > −4, once if k = −4, and never if k < −4.</p>
<p>For a slanted line, substitute and use the discriminant from the quadratic formula chapter: positive means two points, zero means the line just touches, negative means no points.</p>`,
      worked: { title: "Worked example: two parabolas",
        stem: `How many solutions does the system ${M("y = 2x²")} and ${M("y = −x² + 12")} have?`,
        steps: [
          ["Set them equal.", `${M("2x² = −x² + 12")}.`],
          ["Solve.", `${M("3x² = 12")}, so ${M("x² = 4")} and x = 2 or −2.`],
          ["Answer.", "Two solutions: (2, 8) and (−2, 8)."]] }
    },
    {
      id: "transform", title: "Transformations",
      short: "Changes outside f move the graph up or down; changes inside move it left or right, the opposite way to the sign.",
      body: `<p>A transformation changes a function's rule so that its whole graph moves, flips or stretches. Changes <b>outside</b> the function act on the outputs (y-values), so they move the graph up and down. Changes <b>inside</b> the parentheses act on the inputs (x-values), so they move it left and right, and in the opposite direction to the sign.</p>
<div class="ch-table" role="table" aria-label="Transformations">
<div role="row" class="ch-th"><span role="columnheader">Change</span><span role="columnheader">Effect on the graph</span></div>
<div role="row"><span role="cell">${M("f(x) + k")}</span><span role="cell">up k (down if k is negative)</span></div>
<div role="row"><span role="cell">${M("f(x − h)")}</span><span role="cell">right h; ${M("f(x + h)")} moves left h</span></div>
<div role="row"><span role="cell">${M("−f(x)")}</span><span role="cell">flip over the x-axis</span></div>
<div role="row"><span role="cell">${M("f(−x)")}</span><span role="cell">flip over the y-axis</span></div>
<div role="row"><span role="cell">${M("a · f(x)")}</span><span role="cell">vertical stretch by a factor of |a| (a compression if |a| &lt; 1; a negative a also flips the graph)</span></div></div>
<p>Why is inside backward? In ${M("g(x) = f(x − 3)")}, g reaches the value f had at 0 only when ${M("x − 3 = 0")}, that is at ${M("x = 3")}. Everything happens 3 units later, so the graph moves right.</p>
<p>Track a key point, like a vertex: if f has vertex (2, −3), then ${M("f(x − 1) + 4")} has vertex (2 + 1, −3 + 4) = (3, 1).</p>`,
      trap: { title: "Trap: inside goes the other way", html: `<p>${M("f(x + 4)")} moves the graph <b>left</b> 4, not right. The input x = −4 now does what x = 0 used to do.</p>` },
      lab: { type: "steps", title: "Transform a graph",
        intro: "Step through each one.",
        sets: [
          { name: "Shift", steps: [
            ["f(x) = x², g(x) = f(x − 3) + 2", "Inside: − 3 means right 3. Outside: + 2 means up 2."],
            ["g(x) = (x − 3)² + 2", "Vertex moves from (0, 0) to (3, 2)."]] },
          { name: "Reflect", steps: [
            ["f(x) = x², g(x) = −f(x) + 1", "First flip over the x-axis, then move up 1."],
            ["g(x) = −x² + 1", "Opens down, with its maximum at (0, 1)."]] }
        ] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Transformations given as tables, systems with a circle, and parameters that control the count.",
      body: `<ul><li><b>Tables instead of graphs.</b> If f is given as a table, ${M("g(x) = f(x) + 3")} adds 3 to every output, and ${M("g(x) = f(x − 2)")} shifts every input by 2: ${M("g(5) = f(3)")}.</li>
<li><b>Which equation matches the moved graph?</b> Find how the vertex or another clear point moved, then pick the equation with that shift.</li>
<li><b>Systems with circles or two curves.</b> Substitute and solve the resulting quadratic; there may be two points with the same y.</li>
<li><b>Parameters.</b> \"For what value of k does the line meet the parabola once?\" Set the discriminant to 0.</li>
<li><b>Order of reflections and shifts.</b> In ${M("−f(x) + 1")}, flip first, then move up. Track a point to be sure.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Desmos is at its strongest here: graph both sides and click the intersections.",
      body: `<p>For systems, typing both equations into Desmos and clicking the crossing points is often faster than algebra, and it shows how many solutions exist at a glance. Use algebra when the answer must be exact, like ${M("2 + √3")}.</p>
<p>For transformations, Desmos lets you type ${M("f(x) = x²")} and then ${M("f(x − 3) + 2")} on the next line, so you can see exactly where the graph moved. Sliders for h and k show the shifts live.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `The graph of ${M("g(x) = f(x) − 5")} is the graph of f shifted in which way?`, choices: ["Down 5 units", "Up 5 units", "Left 5 units", "Right 5 units"], answer: 0,
      why: ["Subtracting outside f lowers every y-value by 5.", "Up would be + 5.", "Left and right come from changes inside the parentheses.", "Left and right come from changes inside the parentheses."] },
    { lvl: "Easy", stem: `The graph of ${M("g(x) = f(x + 4)")} is the graph of f shifted in which way?`, choices: ["Left 4 units", "Right 4 units", "Up 4 units", "Down 4 units"], answer: 0,
      why: ["Inside the parentheses, + 4 moves the graph left.", "Inside, the direction is the opposite of the sign.", "Up would be f(x) + 4.", "Down would be f(x) − 4."] },
    { lvl: "Medium", stem: `The system ${M("y = x²")} and ${M("y = 3x + 10")} has two solutions. What is the greater of the two y-values?`, num: 25,
      exp: "x² − 3x − 10 = 0 gives (x − 5)(x + 2) = 0. At x = 5, y = 25; at x = −2, y = 4." },
    { lvl: "Medium", stem: `The graph of f has its vertex at ${M("(−1, 4)")}. What is the vertex of the graph of ${M("g(x) = f(x + 3) − 2")}?`, choices: ["(−4, 2)", "(2, 2)", "(−4, 6)", "(2, 6)"], answer: 0,
      why: ["Left 3 and down 2: (−1 − 3, 4 − 2).", "x + 3 moves left, not right.", "− 2 outside moves down, not up.", "Both shifts are in the wrong direction."] },
    { lvl: "Medium", stem: `How many solutions does the system ${M("y = x² + 2")} and ${M("y = −x² + 2")} have?`, choices: ["1", "0", "2", "4"], answer: 0,
      why: ["x² + 2 = −x² + 2 gives 2x² = 0, so only x = 0: the point (0, 2).", "They share the point (0, 2).", "x² = 0 has only one solution.", "Two parabolas here meet at most twice; these meet once."] },
    { lvl: "Hard", stem: `For ${M("f(x) = x² − 6x")}, the line ${M("y = k")} meets the graph of f at exactly one point. What is the value of ${M("k")}?`, num: -9,
      exp: "A horizontal line touches a parabola once only at the vertex. The vertex is at x = 3, and f(3) = 9 − 18 = −9." },
    { lvl: "Medium", stem: `The point ${M("(2, 7)")} lies on the graph of ${M("y = f(x)")}. Which point must lie on the graph of ${M("y = f(x − 3) + 1")}?`, choices: ["(5, 8)", "(−1, 8)", "(5, 6)", "(−1, 6)"], answer: 0,
      why: ["Inside − 3 moves right 3 and outside + 1 moves up 1: (2 + 3, 7 + 1).", "x − 3 moves the graph right, not left.", "+ 1 outside moves the graph up, not down.", "Both shifts are in the wrong direction."] },
    { lvl: "Hard", stem: `The system ${M("y = x + 1")} and ${M("x² + y² = 25")} has two solutions. What is the sum of the x-coordinates of the two solutions?`, num: -1,
      exp: "Substitute: x² + (x + 1)² = 25, so 2x² + 2x − 24 = 0 and x² + x − 12 = 0. Then (x + 4)(x − 3) = 0, giving x = −4 and x = 3. Their sum is −1. (Shortcut: the sum is −b/a = −1.)" }
  ],
  takeaway: "A solution is a point on both graphs. For a system with a curve, substitute, solve the quadratic (or check its discriminant), and put each x back into the line. For transformations, outside changes move the graph up or down, inside changes move it the opposite way left or right, and a minus sign reflects it. Track one point through every change."
};
