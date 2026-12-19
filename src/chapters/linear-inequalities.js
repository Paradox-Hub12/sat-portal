// Chapter: Linear inequalities (Math, Unit 1: Algebra, chapter 2). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Linear inequalities",
  unit: "Math · Unit 1: Algebra · Chapter 2",
  minutes: 22,
  lesson: "linear-inequalities",
  next: ["slope-and-linear-equations", "Slope and linear equations"],
  intro: "Inequalities work almost exactly like equations, with one extra rule and a different kind of answer: a whole range of values instead of one. This chapter starts with what that range looks like, then covers solving, writing inequalities from words, graphing them in two variables, and the systems of inequalities that the SAT builds word problems on.",
  inShort: [
    "Solve like an equation, but flip the sign when you multiply or divide both sides by a negative.",
    "\"At least\" means ≥ and \"at most\" means ≤. Round to whole numbers in the direction the situation allows.",
    "For a two-variable inequality, the line is dashed for < or > and solid for ≤ or ≥. Test a point to see which side to shade.",
    "A system of inequalities is solved by the overlap of the shaded regions; a point must make every inequality true."
  ],
  keys: [
    { big: "÷ (−) flips", t: "The one new rule", d: "Multiplying or dividing by a negative reverses the sign." },
    { big: "≥ · ≤", t: "At least · at most", d: "The most common translations in word problems." },
    { big: "Test (0, 0)", t: "Which side?", d: "Plug in a point to decide where to shade." }
  ],
  sections: [
    {
      id: "why", title: "What an inequality says",
      short: "An inequality describes a whole range of values. On a number line, it's a ray or a segment.",
      body: `<p>An equation like ${M("x = 4")} has one answer. An inequality like ${M("x > 4")} has infinitely many: 4.1, 5, 100, and every other number bigger than 4. The set of all the numbers that work is the <b>solution set</b>.</p>
<p>On a number line, the solution set of ${M("x > 4")} is an <b>open circle</b> at 4 (4 itself doesn't count) with an arrow pointing right. For ${M("x ≥ 4")}, the circle is <b>filled in</b>, because 4 does count. A compound inequality like ${M("−1 < x ≤ 3")} is a segment between the two values, open at −1 and closed at 3.</p>
<p><b>Interval notation</b> is a shorthand for the same sets. Write the left end, a comma, then the right end. A square bracket [ or ] means the end value is included (≤ or ≥, a filled circle); a round parenthesis ( or ) means it is left out (&lt; or &gt;, an open circle). An arrow that runs forever uses ${M("∞")} or ${M("−∞")}, which always gets a parenthesis because it is not a number you can reach. So ${M("x ≥ 4")} is ${M("[4, ∞)")}, and ${M("−1 < x ≤ 3")} is ${M("(−1, 3]")}.</p>
<p>Read the symbol from the variable's point of view: ${M("x < 7")} says "x is less than 7". If the variable is on the right, as in ${M("7 > x")}, it means the same thing; rewrite it with x first to avoid confusion.</p>`,
      labs: [ { type: "explore", title: "Number line builder",
        intro: "Pick a sign, set the boundary b, then slide the test point t to see which numbers are in the solution set.",
        params: [ { k: "b", label: "Boundary b", min: -8, max: 8, v: -2 }, { k: "t", label: "Test point t", min: -10, max: 10, v: 1 } ],
        presets: [ ["x < b", { s: 0 }], ["x ≤ b", { s: 1 }], ["x > b", { s: 2 }], ["x ≥ b", { s: 3 }] ], init: { s: 3 },
        calc: "const X=v=>20+(v+10)*14; let ax=L(20,60,300,60,'ch-ghost'); for(let v=-10;v<=10;v+=2){ ax+=L(X(v),55,X(v),65,'ch-ghost')+T(X(v),82,fmt(v),'k2','middle'); } const sym=['<','≤','>','≥'][s], right=s>=2, closed=s%2===1; const ok=[t<b,t<=b,t>b,t>=b][s]; const iv=right?(closed?'[':'(')+fmt(b)+', ∞)':'(−∞, '+fmt(b)+(closed?']':')'); const ray=right?L(X(b)+6,60,300,60,'ch-hi'):L(20,60,X(b)-6,60,'ch-hi'); const arrow=right?G([[300,60],[290,54],[290,66]],'ch-dot'):G([[20,60],[30,54],[30,66]],'ch-dot'); ax=ax.replace(L(20,60,300,60,'ch-ghost'),L(20,60,X(b)-6,60,'ch-ghost')+L(X(b)+6,60,300,60,'ch-ghost')); const circ=closed?O(X(b),60,6,'ch-dot'):O(X(b),60,6,'ch-tri'); return {ax,X,sym,ok,iv,ray,arrow,circ,closed};",
        read: [ ["k0", "x ${sym} ${fmt(b)}"], ["k2", "interval ${iv}"], ["k1", "t = ${fmt(t)}: ${ok?'true':'false'}"] ],
        note: "${closed?'Filled circle: b itself makes it true.':'Open circle: b itself is not included.'} Check: ${fmt(t)} ${sym} ${fmt(b)} is ${ok?'true, so '+fmt(t)+' is in the solution set':'false, so '+fmt(t)+' is outside it'}.",
        svg: { w: 320, h: 100, alt: "Number line with the solution ray shaded", t: "${ax}${ray}${arrow}${circ}${O(X(t),36,5,ok?'ch-dot':'ch-ghost')}${L(X(t),42,X(t),54,'ch-ghost')}${T(X(t),24,'t','k0','middle')}" } } ]
    },
    {
      id: "solve", title: "Solving an inequality",
      short: "Use the same moves as an equation. Flip the sign only when you multiply or divide by a negative number.",
      body: `<p>${M("2x + 5 < 17")} solves just like an equation: ${M("2x < 12")}, so ${M("x < 6")}. The answer is every number less than 6.</p>
<p><b>The one new rule:</b> multiplying or dividing both sides by a negative number <b>reverses</b> the inequality sign. Here is why. Start with ${M("3 < 8")} and multiply both sides by ${M("−2")}: you get ${M("−6")} and ${M("−16")}. Owing $16 is worse than owing $6, so now ${M("−6 > −16")}: the smaller number has become the larger one. A negative multiplier always swaps the order like this, so the sign has to swap too. Adding or subtracting, even a negative number, shifts both sides by the same amount, so their order never changes.</p>
<p>A <b>compound inequality</b> like ${M("−1 ≤ 2x − 5 < 7")} has three parts. Do every move to all three parts at once.</p>
<div class="ch-worked"><p><b>AND versus OR.</b> ${M("x ≥ −1")} and ${M("x ≤ 4")} keeps only the overlap, ${M("−1 ≤ x ≤ 4")}. ${M("x < −3")} or ${M("x > 2")} keeps everything in either piece: two separate rays. An AND with no overlap, like ${M("x > 5")} and ${M("x < 1")}, has no solution at all.</p></div>`,
      more: `<p><b>Two inequalities that share a variable.</b> If ${M("2x − 1 < y")} and ${M("y < 9")}, then y sits between them: ${M("2x − 1 < y < 9")}. That can only happen if ${M("2x − 1 < 9")}, so ${M("x < 5")}. Write the shared variable in the middle, then drop it.</p>`,
      lab: { type: "steps", title: "Inequality walkthrough",
        intro: "Step through each one and watch for the flip.",
        sets: [
          { name: "Flip", steps: [
            ["−4x + 3 > 19", "Start. Subtract 3 from both sides."],
            ["−4x > 16", "Now divide by −4. Dividing by a negative flips the sign."],
            ["x < −4", "> became <. Check with x = −5: 20 + 3 = 23 > 19 ✓"]] },
          { name: "Three parts", steps: [
            ["−1 ≤ 2x − 5 < 7", "Start. Add 5 to all three parts."],
            ["4 ≤ 2x < 12", "Divide all three parts by 2 (positive, so no flip)."],
            ["2 ≤ x < 6", "x can be 2, or anything up to but not including 6."]] },
          { name: "From words", steps: [
            ["A student has 96 points and needs at least 150. Each quiz is worth 9 points.", "Let q be the number of quizzes, assuming full marks on each."],
            ["96 + 9q ≥ 150", "\"At least 150\" means ≥ 150."],
            ["9q ≥ 54", "Subtract 96."],
            ["q ≥ 6", "The student needs at least 6 more quizzes."]] }
        ] },
      trap: { title: "Trap: forgetting to flip", html: `<p>${M("−3x ≤ 12")}.</p><p><span class="ch-no">Wrong:</span> ${M("x ≤ −4")}.<br><span class="ch-yes">Right:</span> ${M("x ≥ −4")}. Quick check: x = 0 works in the original (0 ≤ 12), and 0 ≥ −4 ✓.</p>` },
      labs: [ { type: "explore", title: "AND or OR?",
        intro: "Set two rays and choose how to join them. The bottom row shows the solution set.",
        params: [ { k: "a", label: "Bound for A", min: -8, max: 8, v: -1 }, { k: "c", label: "Bound for B", min: -8, max: 8, v: 4 } ],
        toggles: [ { k: "ga", label: "A uses ≥ (off: ≤)", v: true }, { k: "gb", label: "B uses ≥ (off: ≤)", v: false }, { k: "or", label: "Join with OR", v: false } ],
        presets: [ ["Overlap", { a: -1, c: 4, ga: true, gb: false, or: false }], ["No solution", { a: 3, c: -2, ga: true, gb: false, or: false }], ["Two rays", { a: -3, c: 2, ga: false, gb: true, or: true }], ["All numbers", { a: 2, c: -1, ga: false, gb: true, or: true }] ],
        calc: "const X=v=>20+(v+10)*14; let ax=L(20,60,300,60,'ch-ghost'); for(let v=-10;v<=10;v+=2){ ax+=L(X(v),55,X(v),65,'ch-ghost')+T(X(v),82,fmt(v),'k2','middle'); } const I=(g,v)=>g?[v,Infinity]:[-Infinity,v]; const A=I(ga,a), B=I(gb,c); let S; if(!or){ const lo=Math.max(A[0],B[0]), hi=Math.min(A[1],B[1]); S=lo<=hi?[[lo,hi]]:[]; } else { const P=[A,B].sort((p,q)=>p[0]-q[0]); S=P[1][0]<=P[0][1]?[[P[0][0],Math.max(P[0][1],P[1][1])]]:P; } const xs=v=>v===Infinity?300:v===-Infinity?20:X(v); const draw=(iv,y)=>L(xs(iv[0]),y,xs(iv[1]),y,'ch-hi')+(isFinite(iv[0])?O(X(iv[0]),y,5,'ch-dot'):'')+(isFinite(iv[1])?O(X(iv[1]),y,5,'ch-dot'):''); const txt=iv=>isFinite(iv[0])&&isFinite(iv[1])?(iv[0]===iv[1]?'x = '+fmt(iv[0]):fmt(iv[0])+' ≤ x ≤ '+fmt(iv[1])):isFinite(iv[0])?'x ≥ '+fmt(iv[0]):isFinite(iv[1])?'x ≤ '+fmt(iv[1]):'all real numbers'; const ans=S.length?S.map(txt).join(' or '):'no solution'; return {ax,ans,rows:draw(A,16)+draw(B,36)+S.map(iv=>draw(iv,60)).join(''),A,B,txt};",
        read: [ ["k2", "A: ${txt(A)}"], ["k2", "B: ${txt(B)}"], ["k1", "${or?'A or B':'A and B'}: ${ans}"] ],
        note: "${or?'OR keeps every number that works for at least one of them.':'AND keeps only the numbers that work for both: the overlap.'}",
        svg: { w: 320, h: 100, alt: "Two rays and their combined solution set", t: "${ax}${T(8,20,'A','k2','middle')}${T(8,40,'B','k2','middle')}${rows}" } } ]
    },
    {
      id: "words", title: "Writing inequalities from words",
      short: "Translate the limit, solve, then round the way the situation allows.",
      body: `<div class="ch-table" role="table" aria-label="Words to inequality signs">
<div role="row" class="ch-th"><span role="columnheader">Words</span><span role="columnheader">Sign</span></div>
<div role="row"><span role="cell">at least, no less than, minimum</span><span role="cell">≥</span></div>
<div role="row"><span role="cell">at most, no more than, maximum, up to</span><span role="cell">≤</span></div>
<div role="row"><span role="cell">more than, exceeds</span><span role="cell">&gt;</span></div>
<div role="row"><span role="cell">fewer than, less than</span><span role="cell">&lt;</span></div></div>
<p>Counts of people or objects must be whole numbers. If ${M("b ≤ 7.6")} boxes fit, the answer is 7, not 8: rounding up would break the limit. If you need ${M("n ≥ 4.2")} more sales to reach a goal, round up to 5: 4 sales would fall short.</p>`,
      worked: { title: "Worked example: a budget",
        stem: "A gardener has $60. Bags of soil cost $7 each, and a trowel costs $11. If the gardener buys one trowel, what is the greatest number of bags of soil the gardener can buy?",
        steps: [
          ["Write the inequality.", `Cost must be at most 60: ${M("7b + 11 ≤ 60")}.`],
          ["Solve.", `${M("7b ≤ 49")}, so ${M("b ≤ 7")}.`],
          ["Answer.", "7 bags (7 × 7 + 11 = 60, exactly the budget)."]] },
      labs: [ { type: "choices", title: "Translate, then solve",
        intro: "Find the clue phrase, build the inequality, then decide how the answer should be rounded. Tap every choice.",
        sets: [
          { name: "Base plus bonus", stem: `<p>A music teacher is paid $320 a week plus $25 for each new student who enrolls. The teacher wants to be paid at least $470 this week. Which inequality describes n, the number of new students?</p>`,
            choices: [["320 + 25n ≥ 470, so n ≥ 6", true, "\"At least\" is ≥. 25n ≥ 150, so n ≥ 6."], ["320 + 25n ≤ 470, so n ≤ 6", false, "\"At least\" means ≥, not ≤."], ["320n + 25 ≥ 470", false, "This pays the $320 for every student and the $25 once: the fixed amount and the rate are swapped."], ["25(320 + n) ≥ 470", false, "The $25 is paid per student; it does not multiply the base pay."]] },
          { name: "Elevator", stem: `<p>A freight elevator holds at most 1,000 kg. The operator weighs 80 kg, and each box weighs 35 kg. What is the greatest number of boxes the operator can take?</p>`,
            choices: [["26", true, "80 + 35b ≤ 1,000 gives b ≤ 26.28…, and a count rounds down."], ["27", false, "27 boxes would make 80 + 945 = 1,025 kg, over the limit. Round down."], ["28", false, "That ignores the operator's 80 kg."], ["26.3", false, "You can't take part of a box."]] },
          { name: "Fourth score", stem: `<p>Ana scored 78, 85 and 90 on three tests. What is the lowest score on a fourth test that gives an average of at least 85?</p>`,
            choices: [["87", true, "(253 + x)/4 ≥ 85, so 253 + x ≥ 340 and x ≥ 87."], ["85", false, "Her first three average 84.33, so she needs more than 85 to pull the average up."], ["86", false, "253 + 86 = 339, which averages 84.75: just short."], ["92", false, "That would be enough, but it isn't the lowest score that works."]] },
          { name: "Strict sign", stem: `<p>A tutor earns $18 an hour and needs to earn more than $250 this week. What is the least whole number of hours she can work?</p>`,
            choices: [["14", true, "18h > 250 gives h > 13.88…; 14 hours earns $252."], ["13", false, "13 hours earns only $234."], ["13.9", false, "Hours must be whole here; round up so the goal is actually met."], ["15", false, "15 works, but 14 already does."]] }
        ] } ]
    },
    {
      id: "graphs", title: "Inequalities in two variables",
      short: "Graph the boundary line, dashed or solid, then shade the side where the inequality is true.",
      body: `<p>${M("y > 2x − 1")} is true for a whole region of points. To graph it:</p>
<ol><li>Graph the line ${M("y = 2x − 1")}. Make it <b>dashed</b> for &lt; or &gt; (points on the line don't count) and <b>solid</b> for ≤ or ≥.</li>
<li>Test a point not on the line, usually ${M("(0, 0)")}: ${M("0 > −1")} is true, so shade the side containing the origin.</li></ol>
<p>When the SAT asks which point is a solution, just substitute each choice. For a <b>system</b> of inequalities, a point must make every inequality true.</p>`,
      worked: { title: "Worked example: which side?",
        stem: `Which describes the graph of ${M("3x + 2y < 12")}?`,
        steps: [
          ["Find the boundary.", `${M("3x + 2y = 12")} crosses the axes at (4, 0) and (0, 6).`],
          ["Dashed or solid?", "The sign is <, so the line is dashed."],
          ["Test (0, 0).", `${M("0 < 12")} is true.`],
          ["Shade.", "Shade the side of the dashed line that contains the origin, below and to the left of the line."]] },
      labs: [ { type: "explore", title: "Region tester",
        intro: "Pick an inequality or a system, then move the test point with the sliders. A dashed line is not included; a solid line is.",
        params: [ { k: "px", label: "Test point x", min: -6, max: 6, v: 0 }, { k: "py", label: "Test point y", min: -6, max: 6, v: 0 } ],
        presets: [ ["y < ½x + 2", { md: 0 }], ["4x − 2y ≥ 6", { md: 1 }], ["System", { md: 2 }] ], init: { md: 0 },
        calc: "let rows; if(md===0) rows=[['y < ½x + 2', py<0.5*px+2, fmt(py)+' < '+fmt(0.5*px+2)]]; else if(md===1) rows=[['4x − 2y ≥ 6', 4*px-2*py>=6, fmt(4*px-2*py)+' ≥ 6']]; else rows=[['y > −x + 1', py>-px+1, fmt(py)+' > '+fmt(-px+1)],['y ≤ 2x + 2', py<=2*px+2, fmt(py)+' ≤ '+fmt(2*px+2)]]; const all=rows.every(r=>r[1]); return {rows,all,chk:rows.map(r=>r[0]+': '+r[2]+(r[1]?' ✓':' ✗')).join('; ')};",
        read: [ ["k1", "${pt(px,py)} is ${all?'a solution':'not a solution'}"] ],
        note: "${chk}. ${md===1?'Solving for y means dividing by −2, so the sign flips: y ≤ 2x − 3, and the shading goes below the line.':md===2?'A system needs every inequality to be true: the solutions are where the shadings overlap.':'Strict <, so the line is dashed and points on it do not count.'}",
        graph: { x: [-6, 6], y: [-6, 6], sx: 2, sy: 2, fns: [ { f: "0.5*x+2", c: 0, dash: true, shade: "below", when: "md===0" }, { f: "2*x-3", c: 0, shade: "below", when: "md===1" }, { f: "-x+1", c: 0, dash: true, shade: "above", when: "md===2" }, { f: "2*x+2", c: 1, shade: "below", when: "md===2" } ], pts: "[[px,py,pt(px,py),all?'k2':'k3']]" } } ]
    },
    {
      id: "systems", title: "Systems of inequalities",
      short: "The solution region is where all the shaded regions overlap.",
      body: `<p>Word problems with two limits, like a budget and a time limit, become a <b>system</b> of inequalities. Graph each one and shade; the solutions are the points in the region where <i>all</i> the shadings overlap. To test a point, check it in every inequality; one failure rules it out.</p>
<p>Example: a club sells muffins for $2 and cookies for $1. It wants at least $40 and can bake at most 30 items. With m muffins and c cookies: ${M("2m + c ≥ 40")} and ${M("m + c ≤ 30")}. Is (12, 15) a solution? ${M("24 + 15 = 39")}, which is not at least 40, so no. Is (15, 12)? ${M("30 + 12 = 42 ≥ 40")} ✓ and ${M("27 ≤ 30")} ✓, so yes.</p>
<p>The greatest or least value of something often happens at a corner of the region, where two boundary lines meet. Solving the two boundary equations together finds that corner.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Negative coefficients, rounding in context, and constants that control the region.",
      body: `<ul><li><b>Hidden negatives.</b> ${M("5 − 3x ≥ 20")} needs a flip when you divide by −3. The x-term doesn't have to be first for the rule to apply.</li>
<li><b>Rounding.</b> "Greatest number of items" rounds down; "least number needed" rounds up. A decimal answer is almost never right in a counting problem.</li>
<li><b>Which inequality models the situation?</b> Check the direction (≥ or ≤) and that each term has the right units, like dollars per item times items.</li>
<li><b>Constants in the system.</b> "For which k does the system have no solution?" Picture the regions. Two parallel boundaries with the shading facing away from each other leave no overlap.</li>
<li><b>Graph matching.</b> Use the y-intercept, the slope, dashed versus solid, and a test point, in that order.</li></ul>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Solve by hand in seconds. For two-variable inequalities, Desmos draws and shades them for you.",
      body: `<p>One-variable inequalities take about as long as equations. After solving, test one value from your answer in the original inequality; it catches a missed flip immediately.</p>
<p>Desmos graphs inequalities directly: type ${M("y > 2x − 1")} and it draws a dashed line and shades the correct side (here, above the line). Type a second inequality and the overlap appears darker. To test a point, type it as ${M("(15, 12)")} and see whether it sits in the overlap.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Situation</th><th scope="col">Type in Desmos</th><th scope="col">Desmos or paper?</th></tr></thead><tbody>
<tr><td>Solve for one variable</td><td>7 − 2x &lt; 15</td><td>Pencil. It takes two lines; graphing is only worth it to double-check the boundary at −4.</td></tr>
<tr><td>Shade a two-variable inequality</td><td>5x + 3y ≤ 15</td><td>Desmos. You skip solving for y, so there is no chance of a missed flip.</td></tr>
<tr><td>Pick the point that solves a system</td><td>Both inequalities, then the choices, such as (1, 4)</td><td>Desmos. The right choice is the dot inside the darker overlap.</td></tr>
<tr><td>Find a corner of a region</td><td>Both boundaries with = signs</td><td>Desmos. Click where the lines meet to read the corner, then check it against the question.</td></tr>
</tbody></table></div>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which inequality is equivalent to ${M("18 − 4x > 6")}?`, choices: [`${M("x < 3")}`, `${M("x > 3")}`, `${M("x < −3")}`, `${M("x > −3")}`], answer: 0,
      why: ["Subtract 18: −4x > −12. Dividing by −4 flips the sign: x < 3.", "This divides by −4 but forgets to flip the sign.", "This flips the sign but gets −12 ÷ −4 wrong: a negative divided by a negative is positive.", "This forgets the flip and also gets the sign of −12 ÷ −4 wrong."] },
    { lvl: "Easy", stem: "On a number line, a solution set is drawn as an open circle at −2, a filled circle at 6, and the segment between them shaded. Which interval notation describes this set?", choices: [`${M("(−2, 6]")}`, `${M("[−2, 6)")}`, `${M("[−2, 6]")}`, `${M("(−2, 6)")}`], answer: 0,
      why: ["Open circle means −2 is left out: parenthesis. Filled circle means 6 is included: bracket. This is −2 < x ≤ 6.", "The bracket and parenthesis are swapped: this includes −2 and leaves out 6.", "This includes −2, but the open circle leaves it out.", "This leaves out 6, but the filled circle includes it."] },
    { lvl: "Easy", stem: `Which value of ${M("x")} is a solution to ${M("2x − 7 > 9")}?`, choices: ["9", "8", "0", "−9"], answer: 0,
      why: ["2x > 16, so x > 8. 9 is greater than 8.", "x must be greater than 8; 2(8) − 7 = 9 is not greater than 9.", "2(0) − 7 = −7, not greater than 9.", "2(−9) − 7 = −25, not greater than 9."] },
    { lvl: "Medium", stem: `Which point is in the solution set of ${M("y > x + 1")}?`, choices: ["(2, 4)", "(0, 0)", "(1, 2)", "(3, 3)"], answer: 0,
      why: ["4 > 2 + 1 = 3 ✓.", "0 > 0 + 1 = 1 is false. The origin is not always on the shaded side.", "2 > 2 is false: the point is on the dashed line.", "3 > 4 is false."] },
    { lvl: "Medium", stem: `How many integers ${M("x")} satisfy ${M("−2 < 3x + 4 ≤ 13")}?`, num: 5,
      exp: "Subtract 4: −6 < 3x ≤ 9. Divide by 3: −2 < x ≤ 3. The integers are −1, 0, 1, 2, 3." },
    { lvl: "Medium", stem: "A charity has raised $1,350 so far and needs to raise at least $4,000 in total. Each runner it signs up for a sponsored race brings in $180. What is the least number of runners it needs to sign up to reach its goal?", num: 15,
      exp: "1,350 + 180r ≥ 4,000, so 180r ≥ 2,650 and r ≥ 14.72…. A count of runners must round up: 14 runners bring the total to only $3,870, while 15 bring it to $4,050." },
    { lvl: "Medium", stem: "The graph of an inequality in the xy-plane shows a dashed line through the points (0, 2) and (3, −4). The region that contains the origin is shaded. Which inequality is shown?", choices: [`${M("y < −2x + 2")}`, `${M("y > −2x + 2")}`, `${M("y ≤ −2x + 2")}`, `${M("y < 2x + 2")}`], answer: 0,
      why: ["The slope is (−4 − 2)/(3 − 0) = −2 and the y-intercept is 2. Dashed means strict, and (0, 0) gives 0 < 2, true, so the origin's side is shaded.", "Testing (0, 0) gives 0 > 2, which is false, so this would shade the side without the origin.", "≤ would need a solid line, but the line is dashed.", "The line falls from (0, 2) to (3, −4), so the slope is −2, not 2."] },
    { lvl: "Medium", stem: "On a number line, the solution set of an inequality is shown as a filled-in circle at −3 with an arrow pointing to the right. Which inequality has this solution set?", choices: [`${M("4 − 2x ≤ 10")}`, `${M("4 − 2x ≥ 10")}`, `${M("2x + 4 ≤ −2")}`, `${M("2x − 4 > −10")}`], answer: 0,
      why: ["−2x ≤ 6, and dividing by −2 flips the sign: x ≥ −3, a filled circle at −3 going right.", "This gives x ≤ −3, which points left.", "This gives x ≤ −3, which points left.", "This gives x > −3, with an open circle at −3."] },
    { lvl: "Medium", stem: "Which of the following describes all solutions to −3 ≤ 2x + 5 < 11?", choices: ["−4 ≤ x < 3", "−4 < x ≤ 3", "1 ≤ x < 8", "x ≥ −4"], answer: 0,
      why: ["Subtract 5 from all three parts: −8 ≤ 2x < 6. Divide by 2: −4 ≤ x < 3. No flip, so each sign keeps its type.", "The open and closed ends got swapped. ≤ stays with −4.", "That adds 5 to each part instead of subtracting it.", "That drops the upper limit; x must also be less than 3."] },
    { lvl: "Hard", stem: `The point ${M("(a, 2a)")} is a solution to the system ${M("y ≤ −x + 6")} and ${M("y > x")}. Which could be the value of ${M("a")}?`, choices: ["2", "3", "0", "−1"], answer: 0,
      why: ["4 ≤ −2 + 6 = 4 ✓ and 4 > 2 ✓.", "6 ≤ 3 is false.", "0 > 0 is false: the point is on the dashed line y = x.", "−2 > −1 is false."] },
    { lvl: "Hard", stem: `In the system ${M("y ≥ 2x + 5")} and ${M("y ≤ 2x + k")}, ${M("k")} is a constant. What is the least value of ${M("k")} for which the system has at least one solution?`, num: 5,
      exp: "The boundaries are parallel lines. A point must have 2x + 5 ≤ y ≤ 2x + k, which is possible only if 2x + 5 ≤ 2x + k, so k ≥ 5. When k = 5, the solutions are the points on the line y = 2x + 5." },
    { lvl: "Hard", stem: `If ${M("x < 3y − 4")} and ${M("y ≤ 6")}, what is the greatest possible integer value of ${M("x")}?`, num: 13, exp: "y is at most 6, so 3y − 4 is at most 3(6) − 4 = 14. Then x < 3y − 4 ≤ 14, so x < 14. The greatest integer less than 14 is 13 (for example, y = 6 and x = 13, since 13 < 14)." }
  ],
  takeaway: "An inequality describes a range of values. Solve it like an equation, flipping the sign when you multiply or divide by a negative. Translate \"at least\" and \"at most\" carefully, round the way the situation allows, test a point to decide where to shade, and for a system, find where every region overlaps."
};
