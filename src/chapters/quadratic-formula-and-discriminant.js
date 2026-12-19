// Chapter: The quadratic formula and the discriminant (Math, Unit 2: Advanced Math, chapter 5). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "The quadratic formula and the discriminant",
  unit: "Math · Unit 2: Advanced Math · Chapter 5",
  minutes: 20,
  lesson: "nonlinear-equations-and-systems",
  next: ["exponential-models", "Exponential models"],
  intro: "When a quadratic won't factor neatly, the quadratic formula always works. Its middle part, the discriminant, tells you how many solutions there are without solving at all, and the SAT asks about that a lot. This chapter shows where the formula comes from, how to use it without sign slips, how to read the discriminant, and how to pick the fastest method for any quadratic.",
  inShort: [
    "For ax² + bx + c = 0, x = (−b ± √(b² − 4ac)) / (2a). Get the equation equal to 0 first.",
    "The discriminant b² − 4ac: positive means 2 real solutions, zero means 1, negative means none.",
    "The same test counts where a line meets a parabola.",
    "The solutions add to −b/a and multiply to c/a.",
    "Factor if it's quick, take square roots if there's no x-term, otherwise use the formula or Desmos."
  ],
  keys: [
    { big: "(−b ± √D) / 2a", t: "The formula", d: "Works on every quadratic, factorable or not." },
    { big: "D = b² − 4ac", t: "Discriminant", d: "+ : two, 0 : one, − : none." },
    { big: "−b/a · c/a", t: "Sum · product", d: "Of the two solutions, with no solving." }
  ],
  sections: [
    {
      id: "why", title: "Where the formula comes from",
      short: "It is completing the square, done once for every quadratic at the same time.",
      body: `<p>In the last chapter, completing the square turned ${M("x² − 6x + 5")} into ${M("(x − 3)² − 4")}. Setting that equal to 0 gives ${M("(x − 3)² = 4")}, so ${M("x − 3 = ±2")} and ${M("x = 1")} or ${M("x = 5")}.</p>
<p>Do the same steps with letters instead of numbers, starting from ${M("ax² + bx + c = 0")}, and you arrive at ${M("x = (−b ± √(b² − 4ac)) / (2a)")}. You don't need to repeat the derivation, but it explains two things. The ${M("±")} is there because a square has two square roots, which is why there are usually two solutions. And the two solutions are equally far on either side of ${M("−b/(2a)")}, the axis of symmetry from the last chapter.</p>
<p><b>The derivation in four lines.</b> Divide ${M("ax² + bx + c = 0")} by a: ${M("x² + (b/a)x = −c/a")}. Add ${M("(b/(2a))²")} to both sides: ${M("(x + b/(2a))² = (b² − 4ac)/(4a²)")}. Take square roots: ${M("x + b/(2a) = ±√(b² − 4ac)/(2a)")}. Subtract ${M("b/(2a)")}, and the formula appears.</p>
<p>The formula is printed nowhere on the SAT reference sheet, so it is worth knowing by heart.</p>
<p><b>Split the formula into two parts.</b> Write it as <span class="ls-math">x = −b/(2a) ± √(b² − 4ac)/(2a)</span>. The first part is the axis of symmetry, the x-value halfway between the solutions. The second part is the distance from that axis to each solution. For <span class="ls-math">x² + 2x − 8 = 0</span>: the axis is −2/2 = −1, the distance is √36/2 = 3, so the solutions are −1 − 3 = −4 and −1 + 3 = 2.</p>`,
      labs: [ { type: "explore", title: "Axis and distance",
        intro: "Drag a, b and c. The dashed line is the axis −b/(2a); the highlighted stretch on the x-axis reaches the same distance to each side of it. When the discriminant goes negative, that distance is no longer a real number and the solutions disappear.",
        params: [ { k: "a", label: "a", min: -3, max: 3, step: 0.5, v: 1 }, { k: "b", label: "b", min: -12, max: 12, v: 2 }, { k: "c", label: "c", min: -12, max: 20, v: -8 } ],
        presets: [ ["x² + 2x − 8", { a: 1, b: 2, c: -8 }], ["3x² − 6x − 9", { a: 3, b: -6, c: -9 }], ["2x² − 8x + 8: one root", { a: 2, b: -8, c: 8 }], ["x² + 2x + 6: no roots", { a: 1, b: 2, c: 6 }] ],
        calc: "const VS=['x³','x²','x','']; const ps=a=>{ let s='', first=true; a.forEach((c,i)=>{ if(!c) return; const v=VS[4-a.length+i]; s+=first?tm(c,v):' '+sg(c,v); first=false; }); return s||'0'; }; const A=a===0?0.5:a; const D=b*b-4*A*c, cx=-b/(2*A), sp=D>=0?Math.sqrt(D)/(2*Math.abs(A)):null; const vy=A*cx*cx+b*cx+c; const r=sp===null?[]:D===0?[cx]:[cx-sp,cx+sp]; const eq=ps([A,b,c])+' = 0'; const sol=D>0?'Two solutions: x = '+fmt(cx)+' ± '+fmt(sp)+', so '+fmt(r[0])+' and '+fmt(r[1]):D===0?'One solution: the distance is 0, so x = '+fmt(cx):'No real solutions: √('+fmt(D)+') is not a real number'; return {A,D,cx,sp,vy,r,eq,sol};",
        read: [ ["k0", "${eq}"], ["k2", "D = ${b<0?'('+fmt(b)+')':fmt(b)}² − 4(${fmt(A)})(${fmt(c)}) = ${fmt(D)}"], ["k1", "${sol}"] ],
        note: "${a===0?'a = 0 is not a quadratic, so the lab uses 0.5. ':''}Axis −b/(2a) = ${fmt(cx)}. Sum of solutions −b/a = ${fmt(-b/A)}, product c/a = ${fmt(c/A)}${D<0?', but with D < 0 there are no real solutions to add or multiply':''}.",
        graph: { x: [-10, 10], y: [-15, 15], sx: 2, sy: 5, vl: "[[cx,2,1]]", fns: [ { f: "A*x*x+b*x+c", c: 0 } ], segs: "sp?[[cx-sp,0,cx+sp,0,'fn f2']]:[]", pts: "[[cx,vy,'vertex','k2']].concat(r.map(x=>[x,0,'','k3']))" } } ]
    },
    {
      id: "formula", title: "Using the formula",
      short: "Write the equation as ax² + bx + c = 0, read off a, b and c (with their signs), and substitute.",
      body: `<p>Move everything to one side first. In ${M("2x² = 4x + 3")}, that gives ${M("2x² − 4x − 3 = 0")}, so a = 2, b = −4, c = −3. Each sign belongs to its number.</p>
<p>Then compute in this order to avoid mistakes: first the discriminant ${M("b² − 4ac")}, then its square root, then the whole fraction. Note that ${M("−b")} means \"the opposite of b\", so when b is negative, ${M("−b")} is positive.</p>
<p>Simplify the square root by pulling out perfect squares, then divide <b>every</b> term on top by the bottom.</p>`,
      lab: { type: "steps", title: "Formula and discriminant",
        intro: "Step through each one.",
        sets: [
          { name: "Formula", steps: [
            ["2x² − 4x − 3 = 0", "a = 2, b = −4, c = −3."],
            ["x = (4 ± √(16 + 24)) / 4", "−b = 4. b² − 4ac = 16 − 4(2)(−3) = 16 + 24."],
            ["x = (4 ± √40) / 4 = (4 ± 2√10) / 4", "√40 = √4 · √10 = 2√10."],
            ["x = (2 ± √10) / 2", "Divide every term by 2."]] },
          { name: "Count", steps: [
            ["3x² + 5x + 4 = 0", "How many real solutions? Check the discriminant."],
            ["25 − 4(3)(4) = 25 − 48", "b² − 4ac."],
            ["−23 < 0", "Negative: no real solutions. The parabola never touches the x-axis."]] },
          { name: "Line meets curve", steps: [
            ["y = x² + 1 and y = 2x + k", "For which k do they touch at exactly one point?"],
            ["x² − 2x + 1 − k = 0", "Set them equal and move everything to one side."],
            ["4 − 4(1 − k) = 4k", "The discriminant."],
            ["4k = 0, so k = 0", "One solution means the discriminant is 0. The line y = 2x touches the parabola at (1, 2)."]] }
        ] },
      trap: { title: "Trap: dividing only part of the top", html: `<p>${M("(6 ± √8) / 2")} is ${M("3 ± √2")}, because ${M("√8 / 2 = 2√2 / 2 = √2")}. <span class="ch-no">Wrong:</span> ${M("3 ± √8")}.</p>` }
    },
    {
      id: "discriminant", title: "The discriminant",
      short: "b² − 4ac is under the square root. Its sign decides how many real solutions there are.",
      body: `<p>The discriminant is the part under the square root. You can't take the square root of a negative number (in real numbers), and the square root of 0 is just 0, so the ${M("±")} makes no difference. That gives three cases:</p>
<ul><li><b>Positive:</b> two real solutions. The parabola crosses the x-axis twice.</li>
<li><b>Zero:</b> one real solution (a repeated root). The vertex sits on the x-axis.</li>
<li><b>Negative:</b> no real solutions. The parabola is entirely above or below the x-axis.</li></ul>
<p>If the discriminant is a perfect square (like 49 or 100), the solutions are rational, which also means the quadratic factors nicely (when a, b and c are integers).</p>
<p>The same test counts where a line meets a parabola: set them equal, move everything to one side, and check the discriminant.</p>`
    },
    {
      id: "sum", title: "Sum and product of the solutions",
      short: "For ax² + bx + c = 0, the solutions add to −b/a and multiply to c/a.",
      body: `<p>Add the two solutions from the formula and the square roots cancel, leaving ${M("−2b/(2a) = −b/a")}. Multiply them and you get ${M("c/a")}. For ${M("3x² − 12x + 7 = 0")}, the two solutions add to ${M("12/3 = 4")} and multiply to ${M("7/3")}, even though they are messy numbers. This is a quick path when a question asks only for a sum or product.</p>
<p>Why the product is c/a: multiply the two solutions as a difference of squares, ${M("[(−b + √D)/(2a)] · [(−b − √D)/(2a)] = (b² − D)/(4a²) = (b² − b² + 4ac)/(4a²) = c/a")}, where ${M("D = b² − 4ac")}.</p>
<p>It also finds a missing solution. If one solution of ${M("x² − 9x + 14 = 0")} is 2, the other must be ${M("9 − 2 = 7")}, since they add to 9.</p>`,
      worked: { title: "Worked example: a parameter",
        stem: `For what values of c does ${M("x² + 6x + c = 0")} have two real solutions?`,
        steps: [
          ["Two real solutions means a positive discriminant.", `${M("36 − 4c > 0")}.`],
          ["Solve the inequality.", `${M("36 > 4c")}, so ${M("c < 9")}.`],
          ["Check the boundary.", "At c = 9, x² + 6x + 9 = (x + 3)², a single solution. So c must be less than 9."]] },
      labs: [ { type: "choices", title: "Symmetry shortcuts",
        intro: "Each question can be done with −b/a, c/a or the axis of symmetry, without finding the solutions. Tap every choice to see why it is right or wrong.",
        sets: [
          { name: "a ≠ 1", stem: `<p>What is the sum of the solutions to 3x² − 11x + 6 = 0?</p>`,
            choices: [["11/3", true, "Sum = −b/a = 11/3. (The solutions are 3 and 2/3, and 3 + 2/3 = 11/3.)"], ["11", false, "That forgets to divide by a = 3."], ["−11/3", false, "Sign slip: the sum is −b/a, and b = −11, so −b = 11."], ["2", false, "That is c/a = 6/3, the product."]] },
          { name: "Messy solutions", stem: `<p>What is the product of the solutions to x² − 8x + 13 = 0?</p>`,
            choices: [["13", true, "Product = c/a = 13. The solutions are 4 ± √3, and (4 + √3)(4 − √3) = 16 − 3 = 13."], ["8", false, "8 is the sum, −b/a."], ["−13", false, "The product is c/a with no extra minus sign."], ["3", false, "3 is only the number under the square root in 4 ± √3."]] },
          { name: "Vertex and one zero", stem: `<p>A parabola has its vertex at (−1, 12) and an x-intercept at (1, 0). If its equation is y = ax² + bx + c, what is b/a?</p>`,
            choices: [["2", true, "The axis is x = −1, and 1 is 2 to its right, so the other zero is 2 to its left: −3. The zeros add to −b/a = 1 + (−3) = −2, so b/a = 2."], ["−2", false, "−2 is the sum of the zeros, which equals −b/a. b/a has the opposite sign."], ["−3", false, "−3 is the other zero, not b/a."], ["12", false, "12 is the vertex's y-value."]] },
          { name: "Check D first", stem: `<p>A student says the real solutions of x² − 2x + 5 = 0 add up to 2, because −b/a = 2. What is wrong?</p>`,
            choices: [["D = 4 − 20 = −16, so there are no real solutions to add", true, "Always check the discriminant when a question is about real solutions. Here the parabola's vertex is (1, 4), entirely above the axis."], ["Nothing; the real solutions add to 2", false, "−b/a only describes real solutions when D ≥ 0. Here D = −16."], ["The sum should be −2", false, "The sign is right, but the real problem is that there are no real solutions."], ["The sum should be 5", false, "5 is c/a, the product formula."]] }
        ] } ]
    },
    {
      id: "method", title: "Choosing a method",
      short: "Square roots, factoring, the formula or Desmos. Pick by the look of the equation.",
      body: `<ul><li><b>No x-term</b>, like ${M("3x² − 75 = 0")}: isolate ${M("x²")} and take square roots. ${M("x² = 25")}, so ${M("x = ±5")}. Don't forget the negative.</li>
<li><b>Already a square</b>, like ${M("(x + 2)² = 7")}: take square roots of both sides, ${M("x = −2 ± √7")}.</li>
<li><b>Small, friendly numbers</b>: try factoring for 20 seconds.</li>
<li><b>Anything else</b>: the formula, or graph it in Desmos and read the x-intercepts.</li></ul>
<p>If the choices contain square roots, the formula (or completing the square) is the expected route. If the choices are decimals, Desmos is often fastest.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Unknown constants, systems in disguise, and answers left in radical form.",
      body: `<ul><li><b>Constants in the equation.</b> \"For what value of k does … have exactly one solution?\" Set the discriminant to 0 and solve for k.</li>
<li><b>Systems.</b> \"The line and the parabola intersect at exactly one point.\" Substitute to get one quadratic, then use the discriminant.</li>
<li><b>Radical answers.</b> Simplify ${M("√(b² − 4ac)")} and reduce the fraction fully; the choices are usually in simplest form.</li>
<li><b>Equations not set to 0.</b> ${M("x² = 3x + 10")} has ${M("b = −3")} and ${M("c = −10")}, not 3 and 10.</li></ul>`,
      labs: [ { type: "explore", title: "Slide k and watch the solutions",
        intro: "Pick a question type, then drag k. Watch the discriminant cross 0 at the exact boundary values.",
        params: [ { k: "k", label: "k", min: -10, max: 14, v: 4 } ],
        presets: [ ["x² + kx + 16 = 0", { m: 1, k: 4 }], ["Line meets parabola", { m: 0, k: 4 }], ["kx² + 4x + 2 = 0", { m: 2, k: 1 }], ["What if k = 0?", { m: 2, k: 0 }] ], init: { m: 1 },
        calc: "let D, eq, pts=[], tip; if(m===0){ D=40-4*k; eq='x² − 5x + '+fmt(k)+' = x + 1  →  x² − 6x '+sg(k-1)+' = 0'; if(D>=0){ const s=Math.sqrt(D)/2; (D===0?[3]:[3-s,3+s]).forEach(x=>pts.push([x,x+1,'','k3'])); } tip='Boundary: 40 − 4k = 0, so k = 10. k < 10 gives two meeting points, k > 10 gives none.'; } else if(m===1){ D=k*k-64; eq='x² '+(k===0?'':sg(k,'x')+' ')+'+ 16 = 0'; if(D>=0){ const s=Math.sqrt(D)/2; (D===0?[-k/2]:[-k/2-s,-k/2+s]).forEach(x=>pts.push([x,0,'','k3'])); } tip='Boundary: k² − 64 = 0, so k = 8 or k = −8. Both count: no solutions only when −8 < k < 8.'; } else { if(k===0){ D=null; eq='0x² + 4x + 2 = 0  →  4x + 2 = 0'; pts.push([-0.5,0,'','k3']); tip='With k = 0 there is no x² term. It is a linear equation with exactly one solution, x = −0.5, and the discriminant rule does not apply.'; } else { D=16-8*k; eq=(k===1?'':k===-1?'−':fmt(k))+'x² + 4x + 2 = 0'; if(D>=0){ const s=Math.sqrt(D)/(2*Math.abs(k)); const cx=-2/k; (D===0?[cx]:[cx-s,cx+s]).forEach(x=>pts.push([x,0,'','k3'])); } tip='Boundary: 16 − 8k = 0, so k = 2. Careful: k = 0 also gives one solution, because the equation stops being quadratic.'; } } const n=D===null?'exactly one solution (linear)':D>0?'two solutions':D===0?'exactly one solution':'no real solutions'; return {D,eq,pts,tip,n};",
        read: [ ["k0", "${eq}"], ["k2", "${D===null?'No discriminant: not a quadratic':'D = '+fmt(D)}"], ["k1", "${n}"] ],
        note: "${tip}",
        graph: { x: [-10, 10], y: [-10, 20], sx: 2, sy: 5, fns: [ { f: "m===0?x*x-5*x+k:m===1?x*x+k*x+16:k*x*x+4*x+2", c: 0 }, { f: "x+1", c: 1, when: "m===0" } ], pts: "pts" } } ]
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Discriminant questions take 30 seconds. Full formula questions take about a minute; Desmos can be faster.",
      body: `<p>Counting solutions needs only ${M("b² − 4ac")}, so those are quick points. A full formula calculation takes longer and has more room for sign slips, so write a, b and c down first.</p>
<p>In Desmos, graph ${M("y = 2x² − 4x − 3")} and click the x-intercepts to see the solutions as decimals (about −0.58 and 2.58). To match radical choices, type each choice into Desmos and compare the decimals.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">If the question asks</th><th scope="col">Do this</th></tr></thead><tbody>
<tr><td>How many real solutions</td><td>Compute b² − 4ac by hand: one line of arithmetic.</td></tr>
<tr><td>"For what value of k…"</td><td>Write D = 0 (or &gt; 0, &lt; 0) and solve; a Desmos slider can confirm.</td></tr>
<tr><td>The sum or product of the solutions</td><td>−b/a or c/a, after checking D ≥ 0 if it says "real".</td></tr>
<tr><td>Decimal solutions, or where two graphs meet</td><td>Graph in Desmos and tap the points.</td></tr>
</tbody></table></div>
<p><b>Name the unknown x.</b> Desmos draws graphs in x and y only. An equation written in another letter, such as <span class="ls-math">2r² + 3r − 9 = 0</span>, gets a slider for r instead of a graph, so retype it as <span class="ls-math">y = 2x² + 3x − 9</span> and read the x-intercepts (−3 and 1.5). Save letters such as k for unknown constants, where a slider is exactly what you want.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `How many real solutions does ${M("x² + 14x + 49 = 0")} have?`, choices: ["Exactly one", "Zero", "Exactly two", "Infinitely many"], answer: 0,
      why: ["b² − 4ac = 196 − 196 = 0. It is (x + 7)² = 0.", "Zero would need a negative discriminant.", "Two would need a positive discriminant.", "A quadratic has at most two solutions."] },
    { lvl: "Easy", stem: `What is the value of the discriminant of ${M("3x² − 5x − 2 = 0")}?`, num: 49,
      exp: "b² − 4ac = 25 − 4(3)(−2) = 25 + 24 = 49. A positive perfect square: two rational solutions." },
    { lvl: "Medium", stem: `What are the solutions to ${M("x² − 6x + 4 = 0")}?`, choices: [`${M("3 ± √5")}`, `${M("−3 ± √5")}`, `${M("3 ± 2√5")}`, `${M("3 ± √13")}`], answer: 0,
      why: ["x = (6 ± √(36 − 16))/2 = (6 ± 2√5)/2 = 3 ± √5.", "−b is +6, so the center is +3.", "This doesn't divide the root by 2.", "This uses 36 + 16 instead of 36 − 16."] },
    { lvl: "Medium", stem: `What is the sum of the solutions to ${M("2x² − 10x + 3 = 0")}?`, num: 5,
      exp: "The sum is −b/a = −(−10)/2 = 10/2 = 5. The discriminant, 100 − 24 = 76, is positive, so there are two real solutions to add." },
    { lvl: "Medium", stem: `The equation ${M("x² + kx + 25 = 0")}, where ${M("k")} is a positive constant, has exactly one real solution. What is the value of ${M("k")}?`, num: 10,
      exp: "One solution means the discriminant is 0: k² − 4(1)(25) = 0, so k² = 100 and k = 10 (k is positive). The equation is (x + 5)² = 0." },
    { lvl: "Medium", stem: `In the xy-plane, how do the graphs of ${M("y = 4x² + 25")} and ${M("y = 20x")} meet?`, choices: ["They touch at one point.", "They do not meet.", "They cross at two points.", "They meet at x = 0 and x = 5."], answer: 0,
      why: ["Set equal and move everything to one side: 4x² − 20x + 25 = 0. D = (−20)² − 4(4)(25) = 400 − 400 = 0, so one point, at x = 2.5.", "This uses 4x² + 25 = 0 without moving 20x across; that D, −400, is negative.", "This takes c as −25: 400 + 400 > 0. The constant stays +25 when 20x moves to the left side.", "This drops the 25 and solves 4x² − 20x = 0."] },
    { lvl: "Hard", stem: `For which values of ${M("c")} does ${M("x² + 8x + c = 0")} have no real solutions?`, choices: [`${M("c > 16")}`, `${M("c < 16")}`, `${M("c = 16")}`, `${M("c > 64")}`], answer: 0,
      why: ["No real solutions needs 64 − 4c < 0, so c > 16.", "c < 16 gives two real solutions.", "c = 16 gives exactly one.", "This forgets the 4 in 4ac."] },
    { lvl: "Hard", stem: `The system ${M("y = x² − 4x + 7")} and ${M("y = 2x + k")} has exactly one solution. What is the value of ${M("k")}?`, num: -2,
      exp: "Set equal: x² − 6x + 7 − k = 0. One solution needs 36 − 4(7 − k) = 0, so 8 + 4k = 0 and k = −2." },
    { lvl: "Hard", stem: `One solution of ${M("2x² + bx − 6 = 0")}, where ${M("b")} is a constant, is ${M("x = 3")}. What is the other solution?`, num: -1,
      exp: "The solutions multiply to c/a = −6/2 = −3. Since one is 3, the other is −3 ÷ 3 = −1. (Check: b = −4, and 2x² − 4x − 6 = 2(x − 3)(x + 1).)" },
    { lvl: "Hard", stem: "In the xy-plane, the line y = 2x + 3 and the parabola y = x² + bx + 7, where b is a positive constant, intersect at exactly one point. What is the value of b?", num: 6, exp: "Set them equal: x² + bx + 7 = 2x + 3, so x² + (b − 2)x + 4 = 0. One meeting point means D = 0: (b − 2)² − 16 = 0, so b − 2 = 4 or b − 2 = −4. That gives b = 6 or b = −2, and b is positive, so b = 6." }
  ],
  takeaway: "Get the equation equal to 0, read a, b and c with their signs, and use the formula, which is completing the square done once for all quadratics. Use the discriminant to count solutions, including where a line meets a parabola, and −b/a and c/a for the sum and product."
};
