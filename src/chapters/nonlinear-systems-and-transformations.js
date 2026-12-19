// Chapter: Nonlinear systems and transformations (Math, Unit 2: Advanced Math, chapter 7). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Nonlinear systems and transformations",
  unit: "Math · Unit 2: Advanced Math · Chapter 7",
  minutes: 22,
  lesson: "nonlinear-equations-and-systems",
  intro: "Two last Advanced Math ideas: solving a system where one equation is a curve, and predicting how a graph moves when its equation changes. Both come from one picture: a solution is a point where graphs meet, and a transformation moves every point of a graph the same way. Both reward a quick sketch or a Desmos check.",
  inShort: [
    "A solution to a system is a point on both graphs. A line and a parabola meet 0, 1 or 2 times.",
    "To solve a line-and-parabola system, set the expressions for y equal and solve the quadratic.",
    "f(x) + k moves the graph up k; f(x − h) moves it right h. Inside the parentheses, the direction is the opposite of the sign.",
    "−f(x) flips the graph over the x-axis; f(−x) flips it over the y-axis.",
    "Track one key point, like a vertex, through each change."
  ],
  keys: [
    { big: "f = g", t: "Systems", d: "Set equal, move to one side, solve or use the discriminant." },
    { big: "f(x − h) + k", t: "Shifts", d: "Right h, up k." },
    { big: "−f(x)", t: "Reflection", d: "Every y-value changes sign." }
  ],
  sections: [
    {
      id: "why", title: "What a solution looks like",
      short: "A solution is an (x, y) pair that works in every equation: a point where the graphs cross.",
      body: `<p>A system of equations asks for the points that make <i>every</i> equation true at once. On a graph, each equation is a line or curve, and the solutions are exactly the points where they cross or touch.</p>
<p>Two straight lines meet once, never (parallel), or everywhere (the same line). Once a curve is involved, there are more possibilities. A line and a parabola can cross twice, touch once (the line is tangent to the curve), or miss entirely. Two parabolas of the form y = ax² + bx + c meet at most twice (unless they are the same parabola), because subtracting one equation from the other leaves at most a quadratic.</p>
<p>Picturing the graphs first tells you how many answers to expect before you do any algebra.</p>`
    },
    {
      id: "systems", title: "Systems with a curve",
      short: "Substitute, get a quadratic equal to 0, and solve. Each x gives one intersection point.",
      body: `<p>When both equations start with \"y =\", set the right sides equal. That removes y and leaves one equation in x. For ${M("y = x² + x − 4")} and ${M("y = 2x + 2")}: set them equal, ${M("x² + x − 4 = 2x + 2")}, so ${M("x² − x − 6 = 0")} and ${M("(x − 3)(x + 2) = 0")}. The points are (3, 8) and (−2, −2). Always put each x back into the <b>simpler</b> equation (usually the line) to get its y.</p>
<p>If one equation isn't solved for y, solve it first, or substitute the line into the other equation. For a circle like ${M("x² + y² = 50")} and the line ${M("y = x")}, substitution gives ${M("2x² = 50")}, so ${M("x = ±5")} and the points are (5, 5) and (−5, −5).</p>
<p>If a question asks only how many solutions, the discriminant of that quadratic answers it. In Desmos, graph both and count the crossings.</p>`,
      lab: { type: "steps", title: "Solve a system",
        intro: "Step through each one.",
        sets: [
          { name: "Line and parabola", steps: [
            ["y = x² − 5x + 1 and y = x − 4", "Set the right sides equal."],
            ["x² − 6x + 5 = 0", "Subtract x − 4 from both sides."],
            ["(x − 1)(x − 5) = 0", "x = 1 or x = 5."],
            ["(1, −3) and (5, 1)", "Put each x into y = x − 4."]] }
        ] },
      labs: [ { type: "explore", title: "Line meets curve",
        intro: "Tilt and slide the line y = mx + b. Switch between the parabola y = x² − 4x + 1 and the circle x² + y² = 25. The substituted quadratic and its discriminant update with the picture.",
        params: [ { k: "m", label: "Slope m", min: -3, max: 3, step: 0.25, v: 1 }, { k: "b", label: "Intercept b", min: -6, max: 6, step: 0.5, v: -3 } ],
        toggles: [ { k: "c", label: "Use the circle x² + y² = 25", v: false } ],
        presets: [ ["Parabola: two points", { c: false, m: 1, b: -3 }], ["Parabola: tangent", { c: false, m: -2, b: 0 }], ["Parabola: misses", { c: false, m: -2, b: -3 }], ["Circle: two points", { c: true, m: 2, b: 5 }], ["Circle: tangent", { c: true, m: 0, b: 5 }] ],
        calc: "const VS=['x²','x','']; const ps=a=>{ let s='', first=true; a.forEach((q,i)=>{ if(Math.abs(q)<1e-9) return; s+=first?tm(q,VS[i]):' '+sg(q,VS[i]); first=false; }); return s||'0'; }; let A,B,C; if(c){ A=1+m*m; B=2*m*b; C=b*b-25; } else { A=1; B=-(4+m); C=1-b; } const D=B*B-4*A*C; const xs=D<-1e-9?[]:Math.abs(D)<1e-9?[-B/(2*A)]:[(-B-Math.sqrt(D))/(2*A),(-B+Math.sqrt(D))/(2*A)]; const P=xs.map(x=>[x,m*x+b]); const n=P.length; return {D,P,n,q:ps([A,B,C])+' = 0',list:P.map(p=>pt(p[0],p[1])).join(' and ')||'none'};",
        read: [ ["k0", "${q}"], ["k2", "D = ${fmt(D)}"], ["k1", "${n===2?'2 points':n===1?'1 point (tangent)':'no points'}"] ],
        note: "Meeting points: ${list}. ${c?'For the circle, substitute y = '+((m?tm(m,'x'):'')+(b?(m?' '+sg(b):fmt(b)):'')||'0')+' into x² + y² = 25 and expand the square fully.':'Set x² − 4x + 1 equal to the line and move everything to one side.'}",
        graph: { x: [-8, 8], y: [-6.25, 6.25], sx: 2, sy: 2, fns: [ { f: "x*x-4*x+1", c: 0, when: "!c" }, { f: "Math.sqrt(25-x*x)", c: 0, from: -5, to: 5, when: "c" }, { f: "-Math.sqrt(25-x*x)", c: 0, from: -5, to: 5, when: "c" }, { f: "m*x+b", c: 1 } ], pts: "P.map(p=>[p[0],p[1],'','k3'])" } } ],
      worked: { title: "A line and a circle", stem: "Find the points where y = x + 4 meets x² + y² = 40.", steps: [
        ["Substitute the line into the circle.", "x² + (x + 4)² = 40"],
        ["Expand the square fully: (x + 4)² = x² + 8x + 16.", "2x² + 8x + 16 = 40"],
        ["Set to 0 and divide by 2.", "x² + 4x − 12 = 0"],
        ["Factor.", "(x + 6)(x − 2) = 0, so x = −6 or x = 2"],
        ["Get each y from the line.", "(2, 6) and (−6, −2)"] ] },
      trap: { title: "Trap: a square has a middle term", html: `<p><span class="ls-math">(x + 4)² = x² + 8x + 16</span>. <span class="ch-no">Wrong:</span> <span class="ls-math">x² + 16</span>. Dropping the 8x gives 2x² = 24 and answers that aren't on the circle.</p>` }
    },
    {
      id: "count", title: "Counting intersections",
      short: "A horizontal line y = k meets a parabola twice, once (at the vertex) or not at all.",
      body: `<p>For ${M("f(x) = x² − 4x")}, the minimum is at x = 2, where f(2) = −4. The line y = k meets the graph twice if k > −4, once if k = −4, and never if k < −4.</p>
<p>For a slanted line, substitute and use the discriminant from the quadratic formula chapter: positive means two points, zero means the line just touches, negative means no points.</p>
<p><b>Finding k for exactly one meeting point.</b> When does ${M("y = 2x + k")} meet ${M("y = x²")} exactly once? Set them equal and move everything to one side: ${M("x² − 2x − k = 0")}. One solution means the discriminant is 0: ${M("(−2)² − 4(1)(−k) = 4 + 4k = 0")}, so ${M("k = −1")}. Check: ${M("x² − 2x + 1 = (x − 1)²")} has the single root x = 1, so the line touches the parabola only at (1, 1).</p>`,
      worked: { title: "Worked example: two parabolas",
        stem: `How many solutions does the system ${M("y = 2x²")} and ${M("y = −x² + 12")} have?`,
        steps: [
          ["Set them equal.", `${M("2x² = −x² + 12")}.`],
          ["Solve.", `${M("3x² = 12")}, so ${M("x² = 4")} and x = 2 or −2.`],
          ["Answer.", "Two solutions: (2, 8) and (−2, 8)."]] }
    },
    {
      id: "notation", title: "Function notation: inputs, outputs and composition", short: "f(x) is the output for the input x, and a composition is worked from the inside out.",
      body: `<p><b>Reading the notation.</b> The parentheses in <span class="ls-math">f(x)</span> are not multiplication. The letter f names a rule, and <span class="ls-math">f(x)</span> is the result of applying that rule to the input x. On a graph, the input is the x-coordinate and the output is the y-coordinate.</p>
<p>Two questions sound alike but run in opposite directions. <b>Find f(5)</b>: you know the input, so go up from x = 5 to the curve and read the y-value. <b>Solve f(x) = 5</b>: you know the output, so draw the horizontal line y = 5 and read every x where it meets the curve. There can be two answers, one (at the vertex) or none.</p>
<p><b>Composition works inside out.</b> For <span class="ls-math">f(x) = 3x + 2</span> and <span class="ls-math">g(x) = x² − 1</span>: <span class="ls-math">g(f(1))</span> means f first, f(1) = 5, then g(5) = 24. In the other order, <span class="ls-math">f(g(1)) = f(0) = 2</span>. The SAT puts both numbers in the choices.</p>
<p><b>In Desmos</b>, a rule you type once is remembered. After a line such as <span class="ls-math">f(x) = x² − 4x</span>, a later line <span class="ls-math">f(−1)</span> shows that output (5), and graphing <span class="ls-math">y = 12</span> next to the curve shows which inputs give 12 (x = −2 and x = 6).</p>`,
      labs: [ { type: "explore", title: "Input to output, or output to input?",
        intro: "The curve is f(x) = x² − 4x. Find an output from an input, or switch to solving for the inputs that give an output.",
        params: [ { k: "a", label: "Input x", min: -2, max: 6, v: 5 }, { k: "k", label: "Target output k", min: -6, max: 12, v: 5 } ],
        toggles: [ { k: "s", label: "Solve f(x) = k instead", v: false } ],
        calc: "const fa=a*a-4*a; const D=4+k; const r=D<0?[]:D===0?[2]:[2-Math.sqrt(D),2+Math.sqrt(D)]; return {fa,r};",
        read: [ ["k1", "${s?'f(x) = '+fmt(k)+': '+(r.length?'x = '+r.map(x=>fmt(x)).join(' or '):'no solution'):'f('+fmt(a)+') = '+fmt(fa)}"] ],
        note: "${s?(r.length===2?'The line y = '+fmt(k)+' meets the curve twice, so two inputs give this output.':r.length===1?'The line touches the curve only at the vertex, so one input.':'The lowest output of f is −4, so no input gives '+fmt(k)+'.'):'One input always gives exactly one output: go up (or down) from x = '+fmt(a)+' to the curve and across to the y-axis.'}",
        graph: { x: [-3, 7], y: [-6, 13], sx: 1, sy: 2, fns: [ { f: "x*x-4*x", c: 0 }, { f: "k", c: 1, when: "s" } ], segs: "s?r.map(x=>[x,k,x,0,'fn f2 dash']):[[a,0,a,fa,'fn f2 dash'],[a,fa,0,fa,'fn f2 dash']]", pts: "s?r.map(x=>[x,k,'','k3']):[[a,fa,pt(a,fa),'k2']]" } } ]
    },
    {
      id: "transform", title: "Transformations",
      short: "Changes outside f move the graph up or down; changes inside move it left or right, the opposite way to the sign.",
      body: `<p>A transformation changes a function's rule so that its whole graph moves, flips or stretches. Changes <b>outside</b> the function act on the outputs (y-values), so they move the graph up and down. Changes <b>inside</b> the parentheses act on the inputs (x-values), so they move it left and right, and in the opposite direction to the sign.</p>
<div class="ch-table" role="table" aria-label="Transformations">
<div role="row" class="ch-th"><span role="columnheader">Change</span><span role="columnheader">Effect on the graph</span></div>
<div role="row"><span role="cell">${M("f(x) + k")}</span><span role="cell">up k (down if k is negative)</span></div>
<div role="row"><span role="cell">${M("f(x − h)")}</span><span role="cell">right h; ${M("f(x + h)")} moves left h</span></div>
<div role="row"><span role="cell">${M("−f(x)")}</span><span role="cell">flip over the x-axis</span></div>
<div role="row"><span role="cell">${M("f(−x)")}</span><span role="cell">flip over the y-axis</span></div>
<div role="row"><span role="cell">${M("a · f(x)")}</span><span role="cell">vertical stretch by a factor of |a| (a compression if |a| &lt; 1; a negative a also flips the graph)</span></div></div>
<p>Why is inside backward? Take ${M("g(x) = f(x − 5)")}. Then ${M("g(5) = f(0)")} and ${M("g(6) = f(1)")}: g produces each of f's outputs at an input 5 larger. Every point of the graph slides 5 to the right, even though the sign is a minus.</p>
<p>Track a key point, like a vertex: if f has vertex (2, −3), then ${M("f(x − 1) + 4")} has vertex (2 + 1, −3 + 4) = (3, 1).</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Change</th><th scope="col">Point rule</th></tr></thead><tbody>
<tr><td>f(x) + k</td><td>(x, y) → (x, y + k)</td></tr>
<tr><td>f(x − h)</td><td>(x, y) → (x + h, y)</td></tr>
<tr><td>−f(x)</td><td>(x, y) → (x, −y)</td></tr>
<tr><td>f(−x)</td><td>(x, y) → (−x, y)</td></tr>
<tr><td>a · f(x)</td><td>(x, y) → (x, a·y)</td></tr>
<tr><td>f(2x)</td><td>(x, y) → (x/2, y): squeezed toward the y-axis, half as wide</td></tr>
<tr><td>f(0.5x)</td><td>(x, y) → (2x, y): pulled away from the y-axis, twice as wide</td></tr>
</tbody></table></div>
<p><b>f(2x) is narrower, not wider.</b> For ${M("g(x) = f(2x)")}, ${M("g(5) = f(10)")}: g reaches each of f's values at half the input, so every point moves halfway to the y-axis. ${M("f(0.5x)")} does the reverse: ${M("g(10) = f(5)")}, so every x-coordinate doubles and the graph gets twice as wide. Inside changes act backward, for stretches as well as shifts.</p>
<p><b>Several changes at once.</b> In ${M("a · f(b(x − h)) + k")}, the order matters. Inside, do the squeeze or flip first and the shift second; outside, stretch or flip first and add k last. Tracking one point through each step keeps the order straight.</p>`,
      trap: { title: "Trap: inside goes the other way", html: `<p>${M("f(x + 4)")} moves the graph <b>left</b> 4, not right. The input x = −4 now does what x = 0 used to do.</p>` },
      lab: { type: "steps", title: "Transform a graph",
        intro: "Step through each one.",
        sets: [
          { name: "Shift", steps: [
            ["f(x) = x², g(x) = f(x − 3) + 2", "Inside: − 3 means right 3. Outside: + 2 means up 2."],
            ["g(x) = (x − 3)² + 2", "Vertex moves from (0, 0) to (3, 2)."]] },
          { name: "Reflect", steps: [
            ["f(x) = x², g(x) = −f(x) + 1", "First flip over the x-axis, then move up 1."],
            ["g(x) = −x² + 1", "Opens down, with its maximum at (0, 1)."]] }
        ] },
      labs: [ { type: "explore", title: "Transformation playground",
        intro: "Pick a parent function, then shift, stretch and flip it. The dashed curve is the parent; the dot follows one marked point of the parent through every change.",
        params: [ { k: "h", label: "h: inside shift, f(x − h)", min: -5, max: 5, v: 3 }, { k: "k", label: "k: outside shift, + k", min: -5, max: 5, v: -2 }, { k: "sv", label: "a: vertical stretch, a · f(x)", min: 0.5, max: 3, step: 0.5, v: 1 } ],
        toggles: [ { k: "fy", label: "−f(x)", v: false }, { k: "fx", label: "f(−x)", v: false }, { k: "c2", label: "f(2x)", v: false } ],
        presets: [ ["y = x²", { p: 0 }], ["y = √x", { p: 1 }], ["y = |x|", { p: 2 }], ["f(x + 2) − 3", { h: -2, k: -3, sv: 1, fy: false, fx: false, c2: false }], ["−f(x) + 4", { h: 0, k: 4, sv: 1, fy: true, fx: false, c2: false }], ["f(−2x)", { h: 0, k: 0, sv: 1, fy: false, fx: true, c2: true }] ], init: { p: 0 },
        calc: "const bb=(fx?-1:1)*(c2?2:1), aa=(fy?-1:1)*sv; const nm=['x²','√x','|x|'][p]; const A0=[[-2,4],[4,2],[-3,3]][p]; const ins=(fx?'−':'')+(c2?'2':'')+(h===0?'x':(fx||c2?'(x '+sg(-h)+')':'x '+sg(-h))); const g=(aa===1?'':aa===-1?'−':fmt(aa))+'f('+ins+')'+(k?' '+sg(k):''); const X1=h+A0[0]/bb, Y1=aa*A0[1]+k; const moves=[]; if(c2) moves.push('squeezed to half as wide'); if(fx) moves.push('flipped over the y-axis'); if(h) moves.push((h>0?'moved right ':'moved left ')+Math.abs(h)); if(sv>1) moves.push('stretched vertically by a factor of '+fmt(sv)); if(sv<1) moves.push('compressed vertically by a factor of '+fmt(sv)); if(fy) moves.push('flipped over the x-axis'); if(k) moves.push((k>0?'moved up ':'moved down ')+Math.abs(k)); return {bb,aa,g,X1,Y1,nm,moves,A0};",
        read: [ ["k0", "f(x) = ${nm}"], ["k1", "g(x) = ${g}"], ["k2", "${pt(A0[0],A0[1])} → ${pt(X1,Y1)}"] ],
        note: "${moves.length?'In order, the parent is '+moves.join(', then ')+'.':'No change yet.'} Inside changes (f(2x), f(−x), then h) act on x and run backward; outside changes (a, −, then k) act on y and do what they look like. The order matters when changes are combined.",
        graph: { x: [-8, 8], y: [-8, 8], sx: 2, sy: 2, fns: [ { f: "p===0?x*x:p===1?Math.sqrt(x):Math.abs(x)", c: 1, dash: true }, { f: "(u=>aa*(p===0?u*u:p===1?Math.sqrt(u):Math.abs(u))+k)(bb*(x-h))", c: 0 } ], pts: "[[A0[0],A0[1],''],[X1,Y1,pt(X1,Y1),'k3']]" } } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Transformations given as tables, systems with a circle, and parameters that control the count.",
      body: `<ul><li><b>Tables instead of graphs.</b> If f is given as a table, ${M("g(x) = f(x) + 3")} adds 3 to every output, and ${M("g(x) = f(x − 2)")} shifts every input by 2: ${M("g(5) = f(3)")}.</li>
<li><b>Which equation matches the moved graph?</b> Find how the vertex or another clear point moved, then pick the equation with that shift.</li>
<li><b>Systems with circles or two curves.</b> Substitute and solve the resulting quadratic; there may be two points with the same y.</li>
<li><b>Parameters.</b> \"For what value of k does the line meet the parabola once?\" Set the discriminant to 0.</li>
<li><b>Order of reflections and shifts.</b> In ${M("−f(x) + 1")}, flip first, then move up. Track a point to be sure.</li></ul>
<p><b>Check what the stem asks for.</b> Solving a system gives x first, but many questions want something built from the point instead: its y-coordinate, the product xy, or the larger of two y-values. The x-value you found often appears among the choices, so reread the question before you pick.</p>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Desmos is at its strongest here: graph both sides and click the intersections.",
      body: `<p>For systems, typing both equations into Desmos and clicking the crossing points is often faster than algebra, and it shows how many solutions exist at a glance. Use algebra when the answer must be exact, like ${M("2 + √3")}.</p>
<p>For transformations, Desmos lets you type ${M("f(x) = x²")} and then ${M("f(x − 3) + 2")} on the next line, so you can see exactly where the graph moved. Sliders for h and k show the shifts live.</p>
<p><b>Two more Desmos moves.</b> Desmos accepts a circle exactly as written, so type ${M("x² + y² = 25")} without solving for y. To find a k that makes a line tangent, type ${M("y = 2x + k")}, accept the slider Desmos offers, and drag until the two crossings merge into one touching point; then use the discriminant if the question needs an exact value.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `The graph of ${M("g(x) = f(x) − 5")} is the graph of f shifted in which way?`, choices: ["Down 5 units", "Up 5 units", "Left 5 units", "Right 5 units"], answer: 0,
      why: ["Subtracting outside f lowers every y-value by 5.", "Up would be + 5.", "Left and right come from changes inside the parentheses.", "Left and right come from changes inside the parentheses."] },
    { lvl: "Easy", stem: `The graph of ${M("g(x) = f(x + 4)")} is the graph of f shifted in which way?`, choices: ["Left 4 units", "Right 4 units", "Up 4 units", "Down 4 units"], answer: 0,
      why: ["Inside the parentheses, + 4 moves the graph left.", "Inside, the direction is the opposite of the sign.", "Up would be f(x) + 4.", "Down would be f(x) − 4."] },
    { lvl: "Medium", stem: `The system ${M("y = x²")} and ${M("y = 3x + 10")} has two solutions. What is the greater of the two y-values?`, num: 25,
      exp: "x² − 3x − 10 = 0 gives (x − 5)(x + 2) = 0. At x = 5, y = 25; at x = −2, y = 4." },
    { lvl: "Medium", stem: `The graph of f has its vertex at ${M("(−1, 4)")}. What is the vertex of the graph of ${M("g(x) = f(x + 3) − 2")}?`, choices: ["(−4, 2)", "(2, 2)", "(−4, 6)", "(2, 6)"], answer: 0,
      why: ["Left 3 and down 2: (−1 − 3, 4 − 2).", "x + 3 moves left, not right.", "− 2 outside moves down, not up.", "Both shifts are in the wrong direction."] },
    { lvl: "Medium", stem: `How many solutions does the system ${M("y = x² + 2")} and ${M("y = −x² + 2")} have?`, choices: ["1", "0", "2", "4"], answer: 0,
      why: ["x² + 2 = −x² + 2 gives 2x² = 0, so only x = 0: the point (0, 2).", "They share the point (0, 2).", "x² = 0 has only one solution.", "Two parabolas here meet at most twice; these meet once."] },
    { lvl: "Medium", stem: `The point ${M("(2, 7)")} lies on the graph of ${M("y = f(x)")}. Which point must lie on the graph of ${M("y = f(x − 3) + 1")}?`, choices: ["(5, 8)", "(−1, 8)", "(5, 6)", "(−1, 6)"], answer: 0,
      why: ["Inside − 3 moves right 3 and outside + 1 moves up 1: (2 + 3, 7 + 1).", "x − 3 moves the graph right, not left.", "+ 1 outside moves the graph up, not down.", "Both shifts are in the wrong direction."] },
    { lvl: "Medium", stem: "The functions f and g are defined by f(x) = 2x − 5 and g(x) = x² + 3. What is the value of g(f(4))?", choices: ["33", "19", "12", "57"], answer: 2,
      why: ["That is f(g(4)) = f(19): the functions were applied in the wrong order.", "That is g(4), which skips f entirely.", "Inside out: f(4) = 8 − 5 = 3, then g(3) = 9 + 3 = 12.", "That multiplies g(4) = 19 by f(4) = 3. Composition means using one output as the next input, not multiplying."] },
    { lvl: "Hard", stem: `For ${M("f(x) = x² − 6x")}, the line ${M("y = k")} meets the graph of f at exactly one point. What is the value of ${M("k")}?`, num: -9,
      exp: "A horizontal line touches a parabola once only at the vertex. The vertex is at x = 3, and f(3) = 9 − 18 = −9." },
    { lvl: "Hard", stem: `The system ${M("y = 2x − 5")} and ${M("x² + y² = 25")} has two solutions. What is the positive y-coordinate among the solutions?`, num: 3,
      exp: "Substitute: x² + (2x − 5)² = 25, so x² + 4x² − 20x + 25 = 25 and 5x² − 20x = 0. Then 5x(x − 4) = 0, so x = 0 or x = 4. From the line, y = −5 or y = 3. The positive y-coordinate is 3." },
    { lvl: "Hard", stem: `In the xy-plane, the line ${M("y = 4x + c")} meets the parabola ${M("y = x² + 2")} at exactly one point. What is the value of ${M("c")}?`, num: -2,
      exp: "Set equal: x² + 2 = 4x + c, so x² − 4x + (2 − c) = 0. Exactly one point means the discriminant is 0: 16 − 4(2 − c) = 8 + 4c = 0, so c = −2. Check: x² − 4x + 4 = (x − 2)², one root, at the point (2, 6)." },
    { lvl: "Hard", stem: "The point (−2, 6) lies on the graph of y = f(x). Which point must lie on the graph of y = 3f(−x) − 4?", choices: ["(−2, 14)", "(2, 14)", "(2, 2)", "(2, −22)"], answer: 1,
      why: ["f(−x) flips the graph over the y-axis, so the x-coordinate changes sign.", "f(−x) needs x = 2 to evaluate f(−2) = 6. Then 3 × 6 − 4 = 14.", "That skips the stretch: the output must be multiplied by 3 before subtracting 4.", "That flips the output too. The minus sign is inside, so only x changes sign."] }
  ],
  takeaway: "A solution is a point on both graphs. For a system with a curve, substitute, solve the quadratic (or check its discriminant), and put each x back into the line. For transformations, outside changes move the graph up or down, inside changes move it the opposite way left or right, and a minus sign reflects it. Track one point through every change."
};
