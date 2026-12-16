// Checkpoint: Advanced Math. Drawn by assets/checkpoint.js; built by tools/build-pages.js into /study/checkpoints/advanced-math/.
// All questions are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Advanced Math checkpoint",
  eyebrow: "Math · Unit 2 · Checkpoint",
  intro: "Twelve questions on equivalent expressions, nonlinear equations and nonlinear functions, from easy to hard. Find out which Advanced Math skills are ready for test day.",
  minutes: 20,
  skills: [["equivalent-expressions", "Equivalent expressions"], ["nonlinear-equations-and-systems", "Nonlinear equations and systems"], ["nonlinear-functions", "Nonlinear functions"]],
  items: [
    { skill: "equivalent-expressions", lvl: "Easy", stem: `Which expression is equivalent to ${M("(x + 5)²")}?`, choices: [`${M("x² + 10x + 25")}`, `${M("x² + 25")}`, `${M("x² + 5x + 25")}`, `${M("x² + 10x + 10")}`], answer: 0,
      why: ["(x + 5)(x + 5) = x² + 5x + 5x + 25.", "This squares each term and misses the middle term 2 · 5 · x.", "The middle term is 2 · 5x = 10x, not 5x.", "The last term is 5 · 5 = 25, not 5 + 5."] },
    { skill: "nonlinear-functions", lvl: "Easy", stem: `If ${M("f(x) = 2x² − 3")}, what is the value of ${M("f(−3)")}?`, num: 15,
      exp: "f(−3) = 2(−3)² − 3 = 2(9) − 3 = 15." },
    { skill: "nonlinear-equations-and-systems", lvl: "Easy", stem: `What is the larger solution to ${M("x² − 9x + 20 = 0")}?`, num: 5,
      exp: "Find two numbers that multiply to 20 and add to −9: −4 and −5. So (x − 4)(x − 5) = 0, and the solutions are 4 and 5." },
    { skill: "equivalent-expressions", lvl: "Easy", stem: `Which expression is equivalent to ${M("3x(2x − 4) − x²")}?`, choices: [`${M("5x² − 12x")}`, `${M("5x² − 4x")}`, `${M("6x² − 13x")}`, `${M("7x² − 12x")}`], answer: 0,
      why: ["3x(2x − 4) = 6x² − 12x, and 6x² − x² = 5x².", "This multiplies −4 by x instead of 3x.", "This treats x² as if it were x.", "This adds x² instead of subtracting it."] },
    { skill: "nonlinear-functions", lvl: "Medium", stem: `The population of a town ${M("t")} years after 2020 is modeled by ${M("P(t) = 12,000(1.03)ᵗ")}. Which statement best describes the model?`, choices: ["The population grows by 3% each year.", "The population grows by 1.03 people each year.", "The population grows by 103% each year.", "The population grows by 360 people each year."], answer: 0,
      why: ["A factor of 1.03 means each year's population is 103% of the year before: a 3% increase.", "1.03 is a multiplier, not a number of people.", "Growing by 103% would double the population each year (a factor of 2.03).", "360 is 3% of 12,000, the first year's increase only. The yearly increase grows over time."] },
    { skill: "nonlinear-functions", lvl: "Medium", stem: `What is the minimum value of ${M("f(x) = (x − 4)² + 7")}?`, choices: ["7", "4", "−4", "23"], answer: 0,
      why: ["A square is never negative, so the smallest value is 0 + 7 = 7, when x = 4.", "4 is the x-value where the minimum happens, not the minimum value.", "The vertex is at x = 4, not −4.", "23 is f(0), the y-intercept."] },
    { skill: "equivalent-expressions", lvl: "Medium", stem: `For ${M("x ≠ 4")}, which expression is equivalent to ${M("(x² − 16) / (x − 4)")}?`, choices: [`${M("x + 4")}`, `${M("x − 4")}`, `${M("x² − 4")}`, `${M("x − 12")}`], answer: 0,
      why: ["x² − 16 = (x + 4)(x − 4), and the (x − 4) cancels.", "This uses the wrong factor.", "This divides only the 16 by 4.", "This splits the fraction term by term: x² ÷ x = x, then subtracts the constants, −16 − (−4) = −12, instead of factoring."] },
    { skill: "nonlinear-equations-and-systems", lvl: "Medium", stem: `What value of ${M("x")} satisfies ${M("√(2x + 7) = x + 2")}?`, num: 1,
      exp: "Square both sides: 2x + 7 = x² + 4x + 4, so x² + 2x − 3 = 0 and (x + 3)(x − 1) = 0. Check: x = 1 gives √9 = 3 ✓. x = −3 gives √1 = 1 but −3 + 2 = −1 ✗, so it is not a solution." },
    { skill: "nonlinear-equations-and-systems", lvl: "Medium", stem: `How many solutions does the system ${M("y = x² + 3")} and ${M("y = 2x")} have?`, choices: ["0", "1", "2", "Infinitely many"], answer: 0,
      why: ["Set them equal: x² − 2x + 3 = 0. The discriminant is 4 − 12 = −8, which is negative, so the line never meets the parabola.", "One solution needs a discriminant of exactly 0.", "Two solutions need a positive discriminant.", "A line and a parabola can never share infinitely many points."] },
    { skill: "nonlinear-equations-and-systems", lvl: "Hard", stem: `In the equation ${M("x² + kx + 16 = 0")}, ${M("k")} is a positive constant. The equation has exactly one real solution. What is the value of ${M("k")}?`, num: 8,
      exp: "Exactly one solution means the discriminant is 0: k² − 4(1)(16) = 0, so k² = 64 and k = 8 (k is positive). The equation is (x + 4)² = 0." },
    { skill: "equivalent-expressions", lvl: "Hard", stem: `If ${M("4ˣ · 2ˣ⁺³ = 2¹⁵")}, what is the value of ${M("x")}?`, num: 4,
      exp: "Write 4ˣ as 2²ˣ. Then 2²ˣ · 2ˣ⁺³ = 2³ˣ⁺³, so 3x + 3 = 15 and x = 4." },
    { skill: "nonlinear-functions", lvl: "Hard", stem: `The function ${M("f(x) = a(x − 2)(x + 6)")}, where ${M("a")} is a constant, has a y-intercept of 24. What is the maximum value of ${M("f")}?`, choices: ["32", "24", "−16", "−2"], answer: 0,
      why: ["f(0) = a(−2)(6) = −12a = 24, so a = −2. The vertex is halfway between the zeros 2 and −6, at x = −2, and f(−2) = −2(−4)(4) = 32.", "24 is the y-intercept, but the vertex is higher.", "This uses a = 1, which opens up and has no maximum.", "−2 is where the maximum happens, not its value."] }
  ]
};
