// Chapter: Quadratic forms (Math, Unit 2: Advanced Math, chapter 4). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Quadratic forms: standard, vertex and factored",
  unit: "Math · Unit 2: Advanced Math · Chapter 4",
  minutes: 14,
  lesson: "nonlinear-functions",
  next: ["quadratic-formula-and-discriminant", "The quadratic formula and the discriminant"],
  intro: "The same parabola can be written three ways, and each one shows a different feature at a glance. Knowing which form answers which question is one of the biggest time-savers on SAT Math.",
  inShort: [
    "Standard form ax² + bx + c shows the y-intercept, c.",
    "Vertex form a(x − h)² + k shows the vertex (h, k), the maximum or minimum.",
    "Factored form a(x − r)(x − s) shows the x-intercepts r and s. The vertex is halfway between them."
  ],
  keys: [
    { big: "c", t: "Standard", d: "y-intercept. Axis of symmetry at x = −b/(2a)." },
    { big: "(h, k)", t: "Vertex", d: "Watch the sign: (x − 3) means h = 3." },
    { big: "r, s", t: "Factored", d: "x-intercepts. Vertex x = (r + s)/2." }
  ],
  sections: [
    {
      id: "three", title: "What each form shows",
      short: "Pick the form that displays what the question asks for.",
      body: `<div class="ch-table" role="table" aria-label="Quadratic forms">
<div role="row" class="ch-th"><span role="columnheader">Form</span><span role="columnheader">Shows directly</span><span role="columnheader">Example</span></div>
<div role="row"><span role="cell">Standard ${M("ax² + bx + c")}</span><span role="cell">y-intercept c</span><span role="cell">${M("x² − 6x + 5")}: crosses the y-axis at 5</span></div>
<div role="row"><span role="cell">Vertex ${M("a(x − h)² + k")}</span><span role="cell">vertex (h, k), min or max k</span><span role="cell">${M("(x − 3)² − 4")}: vertex (3, −4)</span></div>
<div role="row"><span role="cell">Factored ${M("a(x − r)(x − s)")}</span><span role="cell">x-intercepts r, s</span><span role="cell">${M("(x − 1)(x − 5)")}: crosses at 1 and 5</span></div></div>
<p>All three examples are the same parabola. In every form, <b>a</b> tells the direction: positive opens up (the vertex is a minimum), negative opens down (a maximum).</p>`,
      trap: { title: "Trap: the sign of h", html: `<p>${M("(x + 2)² − 9")} is ${M("(x − (−2))² − 9")}, so the vertex is ${M("(−2, −9)")}, not ${M("(2, −9)")}. The k keeps its sign.</p>` }
    },
    {
      id: "convert", title: "Switching forms",
      short: "Complete the square to get vertex form, expand to get standard form, factor to get the intercepts.",
      body: `<p><b>Completing the square:</b> for ${M("x² + bx")}, add and subtract ${M("(b/2)²")}. For ${M("x² − 6x + 5")}: ${M("(x² − 6x + 9) − 9 + 5 = (x − 3)² − 4")}.</p>
<p><b>From factored form:</b> the vertex's x is the average of the zeros; put it back in to get the y.</p>`,
      lab: { type: "steps", title: "Change the form",
        intro: "Step through each conversion.",
        sets: [
          { name: "To vertex form", steps: [
            ["x² − 6x + 5", "Half of −6 is −3, and (−3)² = 9."],
            ["(x² − 6x + 9) − 9 + 5", "Add 9 and subtract 9, so nothing changes."],
            ["(x − 3)² − 4", "Vertex (3, −4)."]] },
          { name: "From factored", steps: [
            ["3(x + 1)(x − 5)", "The zeros are −1 and 5."],
            ["x = (−1 + 5) / 2 = 2", "The vertex is halfway between the zeros."],
            ["3(2 + 1)(2 − 5) = 3(3)(−3) = −27", "Put x = 2 back in."],
            ["Vertex (2, −27)", "a = 3 is positive, so this is a minimum."]] },
          { name: "To standard", steps: [
            ["2(x − 1)² + 3", "Expand the square first."],
            ["2(x² − 2x + 1) + 3", "(x − 1)² = x² − 2x + 1."],
            ["2x² − 4x + 5", "Distribute the 2, then add 3. y-intercept 5."]] }
        ] }
    },
    {
      id: "vertex", title: "Finding a maximum or minimum",
      short: "In standard form, the vertex is at x = −b/(2a). Put that x back in for the max or min value.",
      body: `<p>For ${M("f(x) = −2x² + 12x − 7")}, ${M("x = −12 / (2 · −2) = 3")}, and ${M("f(3) = −18 + 36 − 7 = 11")}. Since a is negative, 11 is the maximum.</p>
<p>In word problems, the vertex often answers \"highest point\", \"greatest profit\" or \"least cost\". The x-intercepts answer \"when does it hit the ground\" or \"break-even\".</p>`,
      worked: { title: "Worked example: which form?",
        stem: `${M("h(x) = x² + 10x + 21")}. Which equivalent form shows the minimum value of h as a constant?`,
        steps: [
          ["A minimum value is the k of vertex form.", "So complete the square."],
          ["Half of 10 is 5.", `${M("(x² + 10x + 25) − 25 + 21")}.`],
          ["Answer.", `${M("(x + 5)² − 4")}: the minimum value is −4. (The factored form ${M("(x + 3)(x + 7)")} is also equivalent but shows the zeros.)`]] }
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the vertex of the graph of ${M("f(x) = (x + 4)² − 6")}?`, choices: ["(−4, −6)", "(4, −6)", "(−4, 6)", "(4, 6)"], answer: 0,
      why: ["(x + 4) = (x − (−4)), so h = −4, and k = −6.", "This flips the sign of h.", "This flips the sign of k.", "This flips both signs."] },
    { lvl: "Easy", stem: `What are the x-intercepts of the graph of ${M("g(x) = (x − 3)(x + 8)")}?`, choices: ["(3, 0) and (−8, 0)", "(−3, 0) and (8, 0)", "(0, 3) and (0, −8)", "(0, −24) only"], answer: 0,
      why: ["Each factor is 0 at x = 3 and x = −8.", "This flips both signs.", "These are on the y-axis; x-intercepts have y = 0.", "(0, −24) is the y-intercept."] },
    { lvl: "Medium", stem: `What is the y-coordinate of the y-intercept of ${M("y = 2(x − 4)² − 5")}?`, num: 27,
      exp: "Put x = 0: 2(−4)² − 5 = 2(16) − 5 = 27." },
    { lvl: "Medium", stem: "A parabola crosses the x-axis at x = −4 and x = 10. What is the x-coordinate of its vertex?", num: 3,
      exp: "The vertex is halfway between the zeros: (−4 + 10) / 2 = 3." },
    { lvl: "Medium", stem: `${M("p(x) = x² − 8x + 12")}. Which equivalent form shows the x-coordinates of the x-intercepts of the graph as constants?`, choices: [`${M("(x − 2)(x − 6)")}`, `${M("(x − 4)² − 4")}`, `${M("x(x − 8) + 12")}`, `${M("(x + 2)(x + 6)")}`], answer: 0,
      why: ["Factored form shows the zeros 2 and 6.", "This vertex form is equivalent but shows the vertex (4, −4).", "This is equivalent but shows neither the zeros nor the vertex.", "This gives x² + 8x + 12, a different function."] },
    { lvl: "Hard", stem: `What is the maximum value of ${M("f(x) = −2x² + 16x − 9")}?`, num: 23,
      exp: "x = −16 / (2 · −2) = 4. f(4) = −32 + 64 − 9 = 23." }
  ],
  takeaway: "Standard form shows the y-intercept, vertex form shows the max or min, and factored form shows the zeros. Convert by completing the square, expanding or factoring, and use x = −b/(2a) or the midpoint of the zeros to find the vertex."
};
