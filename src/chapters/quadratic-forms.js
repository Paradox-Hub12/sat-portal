// Chapter: Quadratic forms: standard, vertex and factored (Math, Unit 2: Advanced Math, chapter 4). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Quadratic forms: standard, vertex and factored",
  unit: "Math · Unit 2: Advanced Math · Chapter 4",
  minutes: 22,
  lesson: "nonlinear-functions",
  next: ["quadratic-formula-and-discriminant", "The quadratic formula and the discriminant"],
  intro: "The same parabola can be written three ways, and each one shows a different feature at a glance. Knowing which form answers which question is one of the biggest time-savers on SAT Math. This chapter starts with the shape of a parabola, then covers each form, how to switch between them, and the word problems that ask for a highest point or a landing time.",
  inShort: [
    "A parabola is symmetric about a vertical line through its vertex. a > 0 opens up; a < 0 opens down.",
    "Standard form ax² + bx + c shows the y-intercept, c. The vertex is at x = −b/(2a).",
    "Vertex form a(x − h)² + k shows the vertex (h, k), the maximum or minimum.",
    "Factored form a(x − r)(x − s) shows the x-intercepts r and s. The vertex is halfway between them.",
    "Any two points at the same height are mirror images; the axis is halfway between them."
  ],
  keys: [
    { big: "c", t: "Standard", d: "y-intercept. Axis of symmetry at x = −b/(2a)." },
    { big: "(h, k)", t: "Vertex", d: "Watch the sign: (x − 3) means h = 3." },
    { big: "r, s", t: "Factored", d: "x-intercepts. Vertex x = (r + s)/2." }
  ],
  sections: [
    {
      id: "why", title: "The shape of a parabola",
      short: "A U shape with one turning point, the vertex, and a mirror line through it.",
      body: `<p>The graph of any quadratic is a <b>parabola</b>: a U shape (or an upside-down U). It has one turning point, the <b>vertex</b>, which is either the lowest point (a minimum) or the highest point (a maximum). A vertical line through the vertex, the <b>axis of symmetry</b>, splits the parabola into two mirror-image halves.</p>
<p>The number in front of ${M("x²")}, called ${M("a")}, controls the overall shape. If ${M("a")} is positive, the parabola opens up and the vertex is a minimum. If ${M("a")} is negative, it opens down and the vertex is a maximum. The bigger ${M("a")} is in size, the narrower the U.</p>
<p>Symmetry is a powerful shortcut: any two points on the parabola with the same y-value sit the same distance on either side of the axis. If ${M("f(1) = f(7)")}, the axis is at ${M("x = 4")}.</p>`
    },
    {
      id: "three", title: "What each form shows",
      short: "Pick the form that displays what the question asks for.",
      body: `<div class="ch-table" role="table" aria-label="Quadratic forms">
<div role="row" class="ch-th"><span role="columnheader">Form</span><span role="columnheader">Shows directly</span><span role="columnheader">Example</span></div>
<div role="row"><span role="cell">Standard ${M("ax² + bx + c")}</span><span role="cell">y-intercept c</span><span role="cell">${M("x² − 6x + 5")}: crosses the y-axis at 5</span></div>
<div role="row"><span role="cell">Vertex ${M("a(x − h)² + k")}</span><span role="cell">vertex (h, k), min or max k</span><span role="cell">${M("(x − 3)² − 4")}: vertex (3, −4)</span></div>
<div role="row"><span role="cell">Factored ${M("a(x − r)(x − s)")}</span><span role="cell">x-intercepts r, s</span><span role="cell">${M("(x − 1)(x − 5)")}: crosses at 1 and 5</span></div></div>
<p>All three examples are the same parabola. In every form, <b>a</b> tells the direction: positive opens up (the vertex is a minimum), negative opens down (a maximum).</p>
<p>Why does vertex form show the vertex? In ${M("(x − 3)² − 4")}, the squared part is never negative, and it equals 0 only when ${M("x = 3")}. So the smallest the whole thing can be is ${M("−4")}, at ${M("x = 3")}. Why does factored form show the zeros? A product is 0 only when a factor is 0, so ${M("(x − 1)(x − 5) = 0")} at ${M("x = 1")} and ${M("x = 5")}.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">You see</th><th scope="col">It means</th><th scope="col">Common slip</th></tr></thead><tbody>
<tr><td>(x + 5)² − 4</td><td>vertex (−5, −4)</td><td>reading the vertex as (5, −4)</td></tr>
<tr><td>(x − 3)(x + 6)</td><td>zeros at 3 and −6</td><td>reading them as −3 and 6</td></tr>
<tr><td>−2(x − 1)² + 7</td><td>opens down, maximum 7</td><td>calling 7 a minimum</td></tr>
<tr><td>2x² − 8x + 3</td><td>y-intercept 3</td><td>taking 3 as the vertex's y</td></tr>
</tbody></table></div>
<p><b>How many x-intercepts?</b> The discriminant ${M("b² − 4ac")} decides. It is the part under the square root in the quadratic formula, which the next chapter covers: positive gives two intercepts, zero gives one (the vertex touches the axis), negative gives none. Vertex form shows the same thing without arithmetic. If the vertex is below the x-axis and the U opens up (k &lt; 0, a &gt; 0), or the vertex is above the axis and the U opens down (k &gt; 0, a &lt; 0), the curve must cross the axis twice. If k = 0, the vertex sits on the axis: one intercept. If the vertex is above the axis and the U opens up, or below and opens down, the curve turns away before it reaches the axis: no intercepts.</p>`,
      trap: { title: "Trap: the sign of h", html: `<p>${M("(x + 2)² − 9")} is ${M("(x − (−2))² − 9")}, so the vertex is ${M("(−2, −9)")}, not ${M("(2, −9)")}. The k keeps its sign.</p>` },
      labs: [ { type: "explore", title: "Move the vertex, watch every form",
        intro: "Move a, h and k. The curve and all three forms update together, so you can see which numbers each form puts on show.",
        params: [ { k: "a", label: "a (shape)", min: -3, max: 3, step: 0.5, v: 1 }, { k: "h", label: "h (left/right)", min: -5, max: 5, v: -2 }, { k: "k", label: "k (up/down)", min: -10, max: 10, v: -9 } ],
        presets: [ ["(x + 2)² − 9", { a: 1, h: -2, k: -9 }], ["−0.5(x − 1)² + 8", { a: -0.5, h: 1, k: 8 }], ["2(x − 3)²: one zero", { a: 2, h: 3, k: 0 }], ["−(x + 1)² − 2: no zeros", { a: -1, h: -1, k: -2 }] ],
        calc: "const VS=['x³','x²','x','']; const ps=a=>{ let s='', first=true; a.forEach((c,i)=>{ if(!c) return; const v=VS[4-a.length+i]; s+=first?tm(c,v):' '+sg(c,v); first=false; }); return s||'0'; }; const A=a===0?0.5:a; const co=A===1?'':A===-1?'−':fmt(A); const b=-2*A*h, c=A*h*h+k; const sq=h===0?'x²':'(x '+sg(-h)+')²'; const vf=co+sq+(k===0?'':' '+sg(k)); const sf=ps([A,b,c]); let r=null, ff; if(-k/A>0){ const d=Math.sqrt(-k/A); r=[h-d,h+d]; const nice=r.every(x=>Math.abs(x*2-Math.round(x*2))<1e-9); const fx=x=>x===0?'x':'(x '+sg(-x)+')'; ff=nice?co+fx(r[0])+fx(r[1]):'zeros at x ≈ '+fmt(r[0])+' and '+fmt(r[1])+' (no tidy factors)'; } else if(k===0){ r=[h]; ff=co+sq; } else { ff='no real zeros, so no factored form'; } const n=k===0?'one x-intercept (the vertex sits on the axis)':r?'two x-intercepts':'no x-intercepts'; return {A,b,c,vf,sf,ff,r,n,D:-4*A*k};",
        read: [ ["k0", "Vertex form: ${vf}"], ["k1", "Standard form: ${sf}"], ["k2", "Factored form: ${ff}"] ],
        note: "${a===0?'a = 0 is not a quadratic, so the lab uses 0.5. ':''}Vertex (${fmt(h)}, ${fmt(k)}), a ${A>0?'minimum':'maximum'}. y-intercept ${fmt(c)}. Discriminant b² − 4ac = ${fmt(D)}, so ${n}.",
        graph: { x: [-8, 8], y: [-12, 12], sx: 2, sy: 2, vl: "[[h,2,1]]", fns: [ { f: "A*(x-h)*(x-h)+k", c: 0 } ], pts: "[[h,k,'vertex','k2'],[0,c,'y-int']].concat(r?r.map(x=>[x,0,'','k3']):[])" } } ]
    },
    {
      id: "convert", title: "Switching forms",
      short: "Complete the square to get vertex form, expand to get standard form, factor to get the intercepts.",
      body: `<p><b>Completing the square:</b> for ${M("x² + bx")}, add and subtract ${M("(b/2)²")}. For ${M("x² − 6x + 5")}: ${M("(x² − 6x + 9) − 9 + 5 = (x − 3)² − 4")}. If ${M("a ≠ 1")}, factor ${M("a")} out of the first two terms before you start.</p>
<p><b>From factored form:</b> the vertex's x is the average of the zeros; put it back in to get the y.</p>
<p><b>To standard form:</b> expand and combine. This is the easiest direction, and it's how you check the others.</p>`,
      lab: { type: "steps", title: "Change the form",
        intro: "Step through each conversion.",
        sets: [
          { name: "Expand to standard", steps: [
            ["2(x − 1)² + 3", "Expand the square first."],
            ["2(x² − 2x + 1) + 3", "(x − 1)² = x² − 2x + 1."],
            ["2x² − 4x + 5", "Distribute the 2, then add 3. y-intercept 5."]] },
          { name: "Factor out the GCF", steps: [
            ["3x² − 6x − 24", "Pull out the GCF first."],
            ["3(x² − 2x − 8)", "Two numbers with product −8 and sum −2: −4 and 2."],
            ["3(x − 4)(x + 2)", "Zeros 4 and −2. The 3 stays in front; it doesn't change the zeros."] ] },
          { name: "Complete the square", steps: [
            ["x² − 6x + 5", "Half of −6 is −3, and (−3)² = 9."],
            ["(x² − 6x + 9) − 9 + 5", "Add 9 and subtract 9, so nothing changes."],
            ["(x − 3)² − 4", "Vertex (3, −4)."]] },
          { name: "Leading coefficient 2", steps: [
            ["2x² − 12x + 7", "Factor 2 out of the x-terms only."],
            ["2(x² − 6x) + 7", "Half of −6 is −3; (−3)² = 9."],
            ["2(x² − 6x + 9) − 18 + 7", "The 9 inside is really 2 × 9 = 18, so subtract 18, not 9."],
            ["2(x − 3)² − 11", "Vertex (3, −11). Subtracting 9 here is the usual slip."] ] },
          { name: "Leading coefficient −1", steps: [
            ["−x² + 4x + 5", "Factor −1 out of the x-terms: the sign of 4x flips."],
            ["−(x² − 4x) + 5", "Half of −4 is −2; (−2)² = 4."],
            ["−(x² − 4x + 4) + 4 + 5", "The 4 inside counts as −4, so add 4 outside."],
            ["−(x − 2)² + 9", "Vertex (2, 9), a maximum because a is negative."] ] },
          { name: "Vertex from the zeros", steps: [
            ["3(x + 1)(x − 5)", "The zeros are −1 and 5."],
            ["x = (−1 + 5) / 2 = 2", "The vertex is halfway between the zeros."],
            ["3(2 + 1)(2 − 5) = 3(3)(−3) = −27", "Put x = 2 back in."],
            ["Vertex (2, −27)", "a = 3 is positive, so this is a minimum."]] }
        ] }
    },
    {
      id: "vertex", title: "Finding a maximum or minimum",
      short: "In standard form, the vertex is at x = −b/(2a). Put that x back in for the max or min value.",
      body: `<p>The formula ${M("x = −b/(2a)")} is the midpoint of the two solutions from the quadratic formula, so it always lands on the axis of symmetry. For ${M("f(x) = −2x² + 12x − 7")}, ${M("x = −12 / (2 · −2) = 3")}, and ${M("f(3) = −18 + 36 − 7 = 11")}. Since a is negative, 11 is the maximum.</p>
<p>In word problems, the vertex often answers \"highest point\", \"greatest profit\" or \"least cost\". The x-intercepts answer \"when does it hit the ground\" or \"break-even\". The y-intercept answers \"starting height\" or \"value at time 0\".</p>
<p><b>The shortcut works in any form.</b> In standard form use x = −b/(2a). In factored form, average the zeros. In vertex form, just read h. Then substitute that x to get the maximum or minimum value.</p>`,
      worked: { title: "Worked example: which form?",
        stem: `${M("h(x) = x² + 10x + 21")}. Which equivalent form shows the minimum value of h as a constant?`,
        steps: [
          ["A minimum value is the k of vertex form.", "So complete the square."],
          ["Half of 10 is 5.", `${M("(x² + 10x + 25) − 25 + 21")}.`],
          ["Answer.", `${M("(x + 5)² − 4")}: the minimum value is −4. (The factored form ${M("(x + 3)(x + 7)")} is also equivalent but shows the zeros.)`]] }
    },
    {
      id: "motion", title: "Quadratics in context",
      short: "Thrown objects, area and profit. Match each question to a feature of the parabola.",
      body: `<p>A ball is thrown upward, and its height in feet after ${M("t")} seconds is ${M("h(t) = −16t² + 48t + 6")}.</p>
<ul><li><b>Starting height:</b> the constant, 6 feet (the value at ${M("t = 0")}).</li>
<li><b>Time of greatest height:</b> ${M("t = −48 / (2 · −16) = 1.5")} seconds.</li>
<li><b>Greatest height:</b> ${M("h(1.5) = −36 + 72 + 6 = 42")} feet.</li>
<li><b>When it lands:</b> the positive solution of ${M("h(t) = 0")}. Ignore a negative time; it has no meaning here.</li></ul>
<p><b>Starting value in other forms.</b> The constant is the value at t = 0 only in standard form. In vertex or factored form, substitute t = 0 yourself: for ${M("−5(t − 2)(t + 1)")}, ${M("−5(0 − 2)(0 + 1) = 10")}, not −5 or 2.</p>
<p>Area and profit questions work the same way. A rectangle with a fixed perimeter of 40 has area ${M("x(20 − x)")}, a downward parabola with zeros at 0 and 20, so the largest area is at ${M("x = 10")}.</p>`,
      labs: [ { type: "choices", title: "Which form answers the question?",
        intro: "One ball, three equivalent forms: h(t) = −5t² + 5t + 10 = −5(t − 0.5)² + 11.25 = −5(t − 2)(t + 1). Pick the form that shows each answer as a number you can read off.",
        sets: [
          { name: "Starting height", stem: `<p>What is the ball's height when it is released (t = 0)?</p>`,
            choices: [["−5t² + 5t + 10 shows it: 10", true, "Standard form's constant is the value at t = 0."], ["−5(t − 0.5)² + 11.25 shows it: 11.25", false, "11.25 is the greatest height, not the starting height."], ["−5(t − 2)(t + 1) shows it: 2", false, "2 is when the ball lands, not a height."], ["None of them; you must graph it", false, "Standard form gives it straight away."]] },
          { name: "Greatest height", stem: `<p>What is the greatest height the ball reaches?</p>`,
            choices: [["−5(t − 0.5)² + 11.25 shows it: 11.25", true, "Vertex form shows the vertex (0.5, 11.25); a < 0, so 11.25 is a maximum."], ["−5t² + 5t + 10 shows it: 10", false, "That's the starting height. The ball keeps rising for half a second."], ["−5(t − 2)(t + 1) shows it: 2", false, "2 is a zero, where the height is 0."], ["0.5, from vertex form", false, "0.5 is the time of the greatest height, not the height."]] },
          { name: "Landing time", stem: `<p>After how many seconds does the ball hit the ground?</p>`,
            choices: [["−5(t − 2)(t + 1) shows it: t = 2", true, "Factored form shows the zeros 2 and −1. Negative time has no meaning, so t = 2."], ["−5(t − 2)(t + 1) shows it: t = −1", false, "Sign slip and a negative time. The factor (t + 1) gives t = −1, which is before the throw."], ["−5(t − 0.5)² + 11.25 shows it: t = 0.5", false, "0.5 is the top of the flight."], ["−5t² + 5t + 10 shows it: t = 10", false, "10 is a height, not a time."]] }
        ] } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "\"Which form shows…\", unknown constants, and questions built on symmetry.",
      body: `<ul><li><b>\"Which equivalent form displays…\"</b> Choose by the feature: y-intercept → standard, min or max → vertex, zeros → factored. Two choices are often equivalent; only one shows the asked-for value as a constant.</li>
<li><b>Unknown constants.</b> \"${M("f(x) = a(x − 2)² + 5")} passes through ${M("(4, 17)")}.\" Plug in: ${M("17 = 4a + 5")}, so ${M("a = 3")}.</li>
<li><b>Symmetry.</b> Two points at the same height give the axis; one zero and the vertex give the other zero by reflection.</li>
<li><b>Sign traps.</b> The vertex of ${M("(x + 5)² − 4")} is at ${M("x = −5")}; the zeros of ${M("(x + 3)(x − 6)")} are ${M("−3")} and ${M("6")}.</li></ul>
<p><b>Vertex plus one zero gives the other zero.</b> A parabola has its vertex at ${M("(1, −8)")} and an x-intercept at ${M("x = −1")}. The zeros sit the same distance from the axis ${M("x = 1")}: −1 is 2 units to the left, so the other zero is 2 units to the right, at ${M("x = 3")}.</p>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Read the feature off the right form in seconds. Desmos labels the vertex and intercepts when you click.",
      body: `<p>When the question gives the right form, the answer takes seconds. When it doesn't, decide whether converting by hand or graphing is faster.</p>
<p>In Desmos, type the function and click the curve: the vertex and intercepts appear as gray points with their coordinates. That answers most \"maximum\", \"minimum\" and \"x-intercept\" questions directly. For questions with unknown constants, a slider (type ${M("a")} and let Desmos add it) lets you see how the graph changes.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Question asks for</th><th scope="col">Desmos move</th></tr></thead><tbody>
<tr><td>Vertex, max or min</td><td>Type the function, tap the curve, read the gray turning point.</td></tr>
<tr><td>Zeros or x-intercepts</td><td>Tap the gray points where the curve meets the x-axis.</td></tr>
<tr><td>When two things are equal</td><td>Graph both sides; tap where they cross.</td></tr>
<tr><td>A missing constant</td><td>Type the equation with a letter (like a); add the slider and drag until the curve passes through the given point.</td></tr>
<tr><td>Three points, no equation</td><td>Enter the points in a table (x₁, y₁), then type y₁ ~ ax₁² + bx₁ + c. Desmos reports a, b and c.</td></tr>
<tr><td>"Which form is equivalent"</td><td>Graph the original and each choice; the one that lies exactly on top is the match.</td></tr>
</tbody></table></div>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the vertex of the graph of ${M("f(x) = (x + 4)² − 6")}?`, choices: ["(−4, −6)", "(4, −6)", "(−4, 6)", "(4, 6)"], answer: 0,
      why: ["(x + 4) = (x − (−4)), so h = −4, and k = −6.", "This flips the sign of h.", "This flips the sign of k.", "This flips both signs."] },
    { lvl: "Easy", stem: `What are the x-intercepts of the graph of ${M("g(x) = (x − 3)(x + 8)")}?`, choices: ["(3, 0) and (−8, 0)", "(−3, 0) and (8, 0)", "(0, 3) and (0, −8)", "(0, −24) only"], answer: 0,
      why: ["Each factor is 0 at x = 3 and x = −8.", "This flips both signs.", "These are on the y-axis; x-intercepts have y = 0.", "(0, −24) is the y-intercept."] },
    { lvl: "Medium", stem: `What is the y-coordinate of the y-intercept of ${M("y = 2(x − 4)² − 5")}?`, num: 27,
      exp: "Put x = 0: 2(−4)² − 5 = 2(16) − 5 = 27." },
    { lvl: "Medium", stem: "A parabola crosses the x-axis at x = −4 and x = 10. What is the x-coordinate of its vertex?", num: 3,
      exp: "The vertex is halfway between the zeros: (−4 + 10) / 2 = 3." },
    { lvl: "Medium", stem: `${M("p(x) = x² − 8x + 12")}. Which equivalent form shows the x-coordinates of the x-intercepts of the graph as constants?`, choices: [`${M("(x − 2)(x − 6)")}`, `${M("(x − 4)² − 4")}`, `${M("x(x − 8) + 12")}`, `${M("(x + 2)(x + 6)")}`], answer: 0,
      why: ["Factored form shows the zeros 2 and 6.", "This vertex form is equivalent but shows the vertex (4, −4).", "This is equivalent but shows neither the zeros nor the vertex.", "This gives x² + 8x + 12, a different function."] },
    { lvl: "Medium", stem: `What is the maximum value of ${M("f(x) = −2x² + 16x − 9")}?`, num: 23,
      exp: "x = −16 / (2 · −2) = 4. f(4) = −32 + 64 − 9 = 23." },
    { lvl: "Medium", stem: "The graph of a quadratic function passes through the points (−1, 7) and (5, 7). What is the x-coordinate of the vertex of the graph?", num: 2,
      exp: "Points at the same height are mirror images across the axis of symmetry, which is halfway between them: (−1 + 5) / 2 = 2." },
    { lvl: "Medium", stem: "A stone is launched upward, and its height, in meters, t seconds after launch is h(t) = −5t² + 20t + 1.5. What is the greatest height, in meters, that the stone reaches?", num: 21.5,
      exp: "The greatest height is at t = −20 / (2 · −5) = 2 seconds. h(2) = −20 + 40 + 1.5 = 21.5 meters." },
    { lvl: "Medium", stem: "The function f is defined by f(x) = −3(x − 2)² + 12. What are the x-intercepts of the graph of f?", choices: ["x = 0 and x = 4", "x = −2 and x = 2", "x = 2 only", "x = −4 and x = 0"], answer: 0,
      why: ["Set f(x) = 0: (x − 2)² = 4, so x − 2 = ±2, giving 0 and 4.", "Those come from x² = 4, which forgets the shift to the right by 2.", "2 is the vertex's x-coordinate; the vertex is 12 units above the axis.", "Sign slip: the vertex is at x = 2, not x = −2."] },
    { lvl: "Hard", stem: "The graph of a quadratic function has its vertex at (−2, 5) and crosses the x-axis at x = 3. What is the product of the two x-intercepts of the graph?", num: -21,
      exp: "The axis of symmetry is x = −2. The zero x = 3 is 5 units to the right of it, so the other zero is 5 units to the left: x = −7. The product is 3 × (−7) = −21." },
    { lvl: "Hard", stem: "The graph of y = a(x − 4)² − 9 passes through the point (1, 9). What is the y-coordinate of the y-intercept of the graph?", num: 23, exp: "Substitute (1, 9): 9 = a(1 − 4)² − 9 = 9a − 9, so a = 2. At x = 0: y = 2(0 − 4)² − 9 = 32 − 9 = 23." }
  ],
  takeaway: "A parabola is symmetric about its vertex. Standard form shows the y-intercept, vertex form shows the max or min, and factored form shows the zeros. Convert by completing the square, expanding or factoring, and use x = −b/(2a), the midpoint of the zeros, or any two points at the same height to find the axis."
};
