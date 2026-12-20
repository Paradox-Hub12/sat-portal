// Chapter: Linear equations in one variable (Math, Unit 1: Algebra, chapter 1).
// Drawn by assets/chapter.js; built by tools/build-pages.js into /study/chapters/<slug>/.
// All wording and examples are original to this site.
// In `check`, `answer` is the index of the right choice as written; the page reshuffles choices on every visit.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Linear equations in one variable",
  unit: "Math · Unit 1: Algebra · Chapter 1",
  minutes: 15,
  lesson: "linear-equations-one-variable",
  next: ["linear-inequalities", "Linear inequalities"],
  intro: "This is the full chapter: the why behind every step, the ways the SAT makes these equations harder, and when Desmos is faster than doing it by hand. Short on time? The quick lesson covers the core in 10 minutes.",
  inShort: [
    "Do the same thing to both sides, and undo operations in reverse order.",
    "Clear parentheses, fractions and decimals first, then solve.",
    "Read what the question asks for: x, an expression like 2x − 3, or a constant.",
    "If x cancels out: a false statement means no solution, a true one means infinitely many."
  ],
  keys: [
    { big: "Both sides", t: "One rule", d: "Every move you make on one side of the = sign, you make on the other." },
    { big: "Last in, first out", t: "Reverse order", d: "Undo the last thing done to x first, usually + or −, then × or ÷." },
    { big: "1, 0 or ∞", t: "Solution count", d: "Compare the x-terms and the numbers on each side to know how many answers exist." }
  ],
  sections: [
    {
      id: "balance", title: "Keep the equation balanced",
      short: "Whatever you do to one side, do to the other. Peel off what was done to x, starting with the last step.",
      body: `<p>An equation like ${M("4x − 5 = 23")} says two amounts weigh the same. It is <b>linear</b> because x appears only to the first power: no ${M("x²")}, no x in a denominator. Solving it means finding the value of x that keeps both sides level, and the goal is to <b>isolate</b> x: get it alone on one side. You can add, subtract, multiply or divide, as long as you do it to <b>both sides</b> (and never divide by 0).</p>
<p>Which move comes first? Think about how the expression was built. In ${M("4x − 5")}, x was multiplied by 4 and then 5 was subtracted. To take it apart, go backward with <b>inverse operations</b>, the moves that cancel each other (adding undoes subtracting, dividing undoes multiplying): add 5 first, then divide by 4.</p>
<p>When x appears on both sides, move the smaller x-term first. That keeps the coefficient positive and the arithmetic simple.</p>`,
      lab: { type: "balance", title: "Balance lab",
        intro: "Pick a move. A right move keeps the scale level. A wrong move tips it and tells you why.",
        sets: [
          { name: "One step", stages: [
            { L: "x − 9", R: "4", moves: [["Add 9 to both sides", 1, "x", "13", "Level. x − 9 + 9 = 4 + 9, so x = 13."], ["Subtract 9 from both sides", 0, "x − 18", "−5", "That moves x further away. To undo − 9, add 9."], ["Add 9 to the left side only", 0, "x", "4", "Tipped. The left side grew by 9 but the right didn't, so x = 4 is false."]] },
            { L: "x", R: "13", done: "Check: 13 − 9 = 4 ✓" }] },
          { name: "Two steps", stages: [
            { L: "4x − 5", R: "23", moves: [["Add 5 to both sides", 1, "4x", "28", "Level. The − 5 happened last, so it comes off first."], ["Divide both sides by 4", 0, "x − 5/4", "23/4", "Allowed, but now you have fractions. Undo the − 5 first."], ["Divide the 4x by 4 only", 0, "x − 5", "23", "Tipped. Only one term changed. Every term on both sides must be divided."]] },
            { L: "4x", R: "28", moves: [["Divide both sides by 4", 1, "x", "7", "Level. 28 ÷ 4 = 7."], ["Subtract 4 from both sides", 0, "4x − 4", "24", "4x means 4 times x, so it is undone by dividing, not subtracting."]] },
            { L: "x", R: "7", done: "Check: 4(7) − 5 = 23 ✓" }] },
          { name: "x on both sides", stages: [
            { L: "7y + 3", R: "2y − 12", moves: [["Subtract 2y from both sides", 1, "5y + 3", "−12", "Level. Now y is on one side only."], ["Subtract 7y from both sides", 0, "3", "−5y − 12", "That works, but leaves −5y. Moving the smaller y-term keeps things positive."], ["Subtract 3 from the left side only", 0, "7y", "2y − 12", "Tipped. Whatever leaves one side must leave the other."]] },
            { L: "5y + 3", R: "−12", moves: [["Subtract 3 from both sides", 1, "5y", "−15", "Level. −12 − 3 = −15."], ["Add 3 to both sides", 0, "5y + 6", "−9", "To undo + 3, subtract 3."]] },
            { L: "5y", R: "−15", moves: [["Divide both sides by 5", 1, "y", "−3", "Level. −15 ÷ 5 = −3."], ["Divide both sides by −5", 0, "−y", "3", "Allowed, but it leaves −y. Divide by the coefficient you see: 5."]] },
            { L: "y", R: "−3", done: "Check: 7(−3) + 3 = −18 and 2(−3) − 12 = −18 ✓" }] }
        ] },
      more: `<p><b>Undo it backward.</b> Building ${M("4x − 5")} from x is like putting on socks and then shoes. Taking them off happens in the opposite order: shoes first. The last operation applied to x is always the first one you undo.</p><p><b>Always check.</b> Put your answer back into the original equation. On the SAT this takes ten seconds and catches most sign slips.</p>`
    },
    {
      id: "cleanup", title: "Clean up before you solve",
      short: "Distribute, clear fractions with the LCD, and clear decimals with a power of 10. Then it is a two-step equation.",
      body: `<p>Many test equations are a plain two-step equation wearing extra clutter: brackets to expand, fractions, or decimals. Tidy each side first and the solving part is short. Three tidy-up moves:</p>
<ul><li><b>Distribute.</b> Multiply the number outside the parentheses by <i>every</i> term inside. A minus sign in front flips every sign: ${M("−(2x − 5) = −2x + 5")}.</li>
<li><b>Clear fractions.</b> Find the least common denominator (LCD) and multiply each side, term by term, by it. Whole numbers get multiplied too, not just the fractions. After that one step, no fractions are left.</li>
<li><b>Clear decimals.</b> Multiply every term by 10 or 100 so the decimals become whole numbers.</li></ul>`,
      lab: { type: "steps", title: "Tidy-first walkthrough",
        intro: "Step through each equation. Watch which move clears the mess.",
        sets: [
          { name: "Minus sign", steps: [
            ["9 − (2x − 5) = 3x + 4", "Start. The minus sign in front of the parentheses applies to both terms inside."],
            ["9 − 2x + 5 = 3x + 4", "Distribute the −1: −(2x) = −2x and −(−5) = +5."],
            ["14 − 2x = 3x + 4", "Combine the numbers on the left: 9 + 5 = 14."],
            ["10 = 5x", "Add 2x to both sides and subtract 4 from both sides."],
            ["x = 2", "Divide both sides by 5. Check: 9 − (4 − 5) = 10 and 3(2) + 4 = 10 ✓"]] },
          { name: "Fractions", steps: [
            ["x/3 + (x − 1)/4 = 5", "Start. The denominators are 3 and 4, so the LCD is 12."],
            ["4x + 3(x − 1) = 60", "Multiply every term by 12: 12 · x/3 = 4x, 12 · (x − 1)/4 = 3(x − 1), and 12 · 5 = 60."],
            ["4x + 3x − 3 = 60", "Distribute the 3."],
            ["7x = 63", "Combine like terms and add 3 to both sides."],
            ["x = 9", "Divide by 7. Check: 9/3 + 8/4 = 3 + 2 = 5 ✓"]] },
          { name: "Decimals", steps: [
            ["0.3x − 1.25 = 0.05x + 0.5", "Start. The most decimal places is two (hundredths), so multiply every term by 100."],
            ["30x − 125 = 5x + 50", "Every term times 100. No more decimals."],
            ["25x = 175", "Subtract 5x and add 125 on both sides."],
            ["x = 7", "Divide by 25. Check: 2.1 − 1.25 = 0.85 and 0.35 + 0.5 = 0.85 ✓"]] }
        ] },
      trap: { title: "Trap: a whole number left behind", html: `<p>To clear ${M("x/5 − 2 = 3/5")}, multiply <b>every</b> term by 5, including the 2.</p><p><span class="ch-no">Wrong:</span> ${M("x − 2 = 3")}, so x = 5.<br><span class="ch-yes">Right:</span> ${M("x − 10 = 3")}, so x = 13.</p>` }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Three twists: asking for an expression instead of x, an unknown constant, and how many solutions there are.",
      body: `<p>Solving for x is the basic skill. The harder versions check whether you can see how an equation is put together, and they often reward reading the question before doing any algebra.</p>
<p><b>1. They ask for an expression, not x.</b> If ${M("8x − 12 = 20")}, what is ${M("2x − 3")}? Notice that ${M("2x − 3")} is exactly one quarter of ${M("8x − 12")}, so it equals 20 ÷ 4 = 5. You never need x itself. Circle the target before you start, so you stop at the right moment.</p>
<p><b>2. There is an unknown constant.</b> If you are told a value of x works, substitute it straight away. For example, if x = 3 is a solution of ${M("kx − 7 = 2x + 5")}, then ${M("3k − 7 = 11")}, so k = 6.</p>
<p><b>3. They ask how many solutions.</b> Simplify both sides to the form ${M("ax + b")}, then compare:</p>
<div class="ch-table" role="table" aria-label="How many solutions">
<div role="row" class="ch-th"><span role="columnheader">Compare</span><span role="columnheader">Result</span><span role="columnheader">As graphs</span></div>
<div role="row"><span role="cell">x-coefficients differ</span><span role="cell"><b>One solution</b></span><span role="cell">Two lines cross once</span></div>
<div role="row"><span role="cell">Same x-coefficient, different numbers</span><span role="cell"><b>No solution</b> (x cancels, leaves something false)</span><span role="cell">Parallel lines</span></div>
<div role="row"><span role="cell">Both sides identical</span><span role="cell"><b>Infinitely many</b> (x cancels, leaves something true)</span><span role="cell">The same line</span></div></div>`,
      lab: { type: "explore", title: "Solution-count lab",
        intro: `Treat each side as a line. Move the sliders for ${M("a")} and ${M("c")} in ${M("ax + c = 3x − 2")} and watch the number of solutions change.`,
        params: [ { k: "a", label: "a (x-coefficient)", min: -2, max: 6, v: 1 }, { k: "c", label: "c (number on the left)", min: -6, max: 6, v: 4 } ],
        presets: [ ["One solution", { a: 1, c: 4 }], ["No solution", { a: 3, c: 2 }], ["Infinitely many", { a: 3, c: -2 }] ],
        calc: "const lhs=((a?tm(a,'x'):'')+(c?(a?' '+sg(c):fmt(c)):''))||'0'; const n=a!==3?1:c===-2?Infinity:0; const X0=n===1?(-2-c)/(a-3):0; return {lhs,n,X0,Y0:n===1?3*X0-2:0};",
        read: [ ["k0", "${lhs} = 3x − 2"], ["k1", "${n===1?'one solution: x = '+fr(X0):n===0?'no solution':'infinitely many solutions'}"] ],
        note: "${n===1?'The x-coefficients differ ('+fmt(a)+' and 3), so the lines cross once, at '+pt(X0,Y0)+'.':n===0?'Same x-coefficient, different numbers ('+fmt(c)+' and −2): the lines are parallel and never meet.':'Both sides are identical: one line drawn on top of the other.'}",
        graph: { x: [-9, 9], y: [-30, 30], sx: 3, sy: 10, fns: [ { f: "a*x+c", c: 0 }, { f: "3*x-2", c: 1, when: "n!==Infinity" }, { f: "3*x-2", c: 1, dash: true, when: "n===Infinity" } ], pts: "n===1?[[X0,Y0,'','k3']]:[]" } },
      worked: { title: "Worked example: matching constants",
        stem: `In the equation ${M("4(3x − 2) = ax + b")}, ${M("a")} and ${M("b")} are constants. The equation has infinitely many solutions. What is the value of ${M("a − b")}?`,
        steps: [
          ["Simplify the left side.", `${M("4(3x − 2) = 12x − 8")}.`],
          ["Infinitely many solutions means both sides are identical.", `So ${M("12x − 8")} must be the same expression as ${M("ax + b")}.`],
          ["Match the parts.", "x-coefficients: a = 12. Numbers: b = −8."],
          ["Answer the question asked.", `${M("a − b = 12 − (−8) = 20")}. A common slip is 12 − 8 = 4, which drops the sign of b.`]] }
    },
    {
      id: "words", title: "Turn words into an equation",
      short: "Name the unknown, translate phrase by phrase, solve, then answer the exact question.",
      body: `<p>Most word problems follow one recipe:</p>
<ol><li><b>Name the unknown</b> with a letter, and write down what it stands for.</li>
<li><b>Write other amounts in terms of it.</b> \"Three times as many\" becomes 3a. \"Five fewer\" becomes a − 5.</li>
<li><b>Translate.</b> \"Total\", \"is\" and \"equals\" become =. \"Each\" and \"per\" mean multiply. A one-time fee is added once.</li>
<li><b>Solve, then reread the question.</b> It may ask for the other quantity, or a total.</li></ol>
<p>Another setup you will see often: a total count split between two kinds of items. If 11 shirts are a mix of plain and striped, call the plain ones p; the striped ones are then ${M("11 − p")}. One letter covers both amounts. The <a href="/study/chapters/word-problems-into-algebra/#totals">word problems chapter</a> practises this pattern.</p>`,
      worked: { title: "Worked example: two kinds of ticket",
        stem: "A school drama club sells student tickets for $6 and adult tickets for $10. One group bought 3 times as many student tickets as adult tickets and paid $196 in total. How many adult tickets did the group buy?",
        steps: [
          ["Name the unknown.", "Let a be the number of adult tickets."],
          ["Write the other amount in terms of a.", "Student tickets: 3a."],
          ["Translate the cost.", `Adults cost 10a and students cost 6(3a) = 18a, so ${M("10a + 18a = 196")}.`],
          ["Solve.", `${M("28a = 196")}, so a = 7.`],
          ["Check and answer.", "7 adult and 21 student tickets: 70 + 126 = 196 ✓. The group bought 7 adult tickets. (21 is the number of student tickets, a tempting wrong answer.)"]] }
    },
    {
      id: "desmos", title: "Desmos or by hand?",
      short: "Graph y = left side and y = right side; the x-value where they cross is the answer. Use it for messy equations, not one-liners.",
      body: `<p>Every SAT Math question comes with the built-in Desmos calculator. To solve any equation in one variable without algebra:</p>
<ol><li>Type the left side as ${M("y = …")} on line 1.</li><li>Type the right side as ${M("y = …")} on line 2.</li><li>Click where the lines cross. The <b>x-coordinate</b> is the solution.</li></ol>
<p>Typing takes time, though. For a one-step or two-step equation, your pencil is faster. Desmos earns its time on decimals, ugly fractions, and equations where a sign slip is likely. More examples are in the <a href="/strategies/desmos/">Desmos guide</a>.</p>`,
      lab: { type: "compare", title: "Same equation, two ways",
        intro: "Switch between the two methods for each equation and see which is quicker.",
        sets: [
          { name: "Decimals", eq: "1.8(x − 4) = 0.6x + 3",
            hand: ["1.8x − 7.2 = 0.6x + 3", "1.2x = 10.2", "x = 8.5"],
            desmos: ["y = 1.8(x − 4)", "y = 0.6x + 3"], fl: [1.8, -7.2], fr: [0.6, 3], view: [0, 12, -8, 16], cross: [8.5, 8.1],
            verdict: "Desmos wins. The decimals make hand work slow and error-prone." },
          { name: "Simple", eq: "3x + 11 = 26",
            hand: ["3x = 15", "x = 5"],
            desmos: ["y = 3x + 11", "y = 26"], fl: [3, 11], fr: [0, 26], view: [0, 8, 0, 32], cross: [5, 26],
            verdict: "By hand wins. Two quick steps beat typing two lines." }
        ] }
    }
  ],
  check: [
    { lvl: "Easy", stem: `If ${M("7 − 3x = 22")}, what is the value of ${M("x")}?`, num: -5,
      exp: "Subtract 7: −3x = 15. Divide by −3: x = −5. Check: 7 − 3(−5) = 7 + 15 = 22 ✓" },
    { lvl: "Easy", stem: `If ${M("5(x + 4) = 2x − 7")}, what is the value of ${M("x")}?`, choices: ["−9", "−11/3", "13/3", "9"], answer: 0,
      why: ["5x + 20 = 2x − 7. Subtract 2x: 3x + 20 = −7. Subtract 20: 3x = −27, so x = −9.", "This forgets to multiply the 4 by 5 (5x + 4 = 2x − 7).", "This adds 20 to −7 instead of subtracting it: 3x = 13.", "The steps are right but the sign is lost at the end. Check: 5(9 + 4) = 65, but 2(9) − 7 = 11."] },
    { lvl: "Medium", stem: `If ${M("(2x − 1)/3 = (x + 4)/2")}, what is the value of ${M("x")}?`, choices: ["14", "6", "5", "11/4"], answer: 0,
      why: ["Multiply both sides by 6: 2(2x − 1) = 3(x + 4), so 4x − 2 = 3x + 12 and x = 14.", "This multiplies the x-terms by the LCD but not all of the numbers (4x − 2 = 3x + 4).", "This drops the denominators without multiplying: 2x − 1 = x + 4.", "This crosses the wrong way: 3(2x − 1) = 2(x + 4)."] },
    { lvl: "Medium", stem: `If ${M("6x + 9 = 33")}, what is the value of ${M("2x + 3")}?`, num: 11,
      exp: "2x + 3 is one third of 6x + 9, so it equals 33 ÷ 3 = 11. (Solving first also works: x = 4, so 2(4) + 3 = 11.)" },
    { lvl: "Medium", stem: `In the equation ${M("2(5x − k) = 10x + 14")}, ${M("k")} is a constant. The equation has infinitely many solutions. What is the value of ${M("k")}?`, choices: ["−7", "7", "−14", "14"], answer: 0,
      why: ["The left side is 10x − 2k. For the sides to match, −2k = 14, so k = −7.", "This solves 2k = 14 instead of −2k = 14, dropping the minus sign in 10x − 2k.", "This forgets to distribute the 2 to k (−k = 14).", "This forgets the 2 and the minus sign."] },
    { lvl: "Medium", stem: "Internet provider A charges a one-time installation fee of $40 plus $15 per month. Provider B charges $23 per month with no installation fee. After how many months will the total amount paid to the two providers be the same?", num: 5,
      exp: "Provider A after m months: 40 + 15m. Provider B: 23m. Set them equal: 40 + 15m = 23m, so 40 = 8m and m = 5. Check: 40 + 75 = 115 and 23 × 5 = 115 ✓" },
    { lvl: "Medium", stem: "The sum of three consecutive integers is 147. What is the largest of the three integers?", num: 50,
      exp: "Call them n, n + 1 and n + 2. Then 3n + 3 = 147, so n = 48, and the integers are 48, 49 and 50. The largest is 50 (48 is the tempting wrong answer)." },
    { lvl: "Hard", stem: `In the equation ${M("3(ax + 2) = 12x + 7")}, ${M("a")} is a constant. For what value of ${M("a")} does the equation have no solution?`, choices: ["4", "12", "−4", "1/4"], answer: 0,
      why: ["The left side is 3ax + 6. No solution needs the same x-coefficient (3a = 12, so a = 4) and different numbers (6 ≠ 7). Both hold.", "12 is the x-coefficient 3a, not a. Divide by 3.", "A negative a gives different x-coefficients, so exactly one solution.", "This divides 3 by 12 instead of 12 by 3."] }
  ],
  takeaway: "Clean up each side, gather x-terms, then undo operations in reverse order, doing every move to both sides. Then reread the question: it may want an expression, a constant, or the number of solutions."
};
