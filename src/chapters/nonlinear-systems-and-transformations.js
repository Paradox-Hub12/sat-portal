// Chapter: Nonlinear systems and transformations (Math, Unit 2: Advanced Math, chapter 7). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Nonlinear systems and transformations",
  unit: "Math · Unit 2: Advanced Math · Chapter 7",
  minutes: 12,
  lesson: "nonlinear-equations-and-systems",
  intro: "Two last Advanced Math ideas: solving a system where one equation is a curve, and predicting how a graph moves when its equation changes. Both reward a quick sketch or a Desmos check.",
  inShort: [
    "To solve a line-and-parabola system, set the expressions for y equal and solve the quadratic.",
    "f(x) + k moves the graph up k; f(x − h) moves it right h. Inside the parentheses, the direction is the opposite of the sign.",
    "−f(x) flips the graph over the x-axis; f(−x) flips it over the y-axis."
  ],
  keys: [
    { big: "f = g", t: "Systems", d: "Set equal, move to one side, solve or use the discriminant." },
    { big: "f(x − h) + k", t: "Shifts", d: "Right h, up k." },
    { big: "−f(x)", t: "Reflection", d: "Every y-value changes sign." }
  ],
  sections: [
    {
      id: "systems", title: "Systems with a curve",
      short: "Substitute, get a quadratic equal to 0, and solve. Each x gives one intersection point.",
      body: `<p>For ${M("y = x² − 2x − 3")} and ${M("y = x + 1")}: set them equal, ${M("x² − 3x − 4 = 0")}, so ${M("(x − 4)(x + 1) = 0")}. The points are (4, 5) and (−1, 0).</p>
<p>If a question asks only how many solutions, the discriminant of that quadratic answers it. In Desmos, graph both and count the crossings.</p>`,
      lab: { type: "steps", title: "Solve and transform",
        intro: "Step through each one.",
        sets: [
          { name: "Line and parabola", steps: [
            ["y = x² − 2x − 3 and y = x + 1", "Set the right sides equal."],
            ["x² − 3x − 4 = 0", "Subtract x + 1 from both sides."],
            ["(x − 4)(x + 1) = 0", "x = 4 or x = −1."],
            ["(4, 5) and (−1, 0)", "Put each x into y = x + 1."]] },
          { name: "Shift", steps: [
            ["f(x) = x², g(x) = f(x − 3) + 2", "Inside: − 3 means right 3. Outside: + 2 means up 2."],
            ["g(x) = (x − 3)² + 2", "Vertex moves from (0, 0) to (3, 2)."]] },
          { name: "Reflect", steps: [
            ["f(x) = x², g(x) = −f(x) + 1", "First flip over the x-axis, then move up 1."],
            ["g(x) = −x² + 1", "Opens down, with its maximum at (0, 1)."]] }
        ] }
    },
    {
      id: "transform", title: "Transformations",
      short: "Changes outside f move the graph up or down; changes inside move it left or right, the opposite way to the sign.",
      body: `<div class="ch-table" role="table" aria-label="Transformations">
<div role="row" class="ch-th"><span role="columnheader">Change</span><span role="columnheader">Effect on the graph</span></div>
<div role="row"><span role="cell">${M("f(x) + k")}</span><span role="cell">up k (down if k is negative)</span></div>
<div role="row"><span role="cell">${M("f(x − h)")}</span><span role="cell">right h; ${M("f(x + h)")} moves left h</span></div>
<div role="row"><span role="cell">${M("−f(x)")}</span><span role="cell">flip over the x-axis</span></div>
<div role="row"><span role="cell">${M("f(−x)")}</span><span role="cell">flip over the y-axis</span></div>
<div role="row"><span role="cell">${M("a · f(x)")}</span><span role="cell">vertical stretch by a factor of |a| (a compression if |a| &lt; 1; a negative a also flips the graph)</span></div></div>
<p>Track a key point, like a vertex: if f has vertex (2, −3), then ${M("f(x − 1) + 4")} has vertex (2 + 1, −3 + 4) = (3, 1).</p>`,
      trap: { title: "Trap: inside goes the other way", html: `<p>${M("f(x + 4)")} moves the graph <b>left</b> 4, not right. The input x = −4 now does what x = 0 used to do.</p>` }
    },
    {
      id: "count", title: "Counting intersections",
      short: "A horizontal line y = k meets a parabola twice, once (at the vertex) or not at all.",
      body: `<p>For ${M("f(x) = x² − 4x")}, the minimum is at x = 2, where f(2) = −4. The line y = k meets the graph twice if k > −4, once if k = −4, and never if k < −4.</p>`,
      worked: { title: "Worked example: two parabolas",
        stem: `How many solutions does the system ${M("y = 2x²")} and ${M("y = −x² + 12")} have?`,
        steps: [
          ["Set them equal.", `${M("2x² = −x² + 12")}.`],
          ["Solve.", `${M("3x² = 12")}, so ${M("x² = 4")} and x = 2 or −2.`],
          ["Answer.", "Two solutions: (2, 8) and (−2, 8)."]] }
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
      exp: "A horizontal line touches a parabola once only at the vertex. The vertex is at x = 3, and f(3) = 9 − 18 = −9." }
  ],
  takeaway: "For a system with a curve, set the expressions equal and solve the quadratic (or check its discriminant). For transformations, outside changes move the graph up or down, inside changes move it the opposite way left or right, and a minus sign reflects it."
};
