// Chapter: Slope and linear equations (Math, Unit 1: Algebra, chapter 3). Drawn by assets/chapter.js; built by tools/build-pages.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Slope and linear equations",
  unit: "Math · Unit 1: Algebra · Chapter 3",
  minutes: 22,
  lesson: "linear-functions",
  next: ["systems-of-equations", "Systems of equations and solution counts"],
  intro: "Lines are the most common graph on SAT Math. This chapter starts with what makes a relationship linear, then covers slope, the three ways to write a line, how parallel and perpendicular lines are related, what slope and intercept mean in a real situation, and how to build an equation from a table or a graph.",
  inShort: [
    "Slope is rise over run: (y₂ − y₁) / (x₂ − x₁). It is the change in y for each 1 added to x.",
    "In y = mx + b, m is the slope and b is the y-intercept (the value when x = 0).",
    "Parallel lines have equal slopes; perpendicular slopes are negative reciprocals, like 2 and −1/2.",
    "From a table: the slope is the change in y over the change in x; the y-intercept is the y-value when x = 0."
  ],
  keys: [
    { big: "m = Δy / Δx", t: "Slope", d: "How much y changes for each step of 1 in x." },
    { big: "y = mx + b", t: "Slope-intercept", d: "The form you read meaning from fastest." },
    { big: "m₁ · m₂ = −1", t: "Perpendicular", d: "Flip the slope and change its sign." }
  ],
  sections: [
    {
      id: "why", title: "What makes a relationship linear",
      short: "A linear relationship changes by the same amount for every equal step. Its graph is a straight line.",
      body: `<p>A taxi charges $3 to start and $2 for every mile. The cost goes 3, 5, 7, 9, … for 0, 1, 2, 3 miles. Each extra mile adds exactly $2, every time. That steady, constant rate of change is what makes a relationship <b>linear</b>, and it's why the graph is a straight line: every step to the right climbs the same amount.</p>
<p>Two numbers describe the whole situation: the <b>rate</b> (2 dollars per mile) and the <b>starting value</b> (3 dollars at 0 miles). In the equation ${M("C = 2d + 3")}, where d is the number of miles, those are the slope and the y-intercept. Nearly every SAT question about lines is really asking about one of those two numbers.</p>`
    },
    {
      id: "slope", title: "Slope",
      short: "Rise over run between any two points. Positive slopes go up to the right, negative slopes go down.",
      body: `<p>Between ${M("(1, 2)")} and ${M("(4, 11)")}, y rises 9 while x runs 3, so the slope is ${M("9 / 3 = 3")}. Subtract in the same order on top and bottom.</p>
<p>Two slips cost the most points. One is putting the x-change on top: the y-change always goes in the numerator. The other is losing a minus sign when a coordinate is negative: from ${M("(−2, 1)")} to ${M("(3, 6)")}, the run is ${M("3 − (−2) = 5")}, not 1.</p>
<ul><li>A horizontal line has slope 0. A vertical line has no defined slope.</li>
<li>In a table, the slope is the change in y divided by the change in x between any two rows. If that ratio isn't the same everywhere, the table isn't linear.</li></ul>
<p>The size of the slope tells you steepness. A slope of 5 is steeper than a slope of 1; a slope of ${M("−5")} is just as steep as 5 but goes down. A slope of ${M("1/4")} is gentle: up 1 for every 4 across.</p>`,
      labs: [ { type: "explore", title: "Rise over run",
        intro: "Move points A and B. The dashed legs show the run (across) and the rise (up or down).",
        params: [ { k: "x1", label: "A: x", min: -6, max: 6, v: -4 }, { k: "y1", label: "A: y", min: -6, max: 6, v: -2 }, { k: "x2", label: "B: x", min: -6, max: 6, v: 4 }, { k: "y2", label: "B: y", min: -6, max: 6, v: 4 } ],
        presets: [ ["Gentle climb", { x1: -4, y1: -2, x2: 4, y2: 4 }], ["Downhill", { x1: -3, y1: 4, x2: 3, y2: -2 }], ["Flat", { x1: -4, y1: 2, x2: 5, y2: 2 }], ["Vertical", { x1: 2, y1: -3, x2: 2, y2: 4 }], ["Negative coordinates", { x1: -6, y1: 2, x2: 3, y2: -4 }] ],
        calc: "const rise=y2-y1, run=x2-x1, p=v=>v<0?'('+fmt(v)+')':fmt(v); const same=rise===0&&run===0; const m=run===0?null:rise/run; const kind=same?'not defined here: A and B are the same point, and one point cannot fix a line':run===0?'undefined (a vertical line)':m>0?'positive: uphill left to right':m<0?'negative: downhill left to right':'zero (a horizontal line)'; return {rise,run,m,kind,same,sub:'('+fmt(y2)+' − '+p(y1)+') / ('+fmt(x2)+' − '+p(x1)+')'};",
        read: [ ["k2", "rise ${fmt(rise)}, run ${fmt(run)}"], ["k1", "slope ${same?'needs two different points':m===null?'undefined':fr(m)}"] ],
        note: "m = ${sub} = ${fmt(rise)}/${fmt(run)}${m===null?', and you cannot divide by 0':''}. The slope is ${kind}.${m!==null&&m!==0?' Every 1 step right, y changes by '+fmt(m)+'.':''} Swapping A and B flips both signs, so the slope stays the same.",
        graph: { x: [-7, 7], y: [-7, 7], sx: 1, sy: 1, fns: [ { f: "m===null?NaN:y1+m*(x-x1)", c: 0 } ], vl: "run===0&&!same?[[x1,0]]:[]", segs: "[[x1,y1,x2,y1,'fn f2 dash'],[x2,y1,x2,y2,'fn f2 dash']]", pts: "[[x1,y1,'A','k2'],[x2,y2,'B','k3']]" } },
        { type: "sort", title: "Sort by the sign of the slope",
        intro: "Classify each line by its slope. You only need the sign, not the exact value.", bins: ["Positive", "Negative", "Zero", "Undefined"],
        items: [
          ["y = 9 − 2x", 1, "The x-term is −2x, so the slope is −2: downhill."],
          ["y = −1.5", 2, "No x at all: every point has y = −1.5, a horizontal line with slope 0."],
          ["x = 8", 3, "No y: a vertical line, so the run is 0 and the slope is undefined."],
          ["Through (−4, −6) and (2, 1)", 0, "Moving right, y goes up: rise 7, run 6."],
          ["3x + 2y = 10", 1, "Solve for y: y = −1.5x + 5. (Shortcut: −A/B = −3/2.)"],
          ["Through (−2, 6) and (4, 6)", 2, "The y-values match, so the rise is 0."],
          ["2x − 5y = 1", 0, "−A/B = −2/(−5) = 2/5, positive."],
          ["Through (7, 1) and (7, −8)", 3, "The x-values match, so the run is 0."]
        ], end: "Positive and negative come from the sign; zero means no x in y = …; undefined means no y in the equation." }
      ]
    },
    {
      id: "forms", title: "Three ways to write a line",
      short: "Slope-intercept, point-slope and standard form all describe the same line. Rearrange to the one that answers the question.",
      body: `<ul><li><b>Slope-intercept:</b> ${M("y = mx + b")}. Read the slope and y-intercept directly.</li>
<li><b>Point-slope:</b> ${M("y − y₁ = m(x − x₁)")}. Use it when you know a point and the slope. The form has minus signs built in, so the point's coordinates show up with the opposite sign: ${M("y + 4 = −3(x − 6)")} is ${M("y − (−4) = −3(x − 6)")}, so the line passes through ${M("(6, −4)")}, not ${M("(−6, 4)")}.</li>
<li><b>Standard:</b> ${M("Ax + By = C")}. The slope is ${M("−A/B")}; the intercepts come from setting x = 0 or y = 0.</li></ul>`,
      lab: { type: "steps", title: "Find the equation",
        intro: "Step through each one.",
        sets: [
          { name: "Two points", steps: [
            ["Line through (−1, 4) and (3, −8)", "Find the slope first."],
            ["m = (−8 − 4) / (3 − (−1)) = −12 / 4 = −3", "Same order on top and bottom."],
            ["4 = −3(−1) + b", "Put one point into y = −3x + b."],
            ["b = 1, so y = −3x + 1", "Check the other point: −3(3) + 1 = −8 ✓"]] },
          { name: "Standard form", steps: [
            ["6x − 2y = 10", "Get y alone to read the slope."],
            ["−2y = −6x + 10", "Subtract 6x from both sides."],
            ["y = 3x − 5", "Divide every term by −2. Slope 3, y-intercept −5."]] }
        ] },
      labs: [ { type: "explore", title: "Unpack Ax + By = C",
        intro: "Set A, B and C. The slope, both intercepts and the slope-intercept form update.",
        params: [ { k: "A", label: "A", min: -8, max: 8, v: 5 }, { k: "B", label: "B", min: -8, max: 8, v: 2 }, { k: "C", label: "C", min: -12, max: 12, v: 10 } ],
        presets: [ ["5x + 2y = 10", { A: 5, B: 2, C: 10 }], ["4x − 5y = 10", { A: 4, B: -5, C: 10 }], ["3x + 6y = −12", { A: 3, B: 6, C: -12 }], ["x = 3 (B = 0)", { A: 1, B: 0, C: 3 }] ],
        calc: "const lhs=(A?tm(A,'x'):'')+(B?(A?' '+sg(B,'y'):tm(B,'y')):'')||'0'; const m=B===0?null:-A/B, yi=B===0?null:C/B, xi=A===0?null:C/A; const si=B===0?(A===0?'not a line':'x = '+fr(C/A)+' (vertical)'):'y = '+(m===0?'':(m===1?'':m===-1?'−':Number.isInteger(m)?fr(m):'('+fr(m)+')')+'x')+(yi===0&&m!==0?'':(m===0?fr(yi):' '+(yi<0?'− ':'+ ')+fr(Math.abs(yi)))); return {lhs,m,yi,xi,si};",
        read: [ ["k0", "${lhs} = ${fmt(C)}"], ["k1", "${si}"], ["k2", "slope ${m===null?'undefined':fr(m)}"] ],
        note: "${A===0&&B===0?'With A = 0 and B = 0 there is no x and no y left, so this is not a line at all. Make A or B nonzero.':'Slope = −A/B'+(m===null?' is undefined because B = 0':' = '+fr(m))+'. y-intercept C/B '+(yi===null?'does not exist':'= '+fr(yi))+'; x-intercept C/A '+(xi===null?'does not exist (horizontal line)':'= '+fr(xi))+'.'}",
        graph: { x: [-8, 8], y: [-8, 8], sx: 2, sy: 2, fns: [ { f: "B===0?NaN:(C-A*x)/B", c: 0 } ], vl: "B===0&&A!==0?[[C/A,0]]:[]", pts: "(yi!==null?[[0,yi,'y-int','k2']]:[]).concat(xi!==null?[[xi,0,'x-int','k3']]:[])" } } ]
    },
    {
      id: "parallel", title: "Parallel and perpendicular lines",
      short: "Parallel lines have the same slope. Perpendicular lines have slopes that are negative reciprocals.",
      body: `<p><b>Parallel lines</b> never meet, so they rise at exactly the same rate: their slopes are <b>equal</b>. ${M("y = 3x + 1")} and ${M("y = 3x − 5")} are parallel. Only the intercept differs. (If the intercept matched too, they would be the same line.)</p>
<p><b>Perpendicular lines</b> cross at a right angle. Their slopes are <b>negative reciprocals</b>: flip the fraction and change the sign. A slope of ${M("2")} pairs with ${M("−1/2")}; a slope of ${M("−3/4")} pairs with ${M("4/3")}. A quick check: the two slopes multiply to ${M("−1")}.</p>
<p><b>Special cases.</b> A horizontal line (slope 0) is perpendicular to a vertical line (undefined slope). Two horizontal lines are parallel, and so are two vertical lines.</p>
<p>On the SAT, the given line is often in standard form, like ${M("4x − 2y = 7")}. Rewrite it as ${M("y = mx + b")} first, or use the shortcut: the slope of ${M("Ax + By = C")} is ${M("−A/B")}.</p>`,
      lab: { type: "steps", title: "Build a perpendicular line",
        intro: "Step through it.",
        sets: [
          { name: "Perpendicular", steps: [
            ["Perpendicular to y = 2x + 1, through (4, 3)", "A perpendicular slope is the negative reciprocal of 2."],
            ["m = −1/2", "Flip 2 to 1/2 and change the sign."],
            ["3 = −1/2 · 4 + b", "Put in the point."],
            ["b = 5, so y = −1/2 x + 5", "3 = −2 + b gives b = 5."]] }
        ] },
      worked: { title: "Worked example: parallel line",
        stem: `Line k is parallel to ${M("4x − 2y = 7")} and passes through ${M("(0, −3)")}. Which equation defines line k?`,
        steps: [
          ["Find the slope of the given line.", `${M("−2y = −4x + 7")}, so ${M("y = 2x − 3.5")}. Slope 2.`],
          ["Parallel means the same slope.", "Line k also has slope 2."],
          ["Use the point.", "(0, −3) is the y-intercept, so b = −3."],
          ["Answer.", `${M("y = 2x − 3")}.`]] },
      labs: [ { type: "explore", title: "Parallel or perpendicular",
        intro: "Choose line 1's slope, switch line 2 between perpendicular and parallel, and slide line 2 to a new position.",
        params: [ { k: "b2", label: "Line 2 position", min: -6, max: 6, v: 3, show: "${pp&&m1===0?'x = '+fmt(b2):'b = '+fmt(b2)}" } ],
        toggles: [ { k: "pp", label: "Perpendicular (off: parallel)", v: true } ],
        presets: [ ["m = 3", { m1: 3 }], ["m = −5/2", { m1: -2.5 }], ["m = 1/3", { m1: 1/3 }], ["Flat line (m = 0)", { m1: 0 }] ], init: { m1: 3 },
        calc: "const vert=pp&&m1===0; const m2=pp?(m1===0?null:-1/m1):m1; return {vert,m2};",
        read: [ ["k0", "line 1: y = ${m1===0?'1':(Number.isInteger(m1)?fr(m1):'('+fr(m1)+')')+'x + 1'}"], ["k1", "line 2 slope: ${m2===null?'undefined (vertical)':fr(m2)}"] ],
        note: "${pp?(m1===0?'A horizontal line is perpendicular to a vertical one, so there is no negative reciprocal to compute. A vertical line has no y-intercept, so the slider now sets where line 2 crosses the x-axis: x = '+fmt(b2)+'.':'Flip and change the sign: '+fr(m1)+' → '+fr(m2)+'. Check: '+fr(m1)+' × '+fr(m2)+' = −1.'):'Same slope, '+(b2===1?'same intercept: it is the same line.':'different intercept: the lines never meet.')}",
        graph: { x: [-6, 6], y: [-6, 6], sx: 2, sy: 2, fns: [ { f: "m1*x+1", c: 1 }, { f: "vert?NaN:m2*x+b2", c: 0 } ], vl: "vert?[[b2,0]]:[]" } } ]
    },
    {
      id: "context", title: "Slope and intercept in context",
      short: "The slope is a rate: units of y per unit of x. The y-intercept is the starting value, when x = 0.",
      body: `<p>If a phone's battery charge, in percent, t hours after unplugging is ${M("B = 90 − 6t")}, then:</p>
<ul><li><b>90</b> is the charge at the start (t = 0).</li><li><b>−6</b> means the charge drops 6 percentage points each hour.</li><li>The t-intercept, where ${M("B = 0")}, is when the battery runs out: ${M("t = 15")} hours.</li></ul>
<p>Say the units out loud: \"percent per hour\" tells you it is a rate.</p>`,
      trap: { title: "Trap: the value after 1 unit", html: `<p>In ${M("B = 90 − 6t")}, 6 is <b>not</b> the charge after 1 hour (that is 84). It is the change per hour.</p>` }
    },
    {
      id: "build", title: "Building an equation from a table or graph",
      short: "Find the rate, then find the value at x = 0. Those two numbers are the whole equation.",
      body: `<p><b>From a table.</b> Pick two rows and find the slope. Then use one row to find b. For the table x: 1, 4, 7 and y: 2, 11, 20, the slope is ${M("9/3 = 3")}, and ${M("2 = 3(1) + b")} gives ${M("b = −1")}, so ${M("y = 3x − 1")}. If the table includes ${M("x = 0")}, that row's y-value is b straight away.</p>
<p><b>From a graph.</b> Read where the line crosses the y-axis for b. Then pick two points where the line crosses grid corners exactly, and count rise over run. Check the scale on each axis; one square may stand for 2 or 5 units.</p>
<p><b>Function notation.</b> If ${M("f")} is linear, ${M("f(4) = 10")} just means the point ${M("(4, 10)")} is on the line. Two such facts give you two points, and from there the slope and the equation.</p>`
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Standard form in disguise, slopes in context, and unknown constants in points.",
      body: `<ul><li><b>Equations not in y = mx + b.</b> ${M("5x + 2y = 18")} has slope ${M("−5/2")}. Solve for y, or use ${M("−A/B")}.</li>
<li><b>Interpretation.</b> "What does 2.5 represent?" The slope is always a change per one unit of x, with units like "dollars per month". The intercept is the value when x is 0.</li>
<li><b>Unknown constants.</b> A line through ${M("(2, k)")} and ${M("(k, 8)")} with a given slope: set up the slope formula and solve for k.</li>
<li><b>Parallel and perpendicular in standard form.</b> Convert both lines to slopes first.</li>
<li><b>No solution or infinitely many.</b> Lines with the same slope and different intercepts never meet. That idea leads straight into the next chapter.</li></ul>`,
      labs: [ { type: "explore", title: "Hidden constants in a system",
        intro: "Line 1 is 3x − y = −2, which is y = 3x + 2. Slide k and c in line 2, kx − 2y = c, and watch the number of solutions.",
        params: [ { k: "k", label: "k", min: -8, max: 10, v: 6 }, { k: "c", label: "c", min: -10, max: 10, v: 2 } ],
        presets: [ ["No solution", { k: 6, c: 2 }], ["Infinitely many", { k: 6, c: -4 }], ["One solution", { k: 2, c: 4 }] ],
        calc: "const m2=k/2, b2=-c/2; const n=m2!==3?1:b2===2?Infinity:0; const X0=n===1?(b2-2)/(3-m2):null; return {m2,b2,n,X0,Y0:n===1?3*X0+2:null};",
        read: [ ["k0", "line 2: y = ${m2===0?fr(b2):(m2===1?'':m2===-1?'−':Number.isInteger(m2)?fr(m2):'('+fr(m2)+')')+'x'+(b2===0?'':' '+(b2<0?'−':'+')+' '+fr(Math.abs(b2)))}"], ["k1", "${n===1?'one solution':n===0?'no solution':'infinitely many solutions'}"] ],
        note: "${n===1?'Different slopes (3 and '+fr(m2)+'), so the lines cross once, at '+pt(X0,Y0)+'.':n===0?'Same slope 3 (k/2 = 3, so k = 6) but different intercepts: parallel lines never meet.':'Same slope and same intercept: the two equations describe one line.'}",
        graph: { x: [-6, 6], y: [-8, 10], sx: 2, sy: 2, fns: [ { f: "3*x+2", c: 1 }, { f: "m2*x+b2", c: 0, dash: true } ], pts: "n===1?[[X0,Y0,'','k3']]:[]" } } ]
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Read slope and intercept by eye; use Desmos to check a line through given points.",
      body: `<p>Most line questions take under a minute. Write the slope first, because nearly every follow-up step uses it.</p>
<p>In Desmos, type the points, such as ${M("(−1, 4)")} and ${M("(3, −8)")}, then type a candidate equation and see whether the line passes through both.</p>
<p><b>Fit a line from a table.</b> In Desmos, add a table, enter the x₁ and y₁ values, and on the next line type <span class="ls-math">y₁ ~ mx₁ + b</span>. Desmos reports m and b. Clear the screen between questions: letters like m and b stay defined, and a leftover value can quietly change your next graph.</p>
<p><b>Hidden constants.</b> Type <span class="ls-math">kx − 2y = c</span>, add sliders, and drag until the lines are parallel or the same. Then confirm with the slopes by hand.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: `What is the slope of the line through ${M("(2, −1)")} and ${M("(5, 11)")}?`, num: 4,
      exp: "(11 − (−1)) / (5 − 2) = 12 / 3 = 4." },
    { lvl: "Easy", stem: `What is the y-intercept of the graph of ${M("3x + 4y = 24")}?`, choices: ["(0, 6)", "(0, 8)", "(0, 24)", "(0, 3/4)"], answer: 0,
      why: ["Set x = 0: 4y = 24, so y = 6.", "8 comes from setting y = 0: that is the x-intercept.", "This forgets to divide by 4.", "This divides 3 by 4, which isn't an intercept."] },
    { lvl: "Medium", stem: `As snow melts, the depth ${M("d")}, in centimeters, of a snowpack ${M("t")} days after a thaw begins is ${M("d = 48 − 2.5t")}. What is the best interpretation of 2.5?`, choices: ["The depth decreases by 2.5 centimeters each day.", "The depth is 2.5 centimeters when the thaw begins.", "The snow is gone 2.5 days after the thaw begins.", "The depth is 2.5 centimeters after 1 day."], answer: 0,
      why: ["2.5 is multiplied by t and subtracted: a decrease per day.", "The depth when the thaw begins (t = 0) is 48, not 2.5.", "The snow is gone when 48 − 2.5t = 0, after 19.2 days.", "After 1 day the depth is 48 − 2.5 = 45.5. The 2.5 is the change, not the depth."] },
    { lvl: "Medium", stem: `Which equation defines a line perpendicular to ${M("y = −3x + 4")}?`, choices: [`${M("y = (1/3)x − 2")}`, `${M("y = −3x − 2")}`, `${M("y = 3x + 4")}`, `${M("y = −(1/3)x + 4")}`], answer: 0,
      why: ["The negative reciprocal of −3 is 1/3.", "Same slope: this line is parallel.", "This changes the sign but doesn't flip the number.", "This flips the number but keeps the sign."] },
    { lvl: "Medium", stem: `Which equation defines the line with slope ${M("1/2")} that passes through the point ${M("(−7, 2)")}?`, choices: [`${M("y − 2 = (1/2)(x + 7)")}`, `${M("y + 2 = (1/2)(x − 7)")}`, `${M("y − 2 = (1/2)(x − 7)")}`, `${M("y + 7 = (1/2)(x − 2)")}`], answer: 0,
      why: ["Point-slope form is y − y₁ = m(x − x₁). With y₁ = 2 and x₁ = −7: y − 2 = (1/2)(x − (−7)) = (1/2)(x + 7).", "Both signs are flipped: this line passes through (7, −2).", "The x-sign is wrong: x − 7 puts the point at x = 7, so this line passes through (7, 2).", "The coordinates are swapped: this line passes through (2, −7)."] },
    { lvl: "Medium", stem: `A line has slope −2 and passes through ${M("(2, 7)")}. What is the x-coordinate of its x-intercept?`, num: 5.5,
      exp: "y − 7 = −2(x − 2) gives y = −2x + 11. Set y = 0: x = 5.5." },
    { lvl: "Medium", stem: "For a linear relationship, the table shows x-values of 2, 5 and 8 with y-values of 11, 20 and 29. Which equation fits the table?", choices: [`${M("y = 3x + 5")}`, `${M("y = 9x − 7")}`, `${M("y = 3x + 11")}`, `${M("y = (1/3)x + 5")}`], answer: 0,
      why: ["Slope (20 − 11)/(5 − 2) = 3. Then 11 = 3(2) + b, so b = 5.", "This works for x = 2 but gives 38 at x = 5.", "11 is the y-value at x = 2, not at x = 0.", "The slope is upside down: run over rise."] },
    { lvl: "Medium", stem: `Line k passes through ${M("(−3, 8)")} and ${M("(5, −4)")}. Which equation defines a line parallel to line k?`, choices: [`${M("2x + 3y = 7")}`, `${M("3x − 2y = 7")}`, `${M("3x + 2y = 7")}`, `${M("2x − 3y = 7")}`], answer: 2,
      why: ["Its slope is −A/B = −2/3, not −3/2.", "Its slope is 3/2: the sign is wrong.", "Line k's slope is (−4 − 8)/(5 − (−3)) = −12/8 = −3/2, and 3x + 2y = 7 has slope −3/2.", "Its slope is 2/3, the negative reciprocal: that line is perpendicular."] },
    { lvl: "Hard", stem: `Line ℓ is perpendicular to ${M("y = (3/4)x + 2")} and passes through ${M("(6, 1)")}. What is the y-coordinate of the y-intercept of line ℓ?`, num: 9,
      exp: "The perpendicular slope is −4/3. Then 1 = (−4/3)(6) + b = −8 + b, so b = 9." },
    { lvl: "Hard", stem: `A line with slope −2 passes through the points ${M("(k, 5)")} and ${M("(4, k)")}. What is the value of ${M("k")}?`, num: 3,
      exp: "Slope = (k − 5)/(4 − k) = −2, so k − 5 = −8 + 2k and k = 3. Check: (3, 5) and (4, 3) have slope (3 − 5)/(4 − 3) = −2 ✓." },
    { lvl: "Hard", stem: `In the system ${M("4x − 6y = 9")} and ${M("kx − 15y = 20")}, ${M("k")} is a constant. For what value of ${M("k")} does the system have no solution?`, num: 10, exp: "No solution means parallel lines: equal slopes, different intercepts. Slopes: 4/6 = 2/3 and k/15. So k/15 = 2/3 and k = 10. Check the intercepts: −9/6 = −1.5 and −20/15 ≈ −1.33 differ, so the lines never meet." }
  ],
  takeaway: "A linear relationship has a constant rate. Find slope as rise over run, rearrange to y = mx + b to read slope and intercept, build equations from tables and graphs by finding the rate and the value at x = 0, and treat slope as a rate in context. Parallel lines share a slope; perpendicular slopes are negative reciprocals."
};
