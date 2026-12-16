// Lesson: Nonlinear functions (Advanced Math). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Nonlinear functions: parabolas and exponentials",
  intro: "Quadratic functions make U-shaped parabolas; exponential functions grow or shrink by the same percent each step. Learn to read a vertex, intercepts and a maximum, tell growth from decay, and see how changing a function moves its graph.",
  hook: { stem: `The height, in meters, of a ball ${M("t")} seconds after it is thrown is ${M("h(t) = −5(t − 3)² + 50")}. What is the greatest height the ball reaches?`,
    choices: ["50 meters", "3 meters", "45 meters", "5 meters"], answer: 0,
    why: ["In vertex form a(t − h)² + k, the vertex is (3, 50). The parabola opens down (a = −5), so 50 is the maximum height, reached at t = 3 seconds.", "3 is the time of the highest point, not the height.", "45 is how far the ball rises after it is thrown (from 5 m at t = 0 up to 50 m), not its greatest height.", "5 is the height at t = 0, when the ball is thrown."] },
  basics: [
    { title: "Parabolas: vertex and direction",
      html: "<p>A <b>quadratic function</b> like " + M("f(x) = x² − 4") + " graphs as a <b>parabola</b>, a U shape.</p><ul><li>If the x² coefficient is <b>positive</b>, it opens <b>up</b> and the vertex is the <b>minimum</b>.</li><li>If it's <b>negative</b>, it opens <b>down</b> and the vertex is the <b>maximum</b>.</li></ul><p>The <b>vertex</b> is the turning point. The parabola is symmetric about the vertical line through it, the <b>axis of symmetry</b>.</p><p class=\"ls-muted ls-small\">Move the sliders: a flips and stretches, h slides left and right, k slides up and down.</p>",
      visual: { scene: "parabola", alt: "A parabola you can reshape", start: { a: 1, h: 0, k: -2 } },
      check: { stem: `Which statement is true about the graph of ${M("y = −2(x − 1)² + 6")}?`, choices: ["It opens down and its maximum is 6.", "It opens up and its minimum is 6.", "It opens down and its maximum is 1.", "Its vertex is (−1, 6)."], answer: 0,
        why: ["a = −2 is negative, so it opens down, and the vertex (1, 6) is the highest point.", "The negative a means it opens down, so 6 is a maximum.", "1 is the x-value of the vertex. The maximum value is the y-value, 6.", "(x − 1) means the vertex is at x = 1, not −1."] } },
    { title: "Three forms, three things they show",
      html: "<ul><li><b>Standard</b> " + M("y = ax² + bx + c") + ": the y-intercept is c. The vertex is at " + M("x = −b/(2a)") + ".</li><li><b>Vertex</b> " + M("y = a(x − h)² + k") + ": the vertex (h, k), the max or min.</li><li><b>Factored</b> " + M("y = a(x − p)(x − q)") + ": the x-intercepts p and q. The vertex is halfway between them.</li></ul><p>Pick the form that shows what the question asks for, and watch signs: (x − 3) means +3, (x + 3) means −3.</p>",
      check: { stem: `What are the x-intercepts of ${M("y = 2(x − 5)(x + 1)")}?`, choices: ["5 and −1", "−5 and 1", "2, 5 and −1", "5 and 1"], answer: 0,
        why: ["Each factor is 0 at x = 5 and x = −1.", "Signs are flipped: x − 5 = 0 at x = 5.", "2 is a stretch factor, not an intercept.", "x + 1 = 0 at x = −1."] } },
    { title: "Exponential functions: same percent each step",
      html: "<p>An <b>exponential function</b> " + M("f(x) = a · b<sup>x</sup>") + " starts at <b>a</b> (the value at x = 0) and is <b>multiplied by b</b> every step.</p><ul><li>b &gt; 1: <b>growth</b>. A 6% increase means b = 1.06.</li><li>0 &lt; b &lt; 1: <b>decay</b>. A 15% decrease means b = 0.85.</li></ul><p>\"Doubles every 3 hours\" means " + M("a · 2<sup>t/3</sup>") + ": the exponent counts how many 3-hour periods have passed.</p>",
      visual: { scene: "exponential", alt: "An exponential curve", start: { a: 2, r: 20 } },
      check: { stem: `Which describes ${M("y = 800(0.85)<sup>t</sup>")}?`, choices: ["It starts at 800 and decreases by 15% each step.", "It starts at 800 and decreases by 85% each step.", "It starts at 0.85 and grows by 800 each step.", "It starts at 800 and increases by 85% each step."], answer: 0,
        why: ["Multiplying by 0.85 keeps 85%, so 15% is lost each step.", "Multiplying by 0.85 keeps 85% and loses 15%.", "800 is the starting value at t = 0.", "0.85 is less than 1, so the value goes down."] } },
    { title: "Linear adds, exponential multiplies",
      html: "<p>Over equal steps:</p><ul><li>A <b>linear</b> function <b>adds</b> the same amount: 5, 8, 11, 14 (+3 each time).</li><li>An <b>exponential</b> function <b>multiplies</b> by the same factor: 5, 10, 20, 40 (×2 each time).</li></ul><p>In a table, check differences first; if they aren't constant, check ratios. Exponential growth always ends up overtaking linear growth.</p>",
      check: { stem: "A table shows f(0) = 4, f(1) = 12, f(2) = 36, f(3) = 108. Which kind of function is f?", choices: ["Exponential: each value is 3 times the last", "Linear: each value goes up by 8", "Linear: each value goes up by 3", "Quadratic: the values form a parabola"], answer: 0,
        why: ["12/4 = 36/12 = 108/36 = 3. A constant ratio means exponential.", "The differences are 8, 24, 72, not constant.", "3 is the ratio, not a constant difference.", "Each value is exactly 3 times the one before, which is the exponential pattern."] } },
    { title: "Moving graphs around",
      html: "<p>If you know the graph of " + M("f(x)") + ":</p><ul><li>" + M("f(x) + k") + " moves it <b>up</b> k.</li><li>" + M("f(x − h)") + " moves it <b>right</b> h (the sign inside goes the opposite way).</li><li>" + M("−f(x)") + " flips it over the x-axis.</li></ul><p>Plugging in also works: f(x − 2) at x = 5 is f(3).</p>",
      check: { stem: `The vertex of ${M("y = f(x)")} is ${M("(0, 0)")}. What is the vertex of ${M("y = f(x − 2) + 3")}?`, choices: [M("(2, 3)"), M("(−2, 3)"), M("(3, 2)"), M("(2, −3)")], answer: 0,
        why: ["x − 2 moves it right 2, and + 3 moves it up 3.", "Inside the parentheses the shift is opposite: x − 2 means right, not left.", "The horizontal shift is 2 and the vertical shift is 3, not the reverse.", "+ 3 outside means up, not down."] } }
  ],
  glossary: [
    ["Quadratic function", "A function with an x² term; its graph is a parabola."], ["Vertex", "The turning point of a parabola: its maximum or minimum."],
    ["Axis of symmetry", "The vertical line through the vertex that splits the parabola into mirror images."], ["Vertex form", "y = a(x − h)² + k, with vertex (h, k)."],
    ["Factored form", "y = a(x − p)(x − q), with x-intercepts p and q."], ["Exponential function", "f(x) = a · bˣ: multiplied by the same factor b each step."],
    ["Growth / decay factor", "b in a · bˣ. Growth if b > 1, decay if 0 < b < 1."], ["Percent change", "Growth by r% means b = 1 + r/100; decay by r% means b = 1 − r/100."],
    ["Transformation", "A shift, stretch or flip of a graph, like f(x − h) + k."]
  ],
  practice: { type: "explore", label: "Shape it", title: "Practice: shape the parabola", scene: "parabola", alt: "Graph of your parabola and the target", start: { a: 1, h: 0, k: 0 },
    intro: "<p>Match each target. Remember: in " + M("a(x − h)² + k") + ", (x − 2) means the vertex is at x = <b>+2</b>.</p>",
    targets: [{ set: { a: 1, h: 2, k: -3 }, txt: "Make y = (x − 2)² − 3 (vertex (2, −3), opening up)." },
      { set: { a: -1, h: -1, k: 4 }, txt: "Make y = −(x + 1)² + 4. Watch the sign inside the parentheses." },
      { set: { a: 0.5, h: 0, k: -4 }, txt: "Make y = 0.5x² − 4, a wider parabola." }],
    done: "a controls direction and width, h and k place the vertex." },
  worked: { stem: `What is the vertex of the graph of ${M("y = x² − 6x + 5")}?`,
    choices: [M("(3, −4)"), M("(−3, −4)"), M("(3, 5)"), M("(6, 5)")], answer: 0,
    steps: [["Find the x-coordinate.", "In standard form, the vertex is at " + M("x = −b/(2a) = −(−6)/(2 · 1) = 3") + "."],
      ["Find the y-coordinate.", "Plug in x = 3: " + M("9 − 18 + 5 = −4") + "."],
      ["Another way: use the zeros.", "x² − 6x + 5 = (x − 1)(x − 5). The intercepts are 1 and 5; halfway between them is 3."],
      ["The vertex is (3, −4).", "It opens up, so −4 is the minimum value.", "reveal"],
      ["Why the others fail.", "(−3, −4) drops the minus in −b. (3, 5) and (6, 5) use the y-intercept 5 as the y-coordinate, but 5 is the value at x = 0.", "eliminate"]] },
  yourTurnIntro: "Your turn: build two exponential models, then pick one from a description.",
  yourTurn: [
    { type: "explore", scene: "exponential", alt: "Graph of your exponential model", start: { a: 2, r: 0 }, stem: "Set the starting value and the percent change per step.",
      targets: [{ set: { a: 3, r: -20 }, txt: "A colony of 3 thousand bees shrinks by 20% each year." }, { set: { a: 5, r: 10 }, txt: "A savings account starts at $500 (a = 5, in hundreds of dollars) and grows 10% each year." }],
      done: "Starting value in front, (1 ± rate) as the base." },
    { type: "mc", stem: "Now from a description.", q: { stem: `A culture of 400 bacteria doubles every 3 hours. Which function gives the number of bacteria after ${M("t")} hours?`,
      choices: [M("400(2)<sup>t/3</sup>"), M("400(2)<sup>3t</sup>"), M("400(3)<sup>t/2</sup>"), M("400 + 2(3t)")], answer: 0,
      why: ["t/3 counts the number of 3-hour periods, and each one multiplies by 2. At t = 3, it's 800 ✓.", "3t would double it 3 times every hour. At t = 1 it would already be 3,200.", "This triples every 2 hours, the reverse of what's described.", "This adds a fixed amount, which is linear growth, not doubling."] } }
  ],
  checks: [
    { stem: `What is the x-coordinate of the vertex of ${M("y = (x − 4)(x + 2)")}?`, choices: ["1", "−1", "4", "−8"], answer: 0,
      why: ["The x-intercepts are 4 and −2. The vertex is halfway: (4 + (−2)) ÷ 2 = 1.", "Sign slip: the intercepts are 4 and −2, so the midpoint is +1.", "4 is an x-intercept, not the vertex.", "−8 is the y-intercept, (−4)(2)."] },
    { stem: `The value of a laptop is modeled by ${M("V(t) = 1,200(0.75)<sup>t</sup>")} dollars, ${M("t")} years after purchase. What is the value after 2 years?`, choices: ["$675", "$600", "$900", "$1,800"], answer: 0,
      why: ["1,200 × 0.75 × 0.75 = 675.", "This subtracts 25% of the original twice (linear thinking). The second 25% is taken from $900, not $1,200.", "That's the value after 1 year.", "This multiplies by 1.5, as if 0.75 × 2 were the factor."] },
    { stem: `If ${M("f(x) = x²")}, which describes the graph of ${M("y = f(x + 3) − 1")}?`, choices: ["The graph of f moved left 3 and down 1", "The graph of f moved right 3 and down 1", "The graph of f moved left 3 and up 1", "The graph of f moved up 3 and left 1"], answer: 0,
      why: ["x + 3 inside moves it left 3, and − 1 outside moves it down 1. Vertex (−3, −1).", "Inside, + 3 moves the graph left, not right.", "− 1 outside moves it down.", "The 3 is inside (horizontal) and the 1 is outside (vertical)."] }
  ],
  drill: [
    { skill: "Vertex form", lvl: "Easy", stem: `What is the vertex of the graph of ${M("y = 3(x + 1)² − 7")}?`, choices: [M("(−1, −7)"), M("(1, −7)"), M("(−1, 7)"), M("(3, −7)")], answer: 0, exp: "(x + 1) means h = −1, and k = −7." },
    { skill: "Exponential", lvl: "Easy", stem: `The value, in dollars, of a car ${M("t")} years after purchase is ${M("V = 22,000(0.9)<sup>t</sup>")}. What does 0.9 tell you?`, choices: ["The car loses 10% of its value each year.", "The car loses 90% of its value each year.", "The car loses $0.90 each year.", "The car keeps its value for 9 years."], answer: 0, exp: "Multiplying by 0.9 keeps 90% each year, so 10% is lost each year." },
    { skill: "Evaluate", lvl: "Easy", stem: `If ${M("f(x) = x² − 3x")}, what is the value of ${M("f(−2)")}?`, answer: 10, exp: "(−2)² − 3(−2) = 4 + 6 = 10." },
    { skill: "Exponential", lvl: "Medium", stem: "Which function has an initial value of 5 and grows by 8% each year?", choices: [M("5(1.08)<sup>t</sup>"), M("5(0.08)<sup>t</sup>"), M("5(1.8)<sup>t</sup>"), M("1.08(5)<sup>t</sup>")], answer: 0, exp: "Growth by 8% means multiply by 1 + 0.08 = 1.08 each year, starting at 5." },
    { skill: "Maximum", lvl: "Medium", stem: `What is the maximum value of ${M("f(x) = −2x² + 12x − 7")}?`, answer: 11, exp: "Vertex at x = −12/(2 · −2) = 3. f(3) = −18 + 36 − 7 = 11." },
    { skill: "Exponential", lvl: "Medium", stem: "A town has 1,200 people, and its population doubles every 5 years. If this continues, what will the population be after 15 years?", choices: ["9,600", "3,600", "7,200", "36,000"], answer: 0, exp: "15 years is 3 doubling periods: 1,200 × 2³ = 9,600. (3,600 adds instead of multiplying.)" },
    { skill: "Factored form", lvl: "Medium", stem: `Which statement about the graph of ${M("f(x) = (x + 3)(x − 5)")} is true?`, choices: ["It crosses the x-axis at x = −3 and x = 5.", "It crosses the x-axis at x = 3 and x = −5.", "Its y-intercept is 15.", "Its vertex is at x = −1."], answer: 0, exp: "Each factor is zero at −3 and 5. The y-intercept is (3)(−5) = −15, and the vertex is at x = (−3 + 5)/2 = 1." },
    { skill: "Vertex form", lvl: "Medium", stem: `The graph of ${M("y = a(x − 2)² + 1")} passes through the point ${M("(4, 9)")}. What is the value of ${M("a")}?`, answer: 2, exp: "9 = a(4 − 2)² + 1 = 4a + 1, so 4a = 8 and a = 2." },
    { skill: "Exponential", lvl: "Hard", stem: `An exponential function ${M("f")} has ${M("f(0) = 6")} and ${M("f(2) = 54")}. Which could define ${M("f")}?`, choices: [M("f(x) = 6(3)<sup>x</sup>"), M("f(x) = 6(9)<sup>x</sup>"), M("f(x) = 3(6)<sup>x</sup>"), M("f(x) = 6 + 24x")], answer: 0, exp: "a = f(0) = 6. Then 6b² = 54, so b² = 9 and b = 3. (9 would be the factor for two steps; 6 + 24x is linear.)" },
    { skill: "Vertex", lvl: "Hard", stem: `The graph of ${M("y = x² − 2x − 8")} and the horizontal line ${M("y = k")} meet at exactly one point. What is ${M("k")}?`, choices: ["−9", "−8", "1", "9"], answer: 0, exp: "A horizontal line touches a parabola once only at the vertex. x = 1 gives y = 1 − 2 − 8 = −9." }
  ],
  takeaway: "For a parabola, find the vertex (max or min) and intercepts from the form that shows them. For an exponential, the starting value is in front and the base is 1 ± the rate. Linear adds; exponential multiplies.",
  sheet: "<b>Nonlinear functions:</b> vertex form a(x − h)² + k → vertex (h, k); standard form vertex x = −b/(2a); factored form → zeros. a·bˣ: b = 1 + r (growth) or 1 − r (decay); doubles every n → 2<sup>t/n</sup>. f(x − h) + k: right h, up k."
};
