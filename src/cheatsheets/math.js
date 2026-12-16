// Cheat sheet: Digital SAT Math. Drawn by assets/cheatsheet.js; built by tools/build-pages.js into /study/cheat-sheets/math/.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Digital SAT Math cheat sheet",
  eyebrow: "Study · Cheat sheet",
  other: ["Reading and Writing cheat sheet", "/study/cheat-sheets/reading-writing/"],
  intro: "The rules, shortcuts and traps that come up again and again on SAT Math, on one page. The basic area and volume formulas are given on test day, so this sheet covers what isn't.",
  inShort: [
    "Read what the question asks for before you solve: x, an expression, a constant or a count.",
    "Many hard questions are one rule from this sheet plus careful algebra.",
    "Graph it in Desmos when two things are equal or you need a vertex, zero or crossing point."
  ],
  sections: [
    { id: "algebra", title: "Algebra", area: ["Algebra", "/study/algebra/"], items: [
      ["Slope", `${M("m = (y₂ − y₁) / (x₂ − x₁)")}. Rise over run. Start both differences from the same point.`],
      ["Line forms", `Slope-intercept ${M("y = mx + b")} (b is the y-intercept). Standard ${M("Ax + By = C")} has slope ${M("−A/B")}.`],
      ["Parallel and perpendicular", "Parallel lines have equal slopes. Perpendicular slopes multiply to −1: 2 and −1/2."],
      ["Solution counts", "Different slopes: one solution. Same slope, different intercepts: none. Same line: infinitely many. For one equation, compare the x-coefficients and the constants on each side."],
      ["Meaning in context", "In a model like C = 45h + 60, the coefficient (45) is the rate per unit and the constant (60) is the starting or fixed amount."],
      ["Inequalities", "Flip the sign when you multiply or divide by a negative. A solid line or ≤ includes the boundary; a dashed line or < does not."]
    ] },
    { id: "advanced", title: "Advanced Math", area: ["Advanced Math", "/study/advanced-math/"], items: [
      ["Exponent rules", `${M("aᵐ · aⁿ = aᵐ⁺ⁿ")}, ${M("aᵐ / aⁿ = aᵐ⁻ⁿ")}, ${M("(aᵐ)ⁿ = aᵐⁿ")}, ${M("a⁰ = 1")} and ${M("a⁻ⁿ = 1/aⁿ")} (a ≠ 0), ${M("a^(m/n) = ⁿ√(aᵐ)")}.`],
      ["Special products", `${M("(a + b)² = a² + 2ab + b²")} and ${M("a² − b² = (a + b)(a − b)")}. ${M("(a + b)²")} is never ${M("a² + b²")}.`],
      ["Three quadratic forms", `Standard ${M("ax² + bx + c")}: y-intercept c. Vertex ${M("a(x − h)² + k")}: vertex (h, k). Factored ${M("a(x − r)(x − s)")}: x-intercepts r and s, vertex halfway between them.`],
      ["Vertex shortcut", `The axis of symmetry is ${M("x = −b / (2a)")}. If a > 0 the parabola opens up and the vertex is a minimum.`],
      ["Discriminant", `${M("b² − 4ac")}: positive means 2 real solutions, zero means 1, negative means none. Also counts where a line meets a parabola.`],
      ["Sum and product of roots", `For ${M("ax² + bx + c = 0")}: the roots add to ${M("−b/a")} and multiply to ${M("c/a")}.`],
      ["Exponential models", `Growth ${M("a(1 + r)ᵗ")}, decay ${M("a(1 − r)ᵗ")}. A 20% drop uses 0.8, not 0.2. Doubling every d years: ${M("a · 2^(t/d)")}.`],
      ["Transformations", `${M("f(x − h) + k")} moves the graph right h and up k. ${M("f(x + 3)")} moves it left 3. ${M("−f(x)")} flips it over the x-axis.`],
      ["Radical equations", "Square both sides, then check every answer in the original. Squaring can add a false solution."]
    ] },
    { id: "data", title: "Problem-Solving and Data Analysis", area: ["Problem-Solving and Data Analysis", "/study/problem-solving-and-data-analysis/"], items: [
      ["Percent change", `${M("(new − old) / old × 100")}. Divide by the starting value, not the new one.`],
      ["Percents in a row", "Multiply the factors: up 20% then down 20% is 1.2 × 0.8 = 0.96, a 4% drop overall, not zero."],
      ["Find the original", "If a price after a 25% discount is $60, the original is 60 ÷ 0.75 = $80, not 60 × 1.25."],
      ["Units", "Write units on every number and multiply by fractions equal to 1, such as (60 min / 1 h), until the units you don't want cancel."],
      ["Mean, median, range", "An outlier pulls the mean toward it but barely moves the median. Range and standard deviation measure spread."],
      ["Standard deviation", "Data bunched near the center has a small standard deviation; spread-out data has a large one. Adding the same number to every value does not change it."],
      ["Probability", "Favorable ÷ total. In a two-way table, read the condition first: \"of those who…\" means divide by that row or column total, not the grand total."],
      ["Samples and studies", "Results from a random sample apply only to the group it was drawn from. Only random assignment to groups supports cause and effect. A larger sample gives a smaller margin of error."],
      ["Scatterplots", "The slope of the line of best fit is the predicted change in y per 1 unit of x. A residual is actual minus predicted."]
    ] },
    { id: "geometry", title: "Geometry and Trigonometry", area: ["Geometry and Trigonometry", "/study/geometry-and-trigonometry/"], items: [
      ["Angles and parallel lines", "Vertical angles are equal. Angles on a line add to 180°. With parallel lines, corresponding and alternate interior angles are equal; same-side interior angles add to 180°."],
      ["Triangles", "Angles add to 180°. An exterior angle equals the sum of the two far interior angles. Equal sides face equal angles."],
      ["Similar figures", "If lengths scale by k, areas scale by k² and volumes by k³."],
      ["Right triangles", "Watch for 3-4-5, 5-12-13, 8-15-17 and their multiples. 45-45-90 sides are s, s, s√2; 30-60-90 sides are x, x√3, 2x (these two are on the reference sheet)."],
      ["SOH-CAH-TOA", `sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent. For complementary angles, ${M("sin x° = cos(90° − x°)")}.`],
      ["Circles", `Equation ${M("(x − h)² + (y − k)² = r²")}: center (h, k), radius r. If it is expanded, complete the square in x and in y.`],
      ["Arcs and sectors", "Arc length and sector area are the same fraction of the circle as the central angle is of 360° (or 2π radians)."],
      ["Radians", "Degrees × π/180 = radians. 180° = π, 90° = π/2."],
      ["Tangent lines", "A tangent meets the radius at a right angle, which often makes a right triangle you can use."]
    ] },
    { id: "desmos", title: "Desmos moves", area: ["Desmos guide", "/strategies/desmos/"], items: [
      ["Solve any equation", "Type the left side as y = … and the right side as y = …; the x-value where they cross is the answer."],
      ["Systems", "Type both equations as written and click the crossing point."],
      ["Vertex, zeros, intercepts", "Type the function and click the curve: Desmos marks these points."],
      ["\"For what value of k\"", "Type the equation with k and add the slider. Drag it until the graph does what the question says."],
      ["Data and models", `Put the data in a table, then type ${M("y₁ ~ mx₁ + b")} (or ${M("y₁ ~ ab^x₁")}) to fit a line or an exponential.`],
      ["When to skip it", "One-step or two-step equations, and questions about what a number means in context. Typing is slower than thinking."]
    ] },
    { id: "traps", title: "Traps to watch for", items: [
      ["Answering the wrong thing", "The question asks for 2x − 3, the total, or the other quantity, and a choice shows x."],
      ["Lost negative signs", "Distribute a minus to every term in the parentheses: −(x − 4) = −x + 4."],
      ["Percent of the wrong base", "Percent change divides by the original. Undoing a percent means dividing, not reversing the percent."],
      ["Units that don't match", "Minutes and hours, centimeters and meters, square units versus units."],
      ["Extra solutions", "After squaring or clearing denominators, check each answer in the original equation."],
      ["Student-produced answers", "Enter a fraction or a decimal, not a mixed number. A negative answer is allowed; a percent sign or units are not."]
    ] }
  ]
};
