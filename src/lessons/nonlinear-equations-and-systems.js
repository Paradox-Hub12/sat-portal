// Lesson: Nonlinear equations and systems (Advanced Math). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Nonlinear equations and systems",
  intro: "Quadratic, radical and absolute value equations can have two solutions, one, or none. Learn to solve by factoring, square roots and the quadratic formula, use the discriminant to count solutions, check for extra answers, and solve a line and a curve together.",
  hook: { stem: `What is the sum of the solutions to ${M("x² − 5x = 14")}?`,
    choices: ["5", "9", "−5", "14"], answer: 0,
    why: ["Move 14 over: x² − 5x − 14 = 0, which factors as (x − 7)(x + 2). The solutions are 7 and −2, and 7 + (−2) = 5.", "This adds 7 and 2, but the second solution is −2.", "The sign is flipped. The solutions are 7 and −2.", "14 is the constant, not a solution or a sum. Set the equation equal to 0 first."] },
  basics: [
    { title: "Set it to zero, then factor",
      html: "<p>A <b>quadratic equation</b> has an x² term. The main move: get everything on one side so it equals <b>0</b>, then factor.</p><p>Why zero? If two numbers multiply to 0, at least one of them is 0 (the <b>zero product rule</b>). So " + M("(x − 7)(x + 2) = 0") + " means x − 7 = 0 or x + 2 = 0: x = 7 or x = −2.</p><p>A quadratic can have two solutions, one, or none. Never divide both sides by x; you'd lose the solution x = 0.</p>",
      visual: '<div class="ls-vis"><div class="ls-flow"><span>x² − 5x = 14</span></div><div class="ls-flow"><span class="ls-arr">− 14 ↓</span></div><div class="ls-flow"><span>x² − 5x − 14 = 0</span></div><div class="ls-flow"><span class="ls-arr">factor ↓</span></div><div class="ls-flow"><span class="a">(x − 7)(x + 2) = 0</span></div><div class="ls-flow"><span class="g">x = 7</span><span class="g">x = −2</span></div></div>',
      check: { stem: `What are the solutions of ${M("(x − 4)(2x + 6) = 0")}?`, choices: ["4 and −3", "−4 and 3", "4 and −6", "−4 and 6"], answer: 0,
        why: ["x − 4 = 0 gives 4. 2x + 6 = 0 gives 2x = −6, so x = −3.", "Each sign is flipped. Set each factor equal to 0.", "2x + 6 = 0 gives x = −3, not −6. Divide by 2.", "Both signs are off, and 6 must be divided by 2."] } },
    { title: "Square roots: don't forget ±",
      html: "<p>If the equation is just something squared equals a number, take the square root of both sides, and remember <b>both signs</b>.</p><p>" + M("x² = 49") + " gives " + M("x = 7 or x = −7") + ". " + M("(x − 3)² = 16") + " gives " + M("x − 3 = 4 or x − 3 = −4") + ", so x = 7 or x = −1.</p><p>If a square equals a negative number, there is <b>no real solution</b>: no real number squared is negative.</p>",
      check: { stem: `Which is a solution of ${M("(x + 2)² = 25")}?`, choices: ["−7", "7", "23", "−3"], answer: 0,
        why: ["x + 2 = −5 gives x = −7. (The other solution is x = 3.)", "x + 2 = 5 gives 3, not 7. Subtract 2 after taking the root.", "This subtracts 2 from 25 and skips the square root. Take the root first: x + 2 = ±5.", "x + 2 = −5 gives −7, not −3."] } },
    { title: "The quadratic formula and the discriminant",
      html: "<p>For " + M("ax² + bx + c = 0") + ", when factoring is hard, use:</p><p class=\"ls-big\">x = (−b ± √(b² − 4ac)) ÷ 2a</p><p>The part under the root, " + M("b² − 4ac") + ", is the <b>discriminant</b>. It counts the solutions without solving:</p><ul><li>positive → <b>two</b> real solutions</li><li>zero → <b>one</b> real solution</li><li>negative → <b>no</b> real solutions</li></ul><p>On a graph, the solutions are where the parabola crosses the x-axis.</p>",
      visual: { scene: "parabola", alt: "A parabola and its x-intercepts", start: { a: 1, h: 0, k: -2 } },
      check: { stem: `How many real solutions does ${M("x² + 6x + 10 = 0")} have?`, choices: ["0", "1", "2", "Infinitely many"], answer: 0,
        why: ["b² − 4ac = 36 − 40 = −4, which is negative.", "One solution needs the discriminant to equal 0 exactly.", "Two solutions need a positive discriminant, but it's −4.", "A quadratic (not all zero) never has infinitely many solutions."] } },
    { title: "Radical, fraction and absolute value equations: check your answers",
      html: "<p>To solve " + M("√(x + 6) = x") + ", square both sides: x + 6 = x². Squaring can create <b>extraneous</b> (fake) solutions, so plug each answer back into the <b>original</b> equation.</p><p>Here x = 3 or x = −2. Check −2: √4 = 2, but the right side is −2. ✗ So only x = 3 works.</p><p>Same idea for equations with x in a denominator (an answer can't make a denominator 0) and for absolute value (" + M("|x − 1| = 4") + " means x − 1 = 4 or x − 1 = −4).</p>",
      check: { stem: `What are the solutions of ${M("|x − 1| = 4")}?`, choices: ["5 and −3", "5 only", "3 and −5", "4 and −4"], answer: 0,
        why: ["x − 1 = 4 gives 5, and x − 1 = −4 gives −3.", "Absolute value is 4 when the inside is 4 or −4. Don't forget −3.", "Signs are flipped. Check: |3 − 1| = 2, not 4.", "Those are the values of x − 1, not of x."] } },
    { title: "A line and a curve together",
      html: "<p>To solve a system like " + M("y = x²") + " and " + M("y = x + 6") + ", set the two expressions for y equal (substitution): " + M("x² = x + 6") + ". Then solve the quadratic: x² − x − 6 = 0, so x = 3 or x = −2.</p><p>Each x gives a point: (3, 9) and (−2, 4). Graphically, these are where the line meets the parabola: 2 points, 1 point (the line just touches), or none.</p>",
      check: { stem: `The system ${M("y = x² + 1")} and ${M("y = 2x")} has how many solutions?`, choices: ["Exactly one", "None", "Exactly two", "Infinitely many"], answer: 0,
        why: ["x² + 1 = 2x gives x² − 2x + 1 = 0, which is (x − 1)² = 0. One solution: (1, 2). The line touches the curve.", "Check the discriminant: 4 − 4 = 0, so there is exactly one.", "The discriminant is 0, not positive.", "A line and a parabola can meet at most twice."] } }
  ],
  glossary: [
    ["Quadratic equation", "An equation with an x² term, like ax² + bx + c = 0."], ["Zero product rule", "If A × B = 0, then A = 0 or B = 0."],
    ["Root / solution / zero", "A value of x that makes the equation true; where the graph crosses the x-axis."], ["Quadratic formula", "x = (−b ± √(b² − 4ac)) ÷ 2a."],
    ["Discriminant", "b² − 4ac. Positive: 2 real solutions; zero: 1; negative: none."], ["Extraneous solution", "An answer from your algebra that doesn't work in the original equation."],
    ["Absolute value", "Distance from 0, always non-negative: |−4| = 4."], ["Nonlinear system", "A system where at least one equation isn't a line, like a parabola and a line."]
  ],
  practice: { type: "explore", label: "Roots", title: "Practice: count the solutions", scene: "parabola", alt: "Graph of your parabola", start: { a: 1, h: 0, k: 2 },
    intro: "<p>The solutions of " + M("a(x − h)² + k = 0") + " are where this parabola crosses the x-axis. Move the sliders to make each challenge happen.</p>",
    targets: [{ want: { n: 2 }, txt: "Make the equation have two solutions: the parabola crosses the x-axis twice." },
      { want: { n: 1 }, txt: "Now exactly one solution: the parabola just touches the x-axis." },
      { want: { n: 0 }, txt: "Now no real solutions: the parabola never reaches the x-axis." }],
    done: "Two, one or none: the discriminant tells you which without drawing anything." },
  worked: { stem: `Which point is a solution to the system ${M("y = x² − 4x + 1")} and ${M("y = 2x − 8")}?`,
    choices: [M("(3, −2)"), M("(−3, −14)"), M("(3, 2)"), M("(1, −6)")], answer: 0,
    steps: [["Set the y-expressions equal.", M("x² − 4x + 1 = 2x − 8")],
      ["Move everything to one side.", M("x² − 6x + 9 = 0")],
      ["Factor.", M("(x − 3)² = 0") + ", so x = 3 is the only solution. (Discriminant: 36 − 36 = 0.)"],
      ["Find y.", "Use the line: y = 2(3) − 8 = −2. The point is (3, −2).", "reveal"],
      ["Check, and why the others fail.", "On the parabola: 9 − 12 + 1 = −2 ✓. (−3, −14) is on the line but not the parabola. (3, 2) has the wrong sign for y. (1, −6) is on the line, but the parabola gives −2 at x = 1.", "eliminate"]] },
  yourTurnIntro: "Your turn: the quadratic formula, then a radical equation.",
  yourTurn: [
    { type: "fill", stem: `Solve ${M("2x² + 3x − 5 = 0")} with the quadratic formula (a = 2, b = 3, c = −5).`,
      rows: [{ pre: "Discriminant b² − 4ac =", label: "Discriminant", answer: 49, hint: "9 − 4(2)(−5) = 9 + 40.", ok: "49, a perfect square, so the roots are rational." },
        { pre: "Larger solution: (−3 + 7) ÷ 4 =", label: "Larger solution", answer: 1, hint: "−3 + 7 = 4, then divide by 2a = 4.", ok: "x = 1." },
        { pre: "Smaller solution: (−3 − 7) ÷ 4 =", label: "Smaller solution", answer: [-2.5, "-5/2"], hint: "−3 − 7 = −10, then divide by 4.", ok: "x = −2.5. Check: 2(6.25) − 7.5 − 5 = 0 ✓" }],
      done: "x = 1 or x = −5/2." },
    { type: "mc", stem: "Now one that needs checking.", q: { stem: `What are all the solutions of ${M("√(x + 6) = x")}?`,
      choices: ["3 only", "−2 and 3", "−2 only", "No solution"], answer: 0,
      why: ["Squaring gives x² − x − 6 = 0, so x = 3 or x = −2. Check −2: √4 = 2 ≠ −2. Only 3 works.", "−2 comes from squaring but fails the check: √4 is 2, not −2.", "−2 is the extraneous one. 3 works: √9 = 3.", "x = 3 works: √(3 + 6) = 3."] } }
  ],
  checks: [
    { stem: `What is the positive solution of ${M("x² + 2x − 24 = 0")}?`, choices: ["4", "6", "24", "12"], answer: 0,
      why: ["(x + 6)(x − 4) = 0, so x = −6 or x = 4.", "6 appears in the factor x + 6, which gives x = −6.", "24 is the constant term, not a solution.", "12 × 2 = 24, but 12 and −2 add to 10, not 2."] },
    { stem: `For what value of ${M("k")} does ${M("x² − 8x + k = 0")} have exactly one real solution?`, choices: ["16", "8", "64", "4"], answer: 0,
      why: ["One solution means b² − 4ac = 0: 64 − 4k = 0, so k = 16. Then (x − 4)² = 0.", "k = 8 gives a discriminant of 32, which is positive: two solutions.", "64 is b², not k. Set 64 − 4k = 0.", "4 is the repeated solution x, not k."] },
    { stem: `How many solutions does the system ${M("y = x² − 3")} and ${M("y = −4")} have?`, choices: ["None", "One", "Two", "Infinitely many"], answer: 0,
      why: ["x² − 3 = −4 gives x² = −1. No real number squared is negative. The parabola's lowest point is y = −3, above y = −4.", "One solution would need the line to touch the vertex at y = −3.", "Two would need the line above the vertex, like y = 1.", "A line and a parabola meet at most twice."] }
  ],
  drill: [
    { skill: "Square roots", lvl: "Easy", stem: `If ${M("x² = 81")} and ${M("x > 0")}, what is the value of ${M("x")}?`, answer: 9, exp: "The positive square root of 81 is 9." },
    { skill: "Factoring", lvl: "Easy", stem: `What are the solutions of ${M("x² − 7x + 12 = 0")}?`, choices: ["3 and 4", "−3 and −4", "2 and 6", "−2 and −6"], answer: 0, exp: "(x − 3)(x − 4) = 0. 3 × 4 = 12 and 3 + 4 = 7. (2 and 6 multiply to 12 but add to 8.)" },
    { skill: "Radical", lvl: "Easy", stem: `If ${M("√(2x) = 6")}, what is the value of ${M("x")}?`, choices: ["18", "3", "72", "6"], answer: 0, exp: "Square both sides: 2x = 36, so x = 18. Check: √36 = 6 ✓" },
    { skill: "Factoring", lvl: "Medium", stem: `What is the positive solution of ${M("3x² − 12x = 0")}?`, answer: 4, exp: "Factor out 3x: 3x(x − 4) = 0, so x = 0 or x = 4." },
    { skill: "Line and parabola", lvl: "Medium", stem: `The system ${M("y = x²")} and ${M("y = x + 6")} has two solutions. What are their x-coordinates?`, choices: ["3 and −2", "−3 and 2", "6 and −1", "2 and 3"], answer: 0, exp: "x² = x + 6, so x² − x − 6 = 0 and (x − 3)(x + 2) = 0." },
    { skill: "Discriminant", lvl: "Medium", stem: `In the equation ${M("x² + kx + 9 = 0")}, ${M("k")} is a positive constant. If the equation has exactly one real solution, what is ${M("k")}?`, choices: ["6", "3", "9", "18"], answer: 0, exp: "k² − 4(1)(9) = 0, so k² = 36 and k = 6 (positive). Then (x + 3)² = 0." },
    { skill: "Fractions", lvl: "Medium", stem: `What is the positive solution of ${M("6/x = (x − 1)/2")}?`, answer: 4, exp: "Cross-multiply: 12 = x² − x, so x² − x − 12 = 0 and (x − 4)(x + 3) = 0. The positive solution is 4." },
    { skill: "Quadratic formula", lvl: "Hard", stem: `What are the solutions of ${M("2x² − 4x − 3 = 0")}?`, choices: [M("1 ± (√10)/2"), M("2 ± √10"), M("1 ± √10"), M("−1 ± (√10)/2")], answer: 0, exp: "x = (4 ± √(16 + 24)) ÷ 4 = (4 ± √40) ÷ 4 = (4 ± 2√10) ÷ 4 = 1 ± (√10)/2." },
    { skill: "Discriminant", lvl: "Hard", stem: `In the xy-plane, the line ${M("y = 3x + c")} and the parabola ${M("y = x² + 5")} meet at exactly one point. What is the value of ${M("c")}?`, answer: ["11/4", 2.75], exp: "x² + 5 = 3x + c gives x² − 3x + (5 − c) = 0. One point means 9 − 4(5 − c) = 0, so 4c = 11 and c = 11/4." },
    { skill: "Absolute value", lvl: "Hard", stem: `What are all the solutions of ${M("|x − 3| = 2x")}?`, choices: ["1 only", "−3 and 1", "−3 only", "3 only"], answer: 0, exp: "Case 1: x − 3 = 2x gives x = −3, but then 2x = −6, and an absolute value can't be negative, so it fails. Case 2: x − 3 = −2x gives x = 1, and |−2| = 2 ✓." }
  ],
  takeaway: "Set the equation to 0 and factor, or use the quadratic formula. The discriminant b² − 4ac counts the solutions. After squaring, or with absolute values and fractions, check every answer in the original equation.",
  sheet: "<b>Nonlinear equations:</b> set = 0, factor (zero product rule). x² = k → ±√k. Discriminant b² − 4ac: + two, 0 one, − none. Line and curve: set equal. Check answers after squaring."
};
