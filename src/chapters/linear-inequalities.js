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
<p>The new rule: multiplying or dividing both sides by a negative <b>reverses</b> the inequality. Why? ${M("2 < 5")} is true, but ${M("−2 < −5")} is false; negatives swap the order, so the sign must swap too.</p>
<p>A <b>compound inequality</b> like ${M("−1 ≤ 2x − 5 < 7")} has three parts. Do every move to all three parts at once.</p>
<p><b>Why the flip?</b> 2 &lt; 5 is true. Multiply both by −1 and you get −2 and −5, which sit as mirror images across 0: now −2 is to the <i>right</i> of −5, so −2 &gt; −5. Adding or subtracting, even a negative number, slides both sides the same way, so the order never changes.</p>
<p><b>AND versus OR.</b> "x ≥ −1 and x ≤ 4" keeps only the overlap, −1 ≤ x ≤ 4. "x &lt; −3 or x &gt; 2" keeps everything in either piece: two separate rays. An AND with no overlap, like x &gt; 5 and x &lt; 1, has no solution at all.</p>
<p><b>Chaining.</b> If y &gt; 4 and y &lt; 3x − 2, then 4 &lt; y &lt; 3x − 2, which forces 4 &lt; 3x − 2, so x &gt; 2.</p>`,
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
          { name: "Commission", stem: `<p>A salesperson earns $900 a month plus 15% of her sales s. She wants to earn at least $1,500 this month. Which inequality describes s?</p>`,
            choices: [["900 + 0.15s ≥ 1,500, so s ≥ 4,000", true, "\"At least\" is ≥. 0.15s ≥ 600, so s ≥ 4,000."], ["900 + 0.15s ≤ 1,500, so s ≤ 4,000", false, "\"At least\" means ≥, not ≤."], ["900 + 15s ≥ 1,500, so s ≥ 40", false, "15% is 0.15, not 15."], ["0.15(900 + s) ≥ 1,500", false, "The 15% applies only to sales, not to the base pay."]] },
          { name: "Elevator", stem: `<p>A freight elevator holds at most 1,000 kg. The operator weighs 80 kg, and each box weighs 35 kg. What is the greatest number of boxes the operator can take?</p>`,
            choices: [["26", true, "80 + 35b ≤ 1,000 gives b ≤ 26.28…, and a count rounds down."], ["27", false, "27 boxes would make 80 + 945 = 1,025 kg, over the limit. Round down."], ["28", false, "That ignores the operator's 80 kg."], ["26.3", false, "You can't take part of a box."]] },
          { name: "Test average", stem: `<p>Ana scored 78, 85 and 90 on three tests. What is the lowest score on a fourth test that gives an average of at least 85?</p>`,
            choices: [["87", true, "(253 + x)/4 ≥ 85, so 253 + x ≥ 340 and x ≥ 87."], ["85", false, "Her first three average 84.33, so she needs more than 85 to pull the average up."], ["86", false, "253 + 86 = 339, which averages 84.75: just short."], ["92", false, "That would be enough, but it isn't the lowest score that works."]] },
          { name: "Strict sign", stem: `<p>A tutor earns $18 an hour and needs to earn more than $250 this week. What is the least whole number of hours she can work?</p>`,
            choices: [["14", true, "18h > 250 gives h > 13.9; 14 hours earns $252."], ["13", false, "13 hours earns only $234."], ["13.9", false, "Hours must be whole here; round up so the goal is actually met."], ["15", false, "15 works, but 14 already does."]] }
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
        presets: [ ["y < x + 3", { md: 0 }], ["4x − 2y ≥ 6", { md: 1 }], ["System", { md: 2 }] ], init: { md: 0 },
        calc: "let rows; if(md===0) rows=[['y < x + 3', py<px+3, fmt(py)+' < '+fmt(px+3)]]; else if(md===1) rows=[['4x − 2y ≥ 6', 4*px-2*py>=6, fmt(4*px-2*py)+' ≥ 6']]; else rows=[['y > −x + 1', py>-px+1, fmt(py)+' > '+fmt(-px+1)],['y ≤ 2x + 2', py<=2*px+2, fmt(py)+' ≤ '+fmt(2*px+2)]]; const all=rows.every(r=>r[1]); return {rows,all,chk:rows.map(r=>r[0]+': '+r[2]+(r[1]?' ✓':' ✗')).join('; ')};",
        read: [ ["k1", "${pt(px,py)} is ${all?'a solution':'not a solution'}"] ],
        note: "${chk}. ${md===1?'Solving for y means dividing by −2, so the sign flips: y ≤ 2x − 3, and the shading goes below the line.':md===2?'A system needs every inequality to be true: the solutions are where the shadings overlap.':'Strict <, so the line is dashed and points on it do not count.'}",
        graph: { x: [-6, 6], y: [-6, 6], sx: 2, sy: 2, fns: [ { f: "x+3", c: 0, dash: true, shade: "below", when: "md===0" }, { f: "2*x-3", c: 0, shade: "below", when: "md===1" }, { f: "-x+1", c: 0, dash: true, shade: "above", when: "md===2" }, { f: "2*x+2", c: 1, shade: "below", when: "md===2" } ], pts: "[[px,py,pt(px,py),all?'k2':'k3']]" } } ]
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
<tr><td>One variable, one or two steps</td><td>−3x + 1 ≥ 7</td><td>Paper is faster; Desmos can confirm the boundary.</td></tr>
<tr><td>Two variables in standard form</td><td>4x − 2y ≥ 6</td><td>Desmos: it shades the right side, so no flip mistakes.</td></tr>
<tr><td>A system and four points</td><td>Both inequalities, then each point like (2, −1)</td><td>Desmos: see which dot lands in the overlap.</td></tr>
<tr><td>A limited domain</td><td>y = 2x + 1 {x &gt; 0}</td><td>Desmos: braces cut the graph to that interval.</td></tr>
</tbody></table></div>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `Which inequality is equivalent to ${M("−5x + 2 ≤ 32")}?`, choices: [`${M("x ≥ −6")}`, `${M("x ≤ −6")}`, `${M("x ≥ 6")}`, `${M("x ≤ 6")}`], answer: 0,
      why: ["−5x ≤ 30. Dividing by −5 flips the sign: x ≥ −6.", "This forgets to flip the sign.", "This loses the negative sign when dividing.", "This loses the sign and forgets to flip."] },
    { lvl: "Easy", stem: `Which value of ${M("x")} is a solution to ${M("2x − 7 > 9")}?`, choices: ["9", "8", "0", "−9"], answer: 0,
      why: ["2x > 16, so x > 8. 9 is greater than 8.", "x must be greater than 8; 2(8) − 7 = 9 is not greater than 9.", "2(0) − 7 = −7, not greater than 9.", "2(−9) − 7 = −25, not greater than 9."] },
    { lvl: "Medium", stem: `Which point is in the solution set of ${M("y > x + 1")}?`, choices: ["(2, 4)", "(0, 0)", "(1, 2)", "(3, 3)"], answer: 0,
      why: ["4 > 2 + 1 = 3 ✓.", "0 > 0 + 1 = 1 is false. The origin is not always on the shaded side.", "2 > 2 is false: the point is on the dashed line.", "3 > 4 is false."] },
    { lvl: "Medium", stem: `How many integers ${M("x")} satisfy ${M("−2 < 3x + 4 ≤ 13")}?`, num: 5,
      exp: "Subtract 4: −6 < 3x ≤ 9. Divide by 3: −2 < x ≤ 3. The integers are −1, 0, 1, 2, 3." },
    { lvl: "Medium", stem: "A ferry can carry at most 2,000 kilograms of cargo. It is already carrying 380 kilograms. Each crate weighs 45 kilograms. What is the greatest number of crates that can be added?", num: 36,
      exp: "380 + 45c ≤ 2,000, so 45c ≤ 1,620 and c ≤ 36. 36 crates fit exactly." },
    { lvl: "Hard", stem: `The point ${M("(a, 2a)")} is a solution to the system ${M("y ≤ −x + 6")} and ${M("y > x")}. Which could be the value of ${M("a")}?`, choices: ["2", "3", "0", "−1"], answer: 0,
      why: ["4 ≤ −2 + 6 = 4 ✓ and 4 > 2 ✓.", "6 ≤ 3 is false.", "0 > 0 is false: the point is on the dashed line y = x.", "−2 > −1 is false."] },
    { lvl: "Medium", stem: "On a number line, the solution set of an inequality is shown as a filled-in circle at −3 with an arrow pointing to the right. Which inequality has this solution set?", choices: [`${M("4 − 2x ≤ 10")}`, `${M("4 − 2x ≥ 10")}`, `${M("2x + 4 ≤ −2")}`, `${M("2x − 4 > −10")}`], answer: 0,
      why: ["−2x ≤ 6, and dividing by −2 flips the sign: x ≥ −3, a filled circle at −3 going right.", "This gives x ≤ −3, which points left.", "This gives x ≤ −3, which points left.", "This gives x > −3, with an open circle at −3."] },
    { lvl: "Hard", stem: `In the system ${M("y ≥ 2x + 5")} and ${M("y ≤ 2x + k")}, ${M("k")} is a constant. What is the least value of ${M("k")} for which the system has at least one solution?`, num: 5,
      exp: "The boundaries are parallel lines. A point must have 2x + 5 ≤ y ≤ 2x + k, which is possible only if 2x + 5 ≤ 2x + k, so k ≥ 5. When k = 5, the solutions are the points on the line y = 2x + 5." },
    { lvl: "Medium", stem: "Which of the following describes all solutions to −3 ≤ 2x + 5 < 11?", choices: ["−4 ≤ x < 3", "−4 < x ≤ 3", "1 ≤ x < 8", "x ≥ −4"], answer: 0,
      why: ["Subtract 5 from all three parts: −8 ≤ 2x < 6. Divide by 2: −4 ≤ x < 3. No flip, so each sign keeps its type.", "The open and closed ends got swapped. ≤ stays with −4.", "That adds 5 to each part instead of subtracting it.", "That drops the upper limit; x must also be less than 3."] },
    { lvl: "Hard", stem: "If y > 9 and y + 5 < 2x, what is the least possible integer value of x?", num: "8", exp: "The second inequality says y < 2x − 5. Together, 9 < y < 2x − 5, which needs 9 < 2x − 5, so 14 < 2x and x > 7. The least integer greater than 7 is 8 (then y could be 10, since 9 < 10 < 11)." }
  ],
  takeaway: "An inequality describes a range of values. Solve it like an equation, flipping the sign when you multiply or divide by a negative. Translate \"at least\" and \"at most\" carefully, round the way the situation allows, test a point to decide where to shade, and for a system, find where every region overlaps."
};
