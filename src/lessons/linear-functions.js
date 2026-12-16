// Lesson: Linear functions (Algebra). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;
const table = (head, rows) => `<div class="ls-scroll"><table class="ls-dtable"><tr><th>${head[0]}</th>${rows[0].map((x) => `<td>${x}</td>`).join("")}</tr><tr><th>${head[1]}</th>${rows[1].map((x) => `<td>${x}</td>`).join("")}</tr></table></div>`;

module.exports = {
  h1: "Linear functions: rates, starting values and f(x)",
  intro: "A linear function changes by the same amount every step. Learn to read f(x) notation, find the rate and the starting value from an equation, a table or a story, and say what each number means in context.",
  hook: { stem: `A tank holds 200 liters of water. It drains at a constant rate, and after 5 minutes it holds 170 liters. Which function gives the amount of water ${M("W(t)")}, in liters, after ${M("t")} minutes?`,
    choices: [M("W(t) = 200 − 6t"), M("W(t) = 200 − 30t"), M("W(t) = 170 − 6t"), M("W(t) = 6t + 170")], answer: 0,
    why: ["It loses 30 liters in 5 minutes, which is 6 liters per minute, starting from 200.", "30 liters is the total lost over 5 minutes. The rate is per 1 minute: 30 ÷ 5 = 6.", "170 is the amount after 5 minutes. The starting value is the amount at t = 0, which is 200.", "The water goes down, so the rate must be negative, and the start is 200."] },
  basics: [
    { title: "f(x) is a machine: input in, output out",
      html: "<p>A <b>function</b> takes an input and gives exactly one output. " + M("f(x) = 2x − 5") + " is read \"f of x.\" The x is the input; f(x) is the output.</p><p>" + M("f(3)") + " means \"put 3 in for x\": f(3) = 2(3) − 5 = 1. It does <b>not</b> mean f times 3.</p><p>Two kinds of questions: find the output (\"what is f(4)?\") or find the input (\"for what x is f(x) = 9?\"). For the second, set the rule equal to 9 and solve.</p>",
      visual: '<div class="ls-vis"><div class="ls-flow"><span class="g">input x = 3</span><span class="ls-arr">→</span><span class="a">× 2, then − 5</span><span class="ls-arr">→</span><span class="g">output f(3) = 1</span></div></div>',
      check: { stem: `If ${M("f(x) = 2x − 5")}, for what value of ${M("x")} is ${M("f(x) = 9")}?`, choices: ["7", "13", "2", "4.5"], answer: 0,
        why: ["Set 2x − 5 = 9. Add 5: 2x = 14. So x = 7.", "That's f(9), the output when 9 is the input. Here 9 is the output.", "This comes from subtracting 5 instead of adding it: 2x = 4.", "This ignores the −5 and solves 2x = 9. Every part of the rule counts."] } },
    { title: "Slope is a rate",
      html: "<p>In " + M("f(x) = mx + b") + ", the <b>slope m</b> is how much the output changes when the input goes up by 1. In a story it's a <b>rate</b>, and its units are \"output units per input unit.\"</p><p>A taxi fare " + M("F(d) = 2.5d + 4") + ", in dollars for d miles: the fare goes up $2.50 for each mile. A negative slope means the output goes down, like water draining or a candle burning.</p>",
      visual: { scene: "line", alt: "A line with its slope triangle", start: { m: 2.5, b: 4 } },
      check: { stem: `The cost ${M("C(h)")}, in dollars, to rent a kayak for ${M("h")} hours is ${M("C(h) = 15h + 10")}. What does 15 mean?`, choices: ["The cost goes up $15 for each extra hour.", "The kayak costs $15 before any hours are used.", "The rental lasts 15 hours.", "The total cost is $15."], answer: 0,
        why: ["15 multiplies h, so it's the rate: dollars per hour.", "The cost at h = 0 is C(0) = 10. That's the starting fee, not 15.", "h is the number of hours; 15 is a number of dollars per hour.", "The total depends on h. For example, C(2) = 40."] } },
    { title: "The starting value is f(0)",
      html: "<p>The <b>y-intercept b</b> is the output when the input is 0. In a story it's the <b>starting amount</b>: a fee paid once, a starting height, an amount in the bank on day 0.</p><p>For " + M("F(d) = 2.5d + 4") + ", F(0) = 4: the fare before you've gone anywhere is $4. That's where the graph crosses the vertical axis.</p>",
      check: { stem: `A plant's height, in centimeters, ${M("w")} weeks after it was measured is ${M("H(w) = 1.2w + 8")}. What is the best meaning of 8?`, choices: ["The plant was 8 cm tall when it was first measured.", "The plant grows 8 cm each week.", "The plant will be 8 cm tall after 1 week.", "The plant stops growing after 8 weeks."], answer: 0,
        why: ["H(0) = 8, so 8 is the height at week 0.", "The weekly growth is the slope, 1.2 cm.", "After 1 week, H(1) = 9.2 cm.", "Nothing in a linear function says it stops. 8 is the starting height."] } },
    { title: "Linear in a table: the same change each step",
      html: "<p>A table shows a linear function when the output changes by the <b>same amount</b> for equal steps in the input. To find the slope, divide the change in output by the change in input.</p>" + table(["x", "f(x)"], [[0, 2, 4, 6], [5, 11, 17, 23]]) + "<p>x goes up 2 each time and f(x) goes up 6, so the slope is 6 ÷ 2 = 3. At x = 0, f(x) = 5. So " + M("f(x) = 3x + 5") + ".</p>",
      check: { stem: "In a linear function, f(1) = 4 and f(4) = 13. What is the slope?", choices: ["3", "9", "1/3", "4"], answer: 0,
        why: ["Output change 13 − 4 = 9, input change 4 − 1 = 3, so 9 ÷ 3 = 3.", "9 is the total change in output. Divide by the change in input, 3.", "This is input change over output change, upside down.", "4 is one output value, not a rate."] } },
    { title: "Parallel and perpendicular lines",
      html: "<p><b>Parallel</b> lines never meet, so they have the <b>same slope</b> (and different intercepts).</p><p><b>Perpendicular</b> lines meet at a right angle. Their slopes are <b>negative reciprocals</b>: flip the fraction and change the sign. The perpendicular slope to 2/3 is −3/2; to −4 it's 1/4.</p>",
      visual: '<div class="ls-vis"><div class="ls-box"><b>y = 2x + 1</b> and <b>y = 2x − 3</b>: same slope → parallel</div><div class="ls-box"><b>y = 2x + 1</b> and <b>y = −(1/2)x + 4</b>: 2 × (−1/2) = −1 → perpendicular</div></div>',
      check: { stem: `Which slope belongs to a line perpendicular to ${M("y = −4x + 1")}?`, choices: ["1/4", "−4", "4", "−1/4"], answer: 0,
        why: ["Flip −4 to −1/4, then change the sign: 1/4.", "Same slope means parallel, not perpendicular.", "Changing only the sign isn't enough; you also flip it.", "Flipping only isn't enough; you also change the sign."] } }
  ],
  glossary: [
    ["Function", "A rule that gives exactly one output for each input."], ["f(x)", "The output of function f when the input is x. Read \"f of x.\""],
    ["Input / output", "The value you put in (x) and the value you get out (f(x) or y)."], ["Linear function", "A function whose graph is a line: f(x) = mx + b."],
    ["Slope / rate of change", "How much the output changes for each 1-unit increase in the input."], ["y-intercept / starting value", "The output when the input is 0: f(0) = b."],
    ["Parallel", "Lines with the same slope that never meet."], ["Perpendicular", "Lines that meet at a right angle; their slopes multiply to −1."],
    ["Negative reciprocal", "Flip a fraction and change its sign: 2/3 becomes −3/2."]
  ],
  practice: { type: "explore", label: "Model it", title: "Practice: build the model", scene: "line", alt: "Graph of your linear model",
    intro: "<p>Each story is a linear function. Set the <b>starting value</b> (where the line crosses the vertical axis) and the <b>rate</b> (the slope) to match it.</p>",
    targets: [{ set: { m: 1.5, b: 2 }, txt: "A seedling is 2 cm tall and grows 1.5 cm per week. Make h = 1.5w + 2." },
      { set: { m: -0.5, b: 5 }, txt: "A candle is 5 inches tall and burns down 0.5 inch per hour. Make its height function." },
      { set: { m: -2, b: 0 }, txt: "A diver starts at the surface (0 meters) and descends 2 meters per second. Make the diver's position relative to the surface (below the surface is negative)." }],
    done: "Rate goes with the input; starting value is the output at 0." },
  worked: { stem: "The table shows three values of the linear function g. Which equation defines g?" + table(["x", "g(x)"], [[1, 3, 6], [5, 11, 20]]),
    choices: [M("g(x) = 3x + 2"), M("g(x) = 2x + 3"), M("g(x) = 6x − 1"), M("g(x) = 3x + 5")], answer: 0,
    steps: [["Find the rate from two rows.", "From x = 1 to x = 3, g goes from 5 to 11: change 6 over 2 steps, so the slope is 3."],
      ["Check the rate with another pair.", "From x = 3 to x = 6: change 9 over 3 steps = 3 ✓. The function really is linear."],
      ["Find the starting value.", "g(1) = 5 and the slope is 3, so going back one step to x = 0 gives 5 − 3 = 2. So b = 2."],
      ["Write it.", M("g(x) = 3x + 2") + ".", "reveal"],
      ["Why the others fail.", "2x + 3 and 6x − 1 both give g(1) = 5 but miss g(3) = 11. Always test more than one row. 3x + 5 treats g(1) as the starting value, but the start is at x = 0.", "eliminate"]] },
  yourTurnIntro: "Now you do it.",
  yourTurn: [
    { type: "fill", stem: `Let ${M("f(x) = −2x + 7")}.`,
      rows: [{ pre: "f(−3) =", label: "f(−3)", answer: 13, hint: "−2 times −3 is +6. Then add 7.", ok: "f(−3) = 13." },
        { pre: "If f(x) = 1, then x =", label: "x", answer: 3, hint: "Set −2x + 7 = 1. Subtract 7: −2x = −6. Divide by −2.", ok: "x = 3. Check: −2(3) + 7 = 1 ✓" }],
      done: "Output from input: substitute. Input from output: set equal and solve." },
    { type: "mc", stem: "Now interpret one.", q: { stem: `A school's printer starts the week with 2,000 sheets of paper. The number of sheets left after ${M("d")} days is ${M("P(d) = 2,000 − 180d")}. What does 180 mean in this context?`,
      choices: ["The school uses 180 sheets each day.", "There are 180 sheets left at the end of the week.", "The paper lasts 180 days.", "The school started with 180 sheets."], answer: 0,
      why: ["180 multiplies d, so it's the rate: sheets used per day. The minus sign means the supply goes down.", "The number left depends on d. For example, P(5) = 1,100.", "The paper runs out when 2,000 − 180d = 0, which is about 11 days.", "The starting amount is P(0) = 2,000."] } }
  ],
  checks: [
    { stem: `If ${M("h(x) = 4x + 1")}, what is ${M("h(3) − h(1)")}?`, choices: ["8", "4", "13", "2"], answer: 0,
      why: ["h(3) = 13 and h(1) = 5, so the difference is 8. That's the slope 4 times the 2-step change in x.", "4 is the change for one step. Here x changes by 2.", "13 is h(3) alone. Subtract h(1) = 5.", "2 is the change in x, not in h(x)."] },
    { stem: "A linear function f has f(0) = −3 and f(2) = 5. Which equation defines f?", choices: [M("f(x) = 4x − 3"), M("f(x) = −3x + 4"), M("f(x) = 8x − 3"), M("f(x) = 4x + 5")], answer: 0,
      why: ["Slope = (5 − (−3)) ÷ 2 = 4, and f(0) = −3 is the starting value.", "This swaps the slope and the intercept.", "8 is the total change over 2 steps. The slope is per 1 step: 4.", "5 is f(2), not f(0)."] },
    { stem: `Line ${M("p")} is parallel to ${M("y = 3x − 7")} and passes through ${M("(0, 2)")}. What is its equation?`, choices: [M("y = 3x + 2"), M("y = −(1/3)x + 2"), M("y = 2x + 3"), M("y = 3x − 7")], answer: 0,
      why: ["Parallel means the same slope, 3. It crosses the y-axis at 2.", "−1/3 is the perpendicular slope, not the parallel one.", "This swaps the slope and the intercept.", "That's the original line. A parallel line through (0, 2) has a different intercept."] }
  ],
  drill: [
    { skill: "Evaluate", lvl: "Easy", stem: `If ${M("f(x) = 3x − 4")}, what is the value of ${M("f(5)")}?`, answer: 11, exp: "f(5) = 3(5) − 4 = 15 − 4 = 11." },
    { skill: "Interpret", lvl: "Easy", stem: `A print shop charges ${M("C(n) = 12n + 30")} dollars to print ${M("n")} shirts. What does 30 represent?`, choices: ["A one-time setup charge", "The cost of each shirt", "The number of shirts printed", "The cost of 12 shirts"], answer: 0, exp: "C(0) = 30: the charge before any shirts are printed. The cost per shirt is 12." },
    { skill: "Table", lvl: "Easy", stem: "The table shows a linear relationship. What is its slope?" + table(["x", "y"], [[0, 2, 4], [7, 13, 19]]), choices: ["3", "6", "7", "1/3"], answer: 0, exp: "y goes up 6 when x goes up 2, so the slope is 6 ÷ 2 = 3. (7 is the starting value.)" },
    { skill: "Two values", lvl: "Medium", stem: `A linear function ${M("f")} has ${M("f(2) = 9")} and ${M("f(6) = 21")}. What is ${M("f(10)")}?`, answer: 33, exp: "Slope = (21 − 9) ÷ (6 − 2) = 3. From x = 6 to x = 10 is 4 more steps, so f(10) = 21 + 12 = 33." },
    { skill: "Perpendicular", lvl: "Medium", stem: `Line ${M("k")} is perpendicular to the line ${M("y = (2/3)x + 1")}. What is the slope of line ${M("k")}?`, choices: ["−3/2", "3/2", "−2/3", "2/3"], answer: 0, exp: "Flip 2/3 to 3/2 and change the sign: −3/2." },
    { skill: "Solve for input", lvl: "Medium", stem: `If ${M("g(x) = 5 − 2x")}, for what value of ${M("x")} is ${M("g(x) = −7")}?`, choices: ["6", "19", "−6", "−1"], answer: 0, exp: "5 − 2x = −7, so −2x = −12 and x = 6. (19 is g(−7), the output when −7 is the input.)" },
    { skill: "Intercepts", lvl: "Medium", stem: "A line has a y-intercept of −3 and an x-intercept of 6. What is the slope of the line?", answer: ["1/2", 0.5], exp: "The line goes through (0, −3) and (6, 0). Slope = (0 − (−3)) ÷ (6 − 0) = 3/6 = 1/2." },
    { skill: "Two values", lvl: "Hard", stem: `For the linear function ${M("f")}, ${M("f(1) = 7")} and ${M("f(5) = −5")}. If ${M("f(k) = 19")}, what is the value of ${M("k")}?`, choices: ["−3", "5", "−4", "−47"], answer: 0, exp: "Slope = (−5 − 7) ÷ (5 − 1) = −3. Then 7 = −3(1) + b, so b = 10 and f(x) = −3x + 10. Solve −3k + 10 = 19: −3k = 9, so k = −3. (5 uses a slope of +3; −4 treats 7 as the y-intercept; −47 is f(19), not k.)" },
    { skill: "Context", lvl: "Medium", stem: `A cup of tea cools so that its temperature, in degrees Celsius, ${M("m")} minutes after it is poured is modeled by ${M("T(m) = 72 − 0.4m")}, for the first hour. According to the model, how many minutes after it is poured will the tea be 60 degrees?`, answer: 30, exp: "72 − 0.4m = 60, so 0.4m = 12 and m = 30." },
    { skill: "Parallel", lvl: "Hard", stem: `Line ${M("q")} is parallel to the line ${M("4x − 2y = 6")} and passes through the point ${M("(1, 5)")}. What is the y-intercept of line ${M("q")}?`, choices: ["3", "−3", "7", "5"], answer: 0, exp: "Solve 4x − 2y = 6 for y: y = 2x − 3, so the slope is 2. Then 5 = 2(1) + b gives b = 3. (−3 is the original line's intercept; 7 uses slope −2.)" }
  ],
  takeaway: "In f(x) = mx + b, m is the rate (change per 1 unit of input) and b is the starting value f(0). From a table or two points, rate = change in output ÷ change in input.",
  sheet: "<b>Linear functions:</b> f(3) means put 3 in for x. Slope = rate, with units per input unit; b = f(0) = starting value. Parallel: same slope. Perpendicular: flip and change sign."
};
