// Chapter: Systems of equations and solution counts (Math, Unit 1: Algebra, chapter 4). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Systems of equations and solution counts",
  unit: "Math · Unit 1: Algebra · Chapter 4",
  minutes: 17,
  lesson: "systems-of-linear-equations",
  intro: "A system is two equations that must both be true at once. This chapter starts with what a solution means on a graph, then covers the two ways to solve a system, shortcuts for when the question asks for a combination like x + y, how to tell how many solutions there are without solving, and how to set a system up from a word problem.",
  inShort: [
    "The solution is the point where the two lines cross.",
    "Substitute when one variable is already alone. Eliminate when adding or subtracting the equations cancels a variable.",
    "Same slope, different intercept: no solution. Same line: infinitely many. Different slopes: exactly one.",
    "If the question asks for x + y or another combination, try adding or subtracting the equations before solving."
  ],
  keys: [
    { big: "(x, y)", t: "One solution", d: "Where the lines cross: it works in both equations." },
    { big: "Add or swap", t: "Two methods", d: "Elimination or substitution. Pick whichever is shorter." },
    { big: "0 · 1 · ∞", t: "Solution counts", d: "Compare slopes and intercepts to know without solving." }
  ],
  sections: [
    {
      id: "why", title: "What a solution means",
      short: "A solution is one (x, y) pair that makes both equations true. On a graph, it's where the lines cross.",
      body: `<p>One equation with two unknowns, like ${M("x + y = 10")}, has endless solutions: (1, 9), (4, 6), (7.5, 2.5) and so on. Graph them and they form a line. A second equation adds a second line. A <b>solution to the system</b> is a pair that works in both equations at once, and that can only be a point on both lines, where they cross.</p>
<p>That picture explains everything in this chapter. Two lines with different slopes cross exactly once. Parallel lines never cross, so there is no solution. Two equations for the same line share every point, so there are infinitely many solutions.</p>
<p>To check a possible solution, plug it into <b>both</b> equations. A point that works in only one is on only one of the lines.</p>`
    },
    {
      id: "methods", title: "Substitution and elimination",
      short: "Substitute an expression for one variable, or add the equations so one variable cancels.",
      body: `<p><b>Substitution</b> works best when one equation already says ${M("y = …")} or ${M("x = …")}. Replace that variable in the other equation and solve.</p>
<p><b>Elimination</b> works best when the same variable has equal or opposite coefficients, or can be made to with one multiplication. Add or subtract the equations to cancel it.</p>
<p>Sometimes neither variable lines up. Multiply one or both equations first: in ${M("3x + 2y = 12")} and ${M("5x − 4y = 20")}, doubling the first gives ${M("6x + 4y = 24")}, and adding cancels y: ${M("11x = 44")}, so ${M("x = 4")} and ${M("y = 0")}.</p>
<p>Often the SAT asks for something like ${M("x + y")}. Adding or subtracting the original equations may give it directly. If ${M("2x + 7y = 30")} and ${M("7x + 2y = 15")}, adding gives ${M("9x + 9y = 45")}, so ${M("x + y = 5")} without finding x or y.</p>`,
      lab: { type: "steps", title: "Solve the system",
        intro: "Step through each method.",
        sets: [
          { name: "Substitution", steps: [
            ["y = 2x − 1 and 3x + 2y = 19", "y is already alone, so substitute it."],
            ["3x + 2(2x − 1) = 19", "Replace y in the second equation."],
            ["7x − 2 = 19, so x = 3", "Distribute and combine."],
            ["y = 2(3) − 1 = 5", "The solution is (3, 5). Check: 9 + 10 = 19 ✓"]] },
          { name: "Elimination", steps: [
            ["4x + 3y = 10 and 2x − 3y = 14", "The y-terms are opposites: +3y and −3y."],
            ["6x = 24", "Add the equations. y cancels."],
            ["x = 4", "Divide by 6."],
            ["16 + 3y = 10, so y = −2", "Put x into either equation. Solution (4, −2)."]] }
        ] }
    },
    {
      id: "counts", title: "How many solutions?",
      short: "Write both lines in the same form and compare. Matching left sides with different right sides means no solution.",
      body: `<div class="ch-table" role="table" aria-label="Solution counts">
<div role="row" class="ch-th"><span role="columnheader">Lines</span><span role="columnheader">Solutions</span><span role="columnheader">In standard form</span></div>
<div role="row"><span role="cell">Different slopes</span><span role="cell"><b>Exactly one</b></span><span role="cell">x and y coefficients not in the same ratio</span></div>
<div role="row"><span role="cell">Parallel</span><span role="cell"><b>None</b></span><span role="cell">Coefficients in the same ratio, constants not</span></div>
<div role="row"><span role="cell">Same line</span><span role="cell"><b>Infinitely many</b></span><span role="cell">Everything in the same ratio</span></div></div>
<p>For ${M("ax + 4y = 10")} and ${M("3x + 2y = 7")}: the y-coefficients have ratio 4 : 2 = 2, so no solution needs ${M("a = 6")} too (and 10 isn't 2 × 7, so the lines don't coincide).</p>`,
      trap: { title: "Trap: forgetting the constants", html: `<p>Equal ratios of x and y coefficients alone mean the lines are parallel <i>or</i> the same. Check the constants to decide between none and infinitely many.</p>` },
      lab: { type: "steps", title: "How many solutions?",
        intro: "Step through it.",
        sets: [
          { name: "Count", steps: [
            ["3x − 6y = 9 and x − 2y = k", "Make the x-terms match: multiply the second by 3."],
            ["3x − 6y = 3k", "The left sides are now identical."],
            ["3k ≠ 9: no solution", "Same left side, different right side means parallel lines."],
            ["3k = 9, k = 3: infinitely many", "Identical equations are the same line."]] }
        ] }
    },
    {
      id: "words", title: "Systems from word problems",
      short: "Two unknowns need two facts: usually a count and a total.",
      body: `<p>Most system word problems give a total number of items and a total cost (or weight, or points). Write one equation for each.</p>
<p>Name each variable for what it counts (\"a = adult tickets\"), not just \"x\", so you know which one the question asks for. Rate problems work the same way: if two machines run for different times, one equation can count the hours and the other the total output. After solving, reread the question: it often asks for the other variable, or for a total built from both.</p>`,
      worked: { title: "Worked example: two kinds of flowers",
        stem: "A florist sold 40 flowers, some roses at $3 each and the rest tulips at $2 each, for a total of $104. How many roses were sold?",
        steps: [
          ["Name the unknowns.", "r roses and t tulips."],
          ["Write two equations.", `Count: ${M("r + t = 40")}. Money: ${M("3r + 2t = 104")}.`],
          ["Substitute t = 40 − r.", `${M("3r + 80 − 2r = 104")}, so r = 24.`],
          ["Check and answer.", "24 roses and 16 tulips: 72 + 32 = 104 ✓. 24 roses."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Combinations instead of single values, constants that control the count, and systems hidden in words.",
      body: `<ul><li><b>Asking for a combination.</b> "What is x − y?" or "What is 2x + 2y?" Look for a quick add or subtract before solving fully.</li>
<li><b>Constants that set the count.</b> "For what value of k does the system have no solution?" Match the ratios of the x and y coefficients, and make sure the constants don't match.</li>
<li><b>Fractions and decimals.</b> Multiply an equation by a number that clears them, like 10 or the common denominator, before eliminating.</li>
<li><b>Word problems with rates.</b> Two machines, two speeds, two prices. One equation counts things; the other counts the total amount, dollars, miles or points.</li>
<li><b>Answer the question asked.</b> You find x, but the question wants y, or the total cost, or how many more of one than the other.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Elimination by hand is usually fastest. Desmos shows the crossing point instantly.",
      body: `<p>Choose the method that cancels something in one step. If neither does quickly, Desmos is a strong backup: type both equations exactly as written (Desmos accepts ${M("3x + 2y = 12")} without rearranging) and click the crossing point to read the solution.</p>
<p>Desmos also counts solutions at a glance: one crossing, parallel lines, or a single line drawn twice. For "no solution" questions with a constant, a slider for the constant lets you watch the lines become parallel.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `If ${M("x + y = 9")} and ${M("x − y = 3")}, what is the value of ${M("x")}?`, choices: ["6", "3", "9", "12"], answer: 0,
      why: ["Add the equations: 2x = 12, so x = 6.", "3 is y, not x.", "9 is x + y.", "12 is 2x; divide by 2."] },
    { lvl: "Easy", stem: `If ${M("y = 3x")} and ${M("2x + y = 25")}, what is the value of ${M("y")}?`, num: 15,
      exp: "Substitute: 2x + 3x = 25, so x = 5 and y = 15." },
    { lvl: "Medium", stem: `How many solutions does the system ${M("2x + 3y = 6")} and ${M("4x + 6y = 12")} have?`, choices: ["Infinitely many", "Zero", "Exactly one", "Exactly one, at (3, 0)"], answer: 0,
      why: ["The second equation is the first times 2: the same line.", "No solution would need a different constant after scaling.", "Exactly one needs different slopes.", "(3, 0) does work in both, since 2(3) + 3(0) = 6, but so does every other point on the shared line."] },
    { lvl: "Medium", stem: `If ${M("5x + 2y = 16")} and ${M("3x − 2y = 0")}, what is the value of ${M("x + y")}?`, num: 5,
      exp: "Add: 8x = 16, so x = 2. Then 6 − 2y = 0 gives y = 3. x + y = 5." },
    { lvl: "Medium", stem: "A school store sold 60 items, some notebooks at $4 each and the rest pens at $3 each, for a total of $210. How many notebooks did the store sell?", num: 30,
      exp: "n + p = 60 and 4n + 3p = 210. Substituting p = 60 − n: 4n + 180 − 3n = 210, so n = 30." },
    { lvl: "Hard", stem: `In the system ${M("ax + 6y = 5")} and ${M("2x + 3y = 4")}, ${M("a")} is a constant. For what value of ${M("a")} does the system have no solution?`, choices: ["4", "1", "2", "3"], answer: 0,
      why: ["The y-coefficients are in ratio 6 : 3 = 2, so a = 2 × 2 = 4. The constants (5 and 2 × 4 = 8) don't match, so the lines are parallel.", "This divides 2 by the ratio instead of multiplying: 2 ÷ 2 = 1.", "2 is the ratio of the y-coefficients, not a. With a = 2 the slopes differ, so there is one solution.", "This copies the y-coefficient 3 from the second equation. With a = 3 the slopes differ, so there is one solution."] },
    { lvl: "Medium", stem: `Which ordered pair ${M("(x, y)")} is a solution to the system ${M("2x − y = 4")} and ${M("x + 3y = 9")}?`, choices: ["(3, 2)", "(2, 0)", "(0, 3)", "(4, 4)"], answer: 0,
      why: ["6 − 2 = 4 ✓ and 3 + 6 = 9 ✓.", "It works in the first equation but gives 2 in the second, not 9.", "It works in the second equation but gives −3 in the first, not 4.", "It works in the first equation but gives 16 in the second, not 9."] },
    { lvl: "Hard", stem: `If ${M("3x + 5y = 22")} and ${M("5x + 3y = 18")}, what is the value of ${M("x − y")}?`, num: -2,
      exp: "Subtract the first equation from the second: 2x − 2y = −4, so x − y = −2. (Solving fully gives x = 1.5 and y = 3.5.)" }
  ],
  takeaway: "A solution is a point on both lines. Substitute when a variable is alone, eliminate when coefficients line up (multiplying first if needed), and add or subtract the equations when the question asks for a combination. Compare slopes and constants to count solutions without solving. For word problems, write one equation for the count and one for the total."
};
