// Chapter: Systems of equations and solution counts (Math, Unit 1: Algebra, chapter 4). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Systems of equations and solution counts",
  unit: "Math · Unit 1: Algebra · Chapter 4",
  minutes: 22,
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
<p>To check a possible solution, plug it into <b>both</b> equations. A point that works in only one is on only one of the lines.</p>`,
      labs: [ { type: "explore", title: "Test a point",
        intro: "The system is x + y = 6 and 3x − 2y = 8. Move the point and check it in both equations. Only one point passes both.",
        params: [ { k: "px", label: "x", min: -2, max: 7, v: 2 }, { k: "py", label: "y", min: -3, max: 8, v: 4 } ],
        calc: "const e1=px+py, e2=3*px-2*py, ok1=e1===6, ok2=e2===8; return {e1,e2,ok1,ok2};",
        read: [ ["k1", "x + y = ${fmt(e1)} ${ok1?'✓':'✗'}"], ["k2", "3x − 2y = ${fmt(e2)} ${ok2?'✓':'✗'}"] ],
        note: "${ok1&&ok2?'Both equations are true, so '+pt(px,py)+' is the solution: the point where the lines cross.':ok1||ok2?pt(px,py)+' is on one line only, so it solves just one equation. Keep looking.':pt(px,py)+' is on neither line.'}",
        graph: { x: [-2, 7], y: [-3, 8], sx: 1, sy: 1, fns: [ { f: "6-x", c: 1 }, { f: "(3*x-8)/2", c: 2 } ], pts: "[[px,py,pt(px,py),ok1&&ok2?'k2':'k3']]" } } ]
    },
    {
      id: "methods", title: "Substitution and elimination",
      short: "Substitute an expression for one variable, or add the equations so one variable cancels.",
      body: `<p><b>Substitution</b> works best when one equation already says ${M("y = …")} or ${M("x = …")}. Replace that variable in the other equation and solve. If no variable is alone yet, look for one with a coefficient of 1 or −1 and isolate it first: ${M("4x + y = 13")} becomes ${M("y = 13 − 4x")} in one step, with no fractions.</p>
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
        ] },
      labs: [ { type: "explore", title: "Elimination lab",
        intro: "Pick a system, then choose the multipliers. When one variable's coefficients become opposites, adding the equations cancels it.",
        params: [ { k: "m1", label: "Multiply equation 1 by", min: -5, max: 5, v: 1 }, { k: "m2", label: "Multiply equation 2 by", min: -5, max: 5, v: 1 } ],
        presets: [ ["Ready to add", { a1: 2, b1: 1, c1: 9, a2: 1, b2: -1, c2: 3, m1: 1, m2: 1 }], ["Scale one equation", { a1: 4, b1: 3, c1: 5, a2: 2, b2: 1, c2: 1, m1: 1, m2: -3 }], ["Scale both equations", { a1: 6, b1: 4, c1: 2, a2: 9, b2: 7, c2: 5, m1: 3, m2: -2 }], ["Reset multipliers", { m1: 1, m2: 1 }] ], init: { a1: 2, b1: 1, c1: 9, a2: 1, b2: -1, c2: 3 },
        calc: "const eq=(a,b,c)=>((a?tm(a,'x'):'')+(b?(a?' '+sg(b,'y'):tm(b,'y')):'')||'0')+' = '+fmt(c); const A=m1*a1+m2*a2, B=m1*b1+m2*b2, C=m1*c1+m2*c2; const D=a1*b2-a2*b1, X0=(c1*b2-c2*b1)/D, Y0=(a1*c2-a2*c1)/D; let res; if(m1===0||m2===0) res='A multiplier of 0 throws an equation away. Use nonzero numbers.'; else if(A===0&&B!==0) res='x cancels: '+tm(B,'y')+' = '+fmt(C)+', so y = '+fr(C/B)+'. Put it back in to get x = '+fr(X0)+'.'; else if(B===0&&A!==0) res='y cancels: '+tm(A,'x')+' = '+fmt(C)+', so x = '+fr(C/A)+'. Put it back in to get y = '+fr(Y0)+'.'; else res='Nothing cancels yet. Make the x (or y) coefficients opposites.'; return {e1:eq(m1*a1,m1*b1,m1*c1),e2:eq(m2*a2,m2*b2,m2*c2),sum:eq(A,B,C),res,o1:eq(a1,b1,c1),o2:eq(a2,b2,c2),X0,Y0};",
        read: [ ["k2", "${o1}  and  ${o2}"], ["k0", "${e1}"], ["k0", "${e2}"], ["k1", "sum: ${sum}"] ],
        note: "${res}${(m1&&m2)&&(m1*a1+m2*a2===0||m1*b1+m2*b2===0)?' Solution: '+pt(X0,Y0)+'.':''}" } ]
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
        ] },
      labs: [ { type: "explore", title: "Cross, parallel or same line?",
        intro: "Line 1 is fixed: y = −x + 3, or x + y = 3. Set line 2's slope and intercept.",
        params: [ { k: "m", label: "Line 2 slope", min: -4, max: 4, step: 0.5, v: 2 }, { k: "b", label: "Line 2 y-intercept", min: -6, max: 6, v: -3 } ],
        presets: [ ["One solution", { m: 2, b: -3 }], ["No solution", { m: -1, b: -2 }], ["Infinitely many", { m: -1, b: 3 }] ],
        calc: "const n=m!==-1?1:b===3?Infinity:0; const X0=n===1?(3-b)/(m+1):null; return {n,X0,Y0:n===1?3-X0:null};",
        read: [ ["k0", "line 2: y = ${m===0?'':(m===1?'':m===-1?'−':fmt(m))+'x'}${b===0&&m!==0?'':(m===0?fmt(b):' '+sg(b))}"], ["k1", "${n===1?'one solution':n===0?'no solution':'infinitely many'}"] ],
        note: "${n===1?'Slopes −1 and '+fmt(m)+' differ, so the lines cross once at '+pt(X0,Y0)+'. Algebra gives a single x and y.':n===0?'Same slope, different intercepts: parallel. Algebra ends in a false statement like 0 = 5.':'Same slope and intercept: one line twice. Algebra ends in a true statement like 0 = 0.'}",
        graph: { x: [-6, 6], y: [-6, 6], sx: 2, sy: 2, fns: [ { f: "3-x", c: 1 }, { f: "m*x+b", c: 0, dash: true } ], pts: "n===1?[[X0,Y0,'','k3']]:[]" } } ]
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
<li><b>Answer the question asked.</b> You find x, but the question wants y, or the total cost, or how many more of one than the other.</li></ul>
<p><b>Infinitely many: scale the whole equation.</b> For 3x − 4y = 10 and ax − 12y = b to be the same line, the second must be 3 times the first (−4y × 3 = −12y), so a = 9 and b = 30. For "no solution", match the x and y ratios but make sure the constant does <i>not</i> scale the same way.</p>`,
      labs: [ { type: "choices", title: "Find the constant, or skip the solving",
        intro: "Tap every choice to see why it is right or wrong.",
        sets: [
          { name: "No solution", stem: `<p>For what value of k does the system 5x − 2y = 9 and kx − 6y = 4 have no solution?</p>`,
            choices: [["15", true, "y-coefficients: −6 is 3 × (−2), so the x-coefficient must be 3 × 5 = 15. The constants (9 × 3 = 27, not 4) don't match, so the lines are parallel."], ["5", false, "That keeps the same x-coefficient, but the y-coefficients are in a 3 : 1 ratio."], ["−15", false, "The sign must stay the same to keep the slopes equal."], ["12", false, "That makes the x ratio 12/5 = 2.4, but the y ratio is 3. Both ratios must match."]] },
          { name: "Mixed forms", stem: `<p>The system y = (3/4)x − 2 and 3x − 4y = c has infinitely many solutions. What is c?</p>`,
            choices: [["8", true, "Put the first equation in the same form. Multiply by 4: 4y = 3x − 8. Move the y-term: 3x − 4y = 8. Identical lines need c = 8."], ["−8", false, "A sign slip while moving terms: 4y = 3x − 8 gives 3x − 4y = 8, not −8."], ["−2", false, "That is the first line's y-intercept. Rewrite the first equation in the form 3x − 4y = … before comparing constants."], ["Any value except 8", false, "That describes no solution. Every c other than 8 makes the lines parallel."]] },
          { name: "Add and divide", stem: `<p>If 5x + 2y = 19 and 2x + 5y = 16, what is x + y?</p>`,
            choices: [["5", true, "Add the equations: 7x + 7y = 35, so x + y = 5. No need to find x and y."], ["35", false, "That is 7(x + y). Divide by 7."], ["3", false, "That's x alone (x = 3, y = 2), not x + y."], ["1", false, "Subtracting gives 3x − 3y = 3, which is x − y = 1."]] }
        ] } ]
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
    { lvl: "Medium", stem: `Which ordered pair ${M("(x, y)")} is a solution to the system ${M("2x − y = 4")} and ${M("x + 3y = 9")}?`, choices: ["(3, 2)", "(2, 0)", "(0, 3)", "(4, 4)"], answer: 0,
      why: ["6 − 2 = 4 ✓ and 3 + 6 = 9 ✓.", "It works in the first equation but gives 2 in the second, not 9.", "It works in the second equation but gives −3 in the first, not 4.", "It works in the first equation but gives 16 in the second, not 9."] },
    { lvl: "Medium", stem: "A theater sold 250 tickets for $2,450 in total. Adult tickets cost $12 and student tickets cost $7. How many more adult tickets than student tickets were sold?", choices: ["30", "110", "140", "15"], answer: 0,
      why: ["a + s = 250 and 12a + 7s = 2,450. Substitute s = 250 − a: 5a + 1,750 = 2,450, so a = 140 and s = 110. 140 − 110 = 30.", "That's the number of student tickets.", "That's the number of adult tickets; the question asks how many more.", "This compares the 140 adult tickets with half of all the tickets (125) instead of with the 110 student tickets."] },
    { lvl: "Hard", stem: `In the system ${M("ax + 6y = 5")} and ${M("2x + 3y = 4")}, ${M("a")} is a constant. For what value of ${M("a")} does the system have no solution?`, choices: ["4", "1", "2", "3"], answer: 0,
      why: ["The y-coefficients are in ratio 6 : 3 = 2, so a = 2 × 2 = 4. The constants (5 and 2 × 4 = 8) don't match, so the lines are parallel.", "This divides 2 by the ratio instead of multiplying: 2 ÷ 2 = 1.", "2 is the ratio of the y-coefficients, not a. With a = 2 the slopes differ, so there is one solution.", "This copies the y-coefficient 3 from the second equation. With a = 3 the slopes differ, so there is one solution."] },
    { lvl: "Hard", stem: `If ${M("3x + 5y = 22")} and ${M("5x + 3y = 18")}, what is the value of ${M("x − y")}?`, num: -2,
      exp: "Subtract the first equation from the second: 2x − 2y = −4, so x − y = −2. (Solving fully gives x = 1.5 and y = 3.5.)" },
    { lvl: "Hard", stem: "The system 6x + 2y = 7 and ax + 8y = b, where a and b are constants, has infinitely many solutions. What is the value of a + b?", num: 52, exp: "Infinitely many solutions means the second equation is a multiple of the first. 2y × 4 = 8y, so multiply everything by 4: 24x + 8y = 28. Then a = 24 and b = 28, and a + b = 52." }
  ],
  takeaway: "A solution is the one point on both lines: substitute when a variable is alone, eliminate when coefficients line up, and add or subtract the equations when the question wants a combination. Compare slopes and constants to count solutions without solving, and for word problems write one equation for the count and one for the total."
};
