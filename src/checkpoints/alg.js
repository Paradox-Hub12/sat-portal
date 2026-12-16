// Checkpoint: Algebra. Drawn by assets/checkpoint.js; built by tools/build-pages.js into /study/checkpoints/algebra/.
// All questions are original to this site. `answer` is the index of the right choice as written; choices are reshuffled on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Algebra checkpoint",
  eyebrow: "Math · Unit 1 · Checkpoint",
  intro: "Twelve questions that mix every Algebra skill, from easy to hard. Use it after the lessons or chapters to see which skills are solid and which need another look.",
  minutes: 18,
  skills: [["linear-equations-one-variable", "Linear equations in one variable"], ["linear-equations-two-variables", "Linear equations in two variables"], ["linear-functions", "Linear functions"], ["systems-of-linear-equations", "Systems of linear equations"], ["linear-inequalities", "Linear inequalities"]],
  items: [
    { skill: "linear-equations-one-variable", lvl: "Easy", stem: `If ${M("9x − 5 = 4x + 30")}, what is the value of ${M("x")}?`, num: 7,
      exp: "Subtract 4x from both sides: 5x − 5 = 30. Add 5: 5x = 35. Divide by 5: x = 7." },
    { skill: "linear-functions", lvl: "Easy", stem: `The function ${M("f")} is defined by ${M("f(x) = 5x − 3")}. What is the value of ${M("f(4)")}?`, choices: ["17", "8", "23", "7/5"], answer: 0,
      why: ["f(4) = 5(4) − 3 = 20 − 3 = 17.", "This adds 5 and 3 to the 4 instead of multiplying.", "This adds 3 instead of subtracting it.", "This solves 5x − 3 = 4 for x instead of putting 4 in for x."] },
    { skill: "linear-equations-two-variables", lvl: "Easy", stem: `A club spends exactly $24 on ${M("n")} notebooks that cost $3 each and ${M("p")} pens that cost $2 each. Which equation shows this?`, choices: [`${M("3n + 2p = 24")}`, `${M("2n + 3p = 24")}`, `${M("5(n + p) = 24")}`, `${M("n + p = 24")}`], answer: 0,
      why: ["Notebooks cost 3n, pens cost 2p, and together they cost 24.", "This swaps the prices of notebooks and pens.", "This charges $5 for every item.", "This counts items, not dollars."] },
    { skill: "linear-inequalities", lvl: "Easy", stem: `Which value of ${M("x")} is a solution to ${M("4 − 2x > 10")}?`, choices: ["−4", "−3", "0", "5"], answer: 0,
      why: ["−2x > 6, and dividing by −2 flips the sign: x < −3. Only −4 is less than −3.", "x must be less than −3, and −3 is not less than itself: 4 + 6 = 10, which is not greater than 10.", "4 − 0 = 4, which is not greater than 10.", "This forgets to flip the inequality when dividing by −2."] },
    { skill: "systems-of-linear-equations", lvl: "Medium", stem: `If ${M("x + y = 11")} and ${M("3x − y = 17")}, what is the value of ${M("y")}?`, num: 4,
      exp: "Add the equations: 4x = 28, so x = 7. Then 7 + y = 11, so y = 4." },
    { skill: "linear-functions", lvl: "Medium", stem: `A line passes through the points ${M("(2, 5)")} and ${M("(6, 17)")}. What is the y-intercept of the line?`, choices: ["−1", "3", "5", "1"], answer: 0,
      why: ["The slope is (17 − 5)/(6 − 2) = 3. Then 5 = 3(2) + b, so b = −1.", "3 is the slope, not the y-intercept.", "5 is the y-value at x = 2, not at x = 0.", "This adds the 6 to 5 instead of subtracting: b = 6 − 5."] },
    { skill: "linear-functions", lvl: "Medium", stem: `A plumber's total charge, in dollars, for a job that takes ${M("h")} hours is ${M("F = 85 + 60h")}. What does 60 represent?`, choices: ["The charge for each hour of work", "A fixed charge for every job", "The total charge for a 1-hour job", "The number of hours the job takes"], answer: 0,
      why: ["60 is multiplied by the hours, so it is the cost per hour.", "The fixed charge is 85, the part that doesn't depend on h.", "A 1-hour job costs 85 + 60 = 145.", "The hours are h, not 60."] },
    { skill: "linear-equations-two-variables", lvl: "Medium", stem: `What is the x-intercept of the graph of ${M("4x + 5y = 40")}? Give the x-coordinate.`, num: 10,
      exp: "At the x-intercept, y = 0. So 4x = 40 and x = 10. The point is (10, 0)." },
    { skill: "linear-inequalities", lvl: "Medium", stem: "A delivery van can carry at most 1,200 pounds. The driver weighs 180 pounds, and each box weighs 45 pounds. What is the greatest number of boxes the van can carry with the driver?", num: 22,
      exp: "180 + 45b ≤ 1,200, so 45b ≤ 1,020 and b ≤ 22.67. The number of boxes must be a whole number, so the greatest is 22." },
    { skill: "systems-of-linear-equations", lvl: "Hard", stem: `In the system ${M("2x + ky = 7")} and ${M("6x + 15y = 4")}, ${M("k")} is a constant. For what value of ${M("k")} does the system have no solution?`, choices: ["5", "15", "3", "−5"], answer: 0,
      why: ["Multiply the first equation by 3: 6x + 3ky = 21. No solution needs the same left side (3k = 15, so k = 5) and a different right side (21 ≠ 4).", "15 is 3k, not k.", "3 is the factor between the equations, not k.", "A negative k gives different slopes, so the lines cross once."] },
    { skill: "linear-equations-one-variable", lvl: "Hard", stem: `In the equation ${M("2(3x − b) = ax + 10")}, ${M("a")} and ${M("b")} are constants. The equation has infinitely many solutions. What is the value of ${M("a + b")}?`, num: 1,
      exp: "The left side is 6x − 2b. For every x to work, a = 6 and −2b = 10, so b = −5. Then a + b = 6 + (−5) = 1." },
    { skill: "linear-functions", lvl: "Hard", stem: `For the linear function ${M("f")}, ${M("f(1) = 4")} and ${M("f(5) = −8")}. What is the value of ${M("f(−2)")}?`, choices: ["13", "−5", "10", "1"], answer: 0,
      why: ["The slope is (−8 − 4)/(5 − 1) = −3, so f(x) = −3x + 7 and f(−2) = 6 + 7 = 13.", "This uses a slope of +3 instead of −3.", "10 is f(−1).", "1 is f(2)."] }
  ]
};
