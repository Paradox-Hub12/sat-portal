// Lesson: Systems of linear equations (Algebra). Drawn by assets/lesson.js; built by tools/build-pages.js.
// `answer` is the index of the right choice as written; the page moves it to a random, balanced position on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;
const sys = (a, b) => `<span class="ls-box" style="display:inline-block;line-height:1.7">${M(a)}<br>${M(b)}</span>`;

module.exports = {
  h1: "Systems of linear equations",
  intro: "A system is two equations that must both be true at once. Learn what a solution looks like on a graph, solve by substitution or elimination, tell when there's no solution or infinitely many, and set up systems from word problems.",
  hook: { stem: `A café sold 50 drinks: coffees for $3 each and smoothies for $5 each. It took in $190 from these drinks. How many smoothies did it sell?`,
    choices: ["20", "30", "38", "25"], answer: 0,
    why: ["c + s = 50 and 3c + 5s = 190. Replace c with 50 − s: 150 − 3s + 5s = 190, so 2s = 40 and s = 20.", "30 is the number of coffees. Read the question again: it asks for smoothies.", "190 ÷ 5 = 38 would be true only if every drink were a smoothie.", "25 would split the drinks evenly, but then the total would be 25(3) + 25(5) = $200, not $190."] },
  basics: [
    { title: "A solution satisfies both equations",
      html: "<p>A <b>system of equations</b> is two (or more) equations about the same unknowns. A <b>solution</b> is a pair (x, y) that makes <b>both</b> equations true.</p><p>On a graph, each equation is a line. The solution is the point where the lines <b>cross</b>, because that point is on both lines.</p><p class=\"ls-muted ls-small\">The gray line is y = x + 1. Move the sliders to change your line and watch where they cross.</p>",
      visual: { scene: "system", m1: 1, b1: 1, alt: "Two lines and their crossing point" },
      check: { stem: `Is ${M("(1, 2)")} a solution to the system ${M("x + y = 3")} and ${M("2x − y = 0")}?`, choices: ["Yes, it makes both equations true", "No, it only fits the first equation", "No, it only fits the second equation", "No, it fits neither"], answer: 0,
        why: ["1 + 2 = 3 ✓ and 2(1) − 2 = 0 ✓. Both are true.", "Check the second too: 2(1) − 2 = 0, which is true.", "Check the first too: 1 + 2 = 3, which is true.", "Substitute: both equations come out true."] } },
    { title: "Substitution: replace one variable",
      html: "<p>Use <b>substitution</b> when one equation already says \"y = …\" or \"x = …\" (or is easy to rearrange).</p><ol><li>Solve one equation for a variable.</li><li>Put that expression into the <b>other</b> equation. Now there's only one variable.</li><li>Solve, then plug back in to find the other variable.</li></ol>",
      visual: '<div class="ls-vis"><div class="ls-box"><b>y = 2x − 1</b> and <b>3x + y = 14</b></div><div class="ls-flow"><span>3x + <b>(2x − 1)</b> = 14</span></div><div class="ls-flow"><span class="a">5x = 15 → x = 3</span></div><div class="ls-flow"><span class="g">y = 2(3) − 1 = 5</span></div></div>',
      check: { stem: `If ${M("x = 3y")} and ${M("x + y = 12")}, what is ${M("y")}?`, choices: ["3", "9", "4", "12"], answer: 0,
        why: ["Replace x with 3y: 3y + y = 12, so 4y = 12 and y = 3.", "9 is x, not y.", "This divides 12 by 3 instead of by 4. There are 3y + 1y = 4y.", "12 is the sum of x and y."] } },
    { title: "Elimination: add the equations",
      html: "<p>Use <b>elimination</b> when the equations are lined up like " + M("ax + by = c") + ". If one variable has opposite coefficients (like +2y and −2y), <b>add the equations</b> and it disappears.</p><p>If the coefficients don't match yet, multiply a whole equation by a number first. Multiply <i>every</i> term, including the one after the = sign.</p>",
      visual: '<div class="ls-vis"><div class="ls-box">&nbsp;&nbsp;3x + 2y = 16<br>+ &nbsp;x − 2y = 0<br>――――――――<br>&nbsp;&nbsp;4x &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 16 → x = 4</div></div>',
      check: { stem: `To eliminate ${M("y")} from ${M("2x + 3y = 7")} and ${M("5x − y = 9")}, what should you do?`, choices: ["Multiply the second equation by 3, then add", "Multiply the first equation by 3, then add", "Add the equations as they are", "Multiply the second equation by 2, then subtract"], answer: 0,
        why: ["3 times −y is −3y, which cancels +3y when you add.", "That makes 9y in the first equation, which doesn't cancel −y.", "3y + (−y) = 2y, so y doesn't disappear yet.", "That cancels nothing: 2x − 10x and 3y + 2y both remain."] } },
    { title: "One, none or infinitely many",
      html: "<p>Two lines can meet in three ways:</p><ul><li><b>Different slopes</b>: they cross once. <b>One solution.</b></li><li><b>Same slope, different intercepts</b>: parallel, never meet. <b>No solution.</b></li><li><b>Same slope, same intercept</b>: the same line. <b>Infinitely many solutions.</b></li></ul><p>Quick check without graphing: put both in y = mx + b, or see if one equation is a multiple of the other. If the left sides are multiples of each other but the right sides aren't the same multiple, there's no solution.</p>",
      check: { stem: `How many solutions does this system have? ${M("y = 3x + 1")} and ${M("6x − 2y = 4")}`, choices: ["None", "Exactly one", "Exactly two", "Infinitely many"], answer: 0,
        why: ["The second equation is y = 3x − 2. Same slope (3), different intercepts: parallel lines.", "That needs different slopes, but both slopes are 3.", "Two straight lines can't cross exactly twice.", "That needs the same intercept too, but 1 ≠ −2."] } },
    { title: "Two unknowns, two facts",
      html: "<p>Word problems with two unknowns give you two facts, so you write two equations:</p><ul><li>A <b>count</b> fact: how many things in total (a + s = 300).</li><li>A <b>value</b> fact: how much they're worth in total (14a + 8s = 3,360).</li></ul><p>Then solve, and answer exactly what's asked: the question might want the other variable, a total, or a difference.</p>",
      check: { stem: "A farm stand sells eggs in boxes of 6 and boxes of 12. A customer buys 5 boxes holding 42 eggs in all. Which system fits, where s is the number of 6-egg boxes and t is the number of 12-egg boxes?", choices: [sys("s + t = 5", "6s + 12t = 42"), sys("s + t = 42", "6s + 12t = 5"), sys("6s + 12t = 5", "s + t = 42"), sys("s + t = 5", "12s + 6t = 42")], answer: 0,
        why: ["5 boxes in total, and 6 eggs per small box plus 12 per large box make 42 eggs.", "This swaps the totals: 5 is the number of boxes, 42 the number of eggs.", "Same swap. Count goes with count, value with value.", "The 6 belongs with s, the 6-egg boxes."] } }
  ],
  glossary: [
    ["System of equations", "Two or more equations with the same unknowns that must all be true at once."], ["Solution of a system", "A pair (x, y) that makes every equation true; where the lines cross."],
    ["Substitution", "Solving one equation for a variable and putting that expression into the other equation."], ["Elimination", "Adding or subtracting equations so one variable cancels out."],
    ["Coefficient", "The number multiplying a variable, like 3 in 3y."], ["Parallel lines", "Lines with the same slope and different intercepts; they never meet."],
    ["No solution", "The lines are parallel, so no point is on both."], ["Infinitely many solutions", "Both equations describe the same line."]
  ],
  practice: { type: "explore", label: "Lines", title: "Practice: make the lines meet", scene: "system", m1: 1, b1: 1, alt: "Graph of two lines",
    intro: "<p>The gray line is <b>y = x + 1</b>. Move the sliders to change your line and complete each challenge.</p>",
    targets: [{ want: { x: 2, y: 3 }, tol: 1e-6, txt: "Make the lines cross at (2, 3). More than one line can do it." },
      { want: { count: 0 }, txt: "Make the system have no solution." },
      { want: { count: 99 }, txt: "Now make it have infinitely many solutions." }],
    done: "Different slopes cross once. Same slope: never (parallel) or everywhere (same line)." },
  worked: { stem: "A museum sold 300 tickets on Saturday. Adult tickets cost $14 and student tickets cost $8. Ticket sales totaled $3,360. How many adult tickets were sold?",
    choices: ["160", "140", "240", "150"], answer: 0,
    steps: [["Name the unknowns.", "Let a = adult tickets and s = student tickets."],
      ["Write the count equation.", M("a + s = 300")],
      ["Write the value equation.", M("14a + 8s = 3,360")],
      ["Substitute.", "From the first, s = 300 − a. So " + M("14a + 8(300 − a) = 3,360") + ", which is " + M("6a + 2,400 = 3,360") + "."],
      ["Solve and answer the question.", M("6a = 960") + ", so " + M("a = 160") + ". Adult tickets: 160.", "reveal"],
      ["Check, and spot the traps.", "160(14) + 140(8) = 2,240 + 1,120 = 3,360 ✓. 140 is the student count. 240 is 3,360 ÷ 14, which ignores the student tickets. 150 just splits 300 in half.", "eliminate"]] },
  yourTurnIntro: "Your turn: elimination first, then a no-solution question.",
  yourTurn: [
    { type: "fill", stem: `Solve the system ${M("3x + 2y = 16")} and ${M("x − 2y = 0")}.`,
      rows: [{ pre: "Add the equations: 4x =", label: "4x", answer: 16, hint: "+2y and −2y cancel. Add the right sides: 16 + 0.", ok: "4x = 16." },
        { pre: "x =", label: "x", answer: 4, hint: "Divide both sides by 4.", ok: "x = 4." },
        { pre: "Put x = 4 into x − 2y = 0: y =", label: "y", answer: 2, hint: "4 − 2y = 0, so 2y = 4.", ok: "y = 2. Check: 3(4) + 2(2) = 16 ✓" }],
      done: "The solution is (4, 2)." },
    { type: "mc", stem: "Now a constant to find.", q: { stem: `In the system ${M("kx + 3y = 6")} and ${M("2x + y = 5")}, ${M("k")} is a constant. For what value of ${M("k")} does the system have no solution?`,
      choices: ["6", "2", "3", "−6"], answer: 0,
      why: ["Multiply the second equation by 3: 6x + 3y = 15. The left sides match when k = 6, but 6 ≠ 15, so the lines are parallel.", "k = 2 makes the x-coefficients equal, but the y-coefficients are 3 and 1, so the slopes still differ.", "With k = 3 the slopes are −1 and −2. Different slopes cross once.", "k = −6 gives slope 2 for the first line and −2 for the second. They cross."] } }
  ],
  checks: [
    { stem: `If ${M("y = 2x − 1")} and ${M("3x + y = 14")}, what is the value of ${M("x + y")}?`, choices: ["8", "3", "5", "15"], answer: 0,
      why: ["Substitute: 3x + 2x − 1 = 14, so x = 3 and y = 5. x + y = 8.", "3 is x alone.", "5 is y alone.", "15 is 5x. Divide by 5 to get x = 3, then y = 5, so x + y = 8."] },
    { stem: `How many solutions does this system have? ${M("2x − 4y = 6")} and ${M("x − 2y = 3")}`, choices: ["Infinitely many", "None", "Exactly one", "Exactly two"], answer: 0,
      why: ["The first equation is exactly 2 times the second, so they're the same line.", "No solution needs the left sides to match but the right sides to differ. Here 6 is also 2 × 3.", "The slopes are equal, so they can't cross just once.", "Two lines can't meet exactly twice."] },
    { stem: "Pens cost $2 each and notebooks cost $5 each. Ana buys 10 items for $32. How many notebooks does she buy?", choices: ["4", "6", "6.4", "3"], answer: 0,
      why: ["p + n = 10 and 2p + 5n = 32. Then 2(10 − n) + 5n = 32 gives 3n = 12, so n = 4.", "6 is the number of pens.", "32 ÷ 5 assumes every item is a notebook.", "Check it: 3 notebooks and 7 pens cost 15 + 14 = $29, not $32."] }
  ],
  drill: [
    { skill: "Elimination", lvl: "Easy", stem: `If ${M("x + y = 10")} and ${M("x − y = 4")}, what is the value of ${M("x")}?`, answer: 7, exp: "Add the equations: 2x = 14, so x = 7." },
    { skill: "Graph", lvl: "Easy", stem: `Which point is the solution to the system ${M("y = x + 2")} and ${M("y = −x + 6")}?`, choices: [M("(2, 4)"), M("(4, 2)"), M("(0, 6)"), M("(−2, 0)")], answer: 0, exp: "Set x + 2 = −x + 6, so 2x = 4 and x = 2. Then y = 4. (0, 6) and (−2, 0) are each on only one line." },
    { skill: "Number of solutions", lvl: "Easy", stem: `How many solutions does the system ${M("y = 3x + 1")} and ${M("y = 3x − 4")} have?`, choices: ["None", "Exactly one", "Exactly two", "Infinitely many"], answer: 0, exp: "Same slope, different intercepts: the lines are parallel and never meet." },
    { skill: "Substitution", lvl: "Medium", stem: `If ${M("2x + 3y = 12")} and ${M("x − y = 1")}, what is the value of ${M("x")}?`, answer: 3, exp: "x = y + 1, so 2(y + 1) + 3y = 12, giving 5y = 10, y = 2 and x = 3." },
    { skill: "Word problem", lvl: "Medium", stem: "A concert sold 120 tickets. Floor tickets cost $25 and balcony tickets cost $15. Ticket sales totaled $2,300. How many balcony tickets were sold?", choices: ["70", "50", "92", "60"], answer: 0, exp: "f + b = 120 and 25f + 15b = 2,300. Then 25(120 − b) + 15b = 2,300 gives 10b = 700, so b = 70. (50 is the floor count.)" },
    { skill: "Number of solutions", lvl: "Medium", stem: `In the system ${M("3x − 5y = 7")} and ${M("6x − 10y = c")}, ${M("c")} is a constant. For what value of ${M("c")} does the system have infinitely many solutions?`, choices: ["14", "7", "−14", "3.5"], answer: 0, exp: "The second left side is 2 times the first, so the right side must be 2 × 7 = 14 for the equations to be the same line." },
    { skill: "Elimination", lvl: "Medium", stem: `If ${M("4x − 3y = 5")} and ${M("2x + 3y = 13")}, what is the value of ${M("y")}?`, answer: ["7/3", 2.333], exp: "Add: 6x = 18, so x = 3. Then 2(3) + 3y = 13 gives 3y = 7, so y = 7/3 (about 2.333)." },
    { skill: "Number of solutions", lvl: "Hard", stem: `In the system ${M("ax + 2y = 8")} and ${M("3x + y = 5")}, ${M("a")} is a constant. For what value of ${M("a")} does the system have no solution?`, choices: ["6", "3", "1.5", "−6"], answer: 0, exp: "Double the second equation: 6x + 2y = 10. The left sides match when a = 6, and 8 ≠ 10, so the lines are parallel." },
    { skill: "Combine", lvl: "Hard", stem: `If ${M("3x + 4y = 23")} and ${M("2x − y = 5")}, what is the value of ${M("5x + 3y")}?`, answer: 28, exp: "Add the two equations: (3x + 2x) + (4y − y) = 23 + 5, so 5x + 3y = 28. No need to find x and y." },
    { skill: "Word problem", lvl: "Hard", stem: "At a market, 3 hats and 2 scarves cost $54, and 2 hats and 3 scarves cost $56. What is the total cost of 1 hat and 1 scarf?", choices: ["$22", "$10", "$12", "$110"], answer: 0, exp: "Add the equations: 5 hats + 5 scarves = $110, so 1 hat + 1 scarf = $22. (A hat is $10 and a scarf is $12.)" }
  ],
  takeaway: "A solution makes both equations true: it's where the lines cross. Substitute when a variable is already alone, eliminate when the equations line up. Same slope means no solution (parallel) or infinitely many (same line).",
  sheet: "<b>Systems:</b> substitution if y = … is given; elimination if lined up (multiply to make opposites, then add). Same slope + different intercept → none; same line → infinitely many. Answer the variable they ask for."
};
