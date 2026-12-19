// Chapter: Scatterplots, lines of fit and residuals (Math, Unit 3: Problem-Solving and Data Analysis, chapter 5). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Scatterplots, lines of fit and residuals",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 5",
  minutes: 22,
  lesson: "two-variable-data",
  next: ["probability-and-two-way-tables", "Probability and two-way tables"],
  intro: "A scatterplot shows how two things move together. The SAT asks you to describe that pattern, use a line of fit to predict, read what the slope and intercept mean in context, say how far a real point sits from the line, and decide whether a linear or exponential model fits. This chapter builds each skill from the ground up.",
  inShort: [
    "Each point is one individual measured twice: x for one variable, y for the other.",
    "Describe a scatterplot by direction (positive or negative), form (linear or curved) and strength (tight or loose).",
    "A line of fit predicts: plug in x. Its slope is the predicted change in y for each 1-unit increase in x.",
    "Residual = actual − predicted. A point above the line has a positive residual; below, negative.",
    "Association is not causation. Only a randomized experiment shows cause."
  ],
  keys: [
    { big: "↗ ↘", t: "Direction", d: "Up to the right is positive, down is negative." },
    { big: "slope", t: "Predicted change", d: "Per 1 unit of x, in the units of y." },
    { big: "y − ŷ", t: "Residual", d: "Actual minus predicted." }
  ],
  sections: [
    {
      id: "why", title: "What a scatterplot shows",
      short: "One dot per individual. The cloud of dots shows whether the two variables move together.",
      body: `<p>Imagine measuring 30 students twice: hours of sleep the night before a quiz (${M("x")}) and quiz score (${M("y")}). Each student becomes one dot at ${M("(hours, score)")}. Together, the dots form a cloud, and the shape of the cloud tells you how the two variables are related.</p>
<p>Always read the axis labels and units first. A question about \"the student who slept 6 hours\" means the dot above 6 on the horizontal axis. Many wrong answers come from reading the wrong axis or misjudging the scale (some axes go up by 2s, 5s or 50s, and some don't start at zero).</p>`
    },
    {
      id: "read", title: "Reading a scatterplot",
      short: "Look for direction, form and strength, and spot any point far from the rest.",
      body: `<p>If the points rise from left to right, the association is <b>positive</b>: bigger x tends to go with bigger y. If they fall, it is <b>negative</b>. If they hug a straight line, the association is <b>strong and linear</b>; if they form a loose cloud, it is weak. A curve that bends upward faster and faster suggests a nonlinear (often exponential) pattern. A flat, shapeless cloud means no association.</p>
<p>Watch for points far from the overall pattern. An outlier in a scatterplot is a point with an unusual combination of x and y, like a student who slept 9 hours but scored very low.</p>
<p><b>Three words to know.</b> <i>Positive</i>: as x goes up, y tends to go up (minutes practiced and points scored). <i>Negative</i>: as x goes up, y tends to go down (ticket price and tickets sold). <i>None</i>: no pattern (shoe size and test score).</p>
<p>Individual dots can break the trend. Two students who both studied 3 hours can score 70 and 90; neither one defines the cloud.</p>`,
      labs: [ { type: "explore", title: "Association explorer",
        intro: "Pick a data set. Each dot is one person or object; the cloud shows the trend.",
        presets: [ ["Positive", { s: 0 }], ["Negative", { s: 1 }], ["No association", { s: 2 }], ["With an outlier", { s: 3 }] ], init: { s: 0 },
        toggles: [ { k: "ln", label: "Show a line of fit", v: true } ],
        calc: "const P=[[[1,52],[2,55],[2,61],[3,60],[4,66],[4,62],[5,70],[6,71],[6,75],[7,78],[8,80]],[[1,80],[2,77],[2,72],[3,70],[4,64],[5,62],[5,57],[6,55],[7,50],[8,46]],[[1,62],[2,71],[2,55],[3,66],[4,58],[5,73],[5,60],[6,67],[7,56],[8,69]],[[1,22],[2,26],[3,31],[3,29],[4,58],[5,40],[6,44],[7,49],[8,52]]][s]; const n=P.length, mx=P.reduce((a,p)=>a+p[0],0)/n, my=P.reduce((a,p)=>a+p[1],0)/n; let sxy=0,sxx=0; P.forEach(p=>{sxy+=(p[0]-mx)*(p[1]-my); sxx+=(p[0]-mx)*(p[0]-mx);}); const m=sxy/sxx, b=my-m*mx; const words=['Positive: as x increases, y tends to increase.','Negative: as x increases, y tends to decrease.','No association: x tells you nothing reliable about y; the line is nearly flat.','Positive with one outlier at (4, 58), far above the trend. One dot does not change the overall direction.'][s]; return {P,m,b,words,y0:s===3?[10,70]:[40,90]};",
        read: [ ["k1", "line of fit: ŷ = ${fmt(m)}x ${sg(b)}"], ["k0", "${m>0.5?'positive':m<-0.5?'negative':'about flat'}"] ],
        note: "${words}",
        graph: { x: [0, 9], y: "y0", sx: 1, sy: 10, fns: [ { f: "m*x+b", c: 0, when: "ln" } ], pts: "P.map((p,i)=>[p[0],p[1],'',s===3&&i===4?'k3':''])" } } ]
    },
    {
      id: "cause", title: "Association is not causation",
      short: "Two variables can rise together because a third thing drives both.",
      body: `<p>Ice cream sales and sunburns rise together, but ice cream doesn't cause sunburn; hot sunny weather drives both. A hidden third variable like this is called a <b>confounding variable</b>.</p>
<p>On the SAT, a scatterplot from an observational study (just measuring what happens) supports statements like \"tends to\" or \"is associated with\". It does not support \"causes\" or \"will increase\". Only a <b>randomized experiment</b>, where the researcher assigns the treatment by chance, can support a cause-and-effect conclusion. The last chapter in this unit covers this in more detail.</p>`
    },
    {
      id: "fit", title: "Lines of fit and what the numbers mean",
      short: "Plug in to predict. Slope is the rate; the y-intercept is the predicted value at x = 0.",
      body: `<p>A <b>line of fit</b> runs through the middle of the cloud, with roughly as many points above it as below. Suppose a line of fit for plant height ${M("y")} (cm) after ${M("x")} weeks is ${M("y = 3.2x + 10")}.</p>
<ul><li>Prediction at week 6: ${M("3.2(6) + 10 = 29.2")} cm.</li>
<li>Slope 3.2: each additional week, the plant is predicted to grow about 3.2 cm.</li>
<li>Intercept 10: the predicted height at week 0.</li></ul>
<p>Say \"predicted\" or \"about\": a line of fit describes the trend, not every point. If the line is drawn on a graph but no equation is given, find the slope from two points <i>on the line</i> (not data points), using rise over run.</p>
<p><b>Sentence templates.</b> For ŷ = mx + b (the hat means <i>predicted</i>):</p>
<ul><li><b>Slope:</b> "For each increase of 1 [x-unit] in [x], the model predicts [y] to increase (or decrease) by |m| [y-units]."</li>
<li><b>Intercept:</b> "When [x] is 0, the model predicts [y] to be b [y-units]."</li></ul>
<p class="ch-warn"><b>The axis-break trap.</b> If the horizontal axis starts at 10 (or at the year 1990) instead of 0, the place where the line meets the left edge is <i>not</i> the y-intercept. Find the slope from two points and work back to x = 0.</p>`,
      trap: { title: "Trap: reading too much into the line", html: `<p>Predicting far outside the data (week 60 for data from weeks 1 to 10) is risky, and the slope never means \"every plant grows exactly 3.2 cm\". <span class="ch-no">Wrong:</span> \"the plant grows 3.2 cm per week.\" <span class="ch-yes">Right:</span> \"predicted to grow about 3.2 cm per week.\"</p>` },
      labs: [ { type: "explore", title: "Where does the axis start?",
        intro: "The line goes through (10, 47) and (20, 29). The chart starts at x = 10. Extend it to x = 0 to find the real intercept.",
        toggles: [ { k: "ext", label: "Extend the axis to x = 0", v: false } ],
        calc: "const m=(29-47)/(20-10), b=47-m*10; return {m,b};",
        read: [ ["k3", "left edge: y = 47 at x = 10"], ["k1", "slope = (29 − 47) ÷ (20 − 10) = ${fmt(m)}"], ["k0", "intercept b = ${fmt(b)}"] ],
        note: "${ext?'From x = 10 back to x = 0 is 10 steps of −1.8, so y rises by 18: b = 47 + 18 = 65. The model is ŷ = −1.8x + 65.':'Reading 47 as the intercept is the trap: the left edge is x = 10, not x = 0.'}",
        graph: { x: "ext?[0,25]:[10,25]", y: [0, 80], sx: 5, sy: 10, fns: [ { f: "m*x+b", c: 0 } ], pts: "[[10,47,'(10, 47)'],[20,29,'(20, 29)']].concat(ext?[[0,b,'(0, '+fmt(b)+')','k2']]:[])" } } ]
    },
    {
      id: "residual", title: "Residuals",
      short: "Residual = actual − predicted. Positive means the point is above the line.",
      body: `<p>A residual says how far a real point is from the line, measured straight up or down. Use the point's x to get the predicted y from the model, then subtract: actual minus predicted. Points above the line have positive residuals (the model guessed too low), points below have negative residuals (it guessed too high), and points on the line have a residual of 0.</p>
<p>On a graph, a residual is the vertical gap between the dot and the line. The point with the largest residual in absolute value is the one farthest above or below the line, not the one farthest from the origin.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 200" width="320" style="max-width:100%;height:auto" role="img" aria-label="A scatterplot with the line y = 3.2x + 10. The point (5, 30) sits 4 above the line and the point (8, 33) sits 2.6 below it; dashed vertical segments show these residuals."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><line x1="40" y1="180" x2="305" y2="180" stroke-width="1.4"/><line x1="40" y1="180" x2="40" y2="15" stroke-width="1.4"/><line x1="40" y1="148" x2="300" y2="45.6" stroke-width="2.5"/><line x1="170" y1="84" x2="170" y2="96.8" stroke-dasharray="3 3"/><line x1="248" y1="74.4" x2="248" y2="66.1" stroke-dasharray="3 3"/></g><circle cx="66" cy="135.2" r="4.5" fill="currentColor"/><circle cx="92" cy="132" r="4.5" fill="currentColor"/><circle cx="118" cy="116" r="4.5" fill="currentColor"/><circle cx="144" cy="109.6" r="4.5" fill="currentColor"/><circle cx="170" cy="84" r="4.5" fill="currentColor"/><circle cx="196" cy="87.2" r="4.5" fill="currentColor"/><circle cx="222" cy="80.8" r="4.5" fill="currentColor"/><circle cx="248" cy="74.4" r="4.5" fill="currentColor"/><circle cx="274" cy="48.8" r="4.5" fill="currentColor"/><g fill="currentColor" font-size="12" font-family="inherit"><text x="136" y="94.4">+4</text><text x="255" y="74.2">−2.6</text><text x="150" y="75" font-size="11">(5, 30)</text><text x="226" y="92.4" font-size="11">(8, 33)</text><text x="222" y="37.6" font-size="11">y = 3.2x + 10</text><text x="37" y="195" font-size="10">0</text><text x="167" y="195" font-size="10">5</text><text x="297" y="195" font-size="10">10</text><text x="18" y="152" font-size="10">10</text><text x="18" y="88" font-size="10">30</text><text x="18" y="24" font-size="10">50</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Residuals are the dashed vertical gaps: (5, 30) is 4 above the line, (8, 33) is 2.6 below it.</figcaption></figure>
<p><b>Remember A − P.</b> Residual = actual − predicted, in alphabetical order. Positive means the dot is above the line (the model guessed too low). Negative means below (the model guessed too high). Zero means the dot is on the line.</p>`,
      lab: { type: "steps", title: "Residual walkthrough",
        intro: "Model y = 3.2x + 10. Step through two points.",
        sets: [
          { name: "Point (5, 30)", steps: [
            ["Predicted: 3.2(5) + 10 = 26", "Now compare with the actual y, 30."],
            ["Residual = 30 − 26 = 4", "Positive: the point sits 4 cm above the line."]] },
          { name: "Point (8, 33)", steps: [
            ["Predicted: 3.2(8) + 10 = 35.6", "Now compare with the actual y, 33."],
            ["Residual = 33 − 35.6 = −2.6", "Negative: the point sits 2.6 cm below the line."]] }
        ] },
      labs: [ { type: "explore", title: "Residual inspector",
        intro: "The line is ŷ = 2.5x + 10. Move the actual value of the point at x = 6 above, onto or below the line.",
        params: [ { k: "ya", label: "Actual y at x = 6", min: 15, max: 35, step: 0.5, v: 28 } ],
        presets: [ ["Above (+3)", { ya: 28 }], ["On the line", { ya: 25 }], ["Below (−4)", { ya: 21 }] ],
        calc: "const yp=2.5*6+10, r=ya-yp; return {yp,r};",
        read: [ ["k2", "predicted ŷ(6) = 2.5(6) + 10 = ${yp}"], ["k1", "residual = ${fmt(ya)} − ${yp} = ${sg(r).replace('+ ','+').replace('− ','−')}"] ],
        note: "${r>0?'Actual is '+fmt(r)+' above predicted: the model <b>underestimated</b> by '+fmt(r)+'.':r<0?'Actual is '+fmt(-r)+' below predicted: the model <b>overestimated</b> by '+fmt(-r)+'.':'The point is on the line: zero error.'}",
        graph: { x: [0, 10], y: [0, 40], sx: 1, sy: 5, fns: [ { f: "2.5*x+10", c: 0 } ], segs: "[[6,yp,6,ya,'fn f'+(r>=0?1:3)]]", pts: "[[6,ya,'('+6+', '+fmt(ya)+')','k2']]" } } ],
      worked: { title: "Worked example: build the line, then the residual",
        stem: "A line of fit passes through (4, 30) and (12, 50). One data point is (7, 41). What is its residual?",
        steps: [
          ["Slope.", "(50 − 30) ÷ (12 − 4) = 20 ÷ 8 = 2.5."],
          ["Intercept.", "30 = 2.5(4) + b, so b = 20. The line is ŷ = 2.5x + 20."],
          ["Predict at x = 7.", "ŷ = 2.5(7) + 20 = 37.5."],
          ["Actual minus predicted.", "41 − 37.5 = 3.5. The point is 3.5 above the line. For a sum of residuals, find each one with its sign and then add."]] }
    },
    {
      id: "model", title: "Linear or exponential?",
      short: "Equal differences mean linear; equal ratios mean exponential.",
      body: `<p>Check the y-values at equal x-steps. If they go 5, 9, 13, 17, the differences are all 4, so a line fits. If they go 5, 10, 20, 40, each value doubles, so ${M("y = 5(2)ˣ")} fits. On a scatterplot, a straight band suggests linear; a curve that gets steeper and steeper (or flattens toward zero) suggests exponential.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Model</th><th scope="col">Equal x-steps do this</th><th scope="col">Clue words</th></tr></thead><tbody>
<tr><th scope="row">Linear, y = mx + b</th><td>add the same amount</td><td>"increases by 4 each hour"</td></tr>
<tr><th scope="row">Exponential, y = a·bˣ</th><td>multiply by the same factor</td><td>"doubles", "loses 15% per year"</td></tr>
<tr><th scope="row">Quadratic, y = ax² + bx + c</th><td>rise to a peak or fall to a valley, then turn</td><td>"maximum", "minimum"</td></tr>
</tbody></table></div>`,
      worked: { title: "Worked example: choosing a model",
        stem: "A table shows x = 0, 1, 2, 3 and y = 300, 270, 243, 218.7. Which kind of model fits?",
        steps: [
          ["Differences.", "−30, −27, −24.3: not equal, so not linear."],
          ["Ratios.", "270/300 = 0.9, 243/270 = 0.9, 218.7/243 = 0.9."],
          ["Model.", "Exponential decay: y = 300(0.9)ˣ."]] },
      labs: [ { type: "explore", title: "Try the wrong curve",
        intro: "Pick a data set, then fit each kind of model. The total squared error (SSE) is small only when the shape matches.",
        presets: [ ["Practice and quiz score", { d: 0 }], ["A value that shrinks", { d: 1 }], ["Daylight hours", { d: 2 }] ], init: { d: 0, md: 0 },
        params: [ { k: "md", label: "Model: 0 line, 1 exponential, 2 quadratic", min: 0, max: 2, v: 0 } ],
        calc: "const DS=[[[1,52],[2,57],[3,59],[4,63],[5,67],[6,70],[7,72],[8,77]],[[0,300],[1,256],[2,216],[3,185],[4,157],[5,133],[6,113]],[[0,12],[1,13.4],[2,14.4],[3,14.8],[4,14.4],[5,13.3],[6,12.1]]][d]; const M=[[[3.417,49.25],[50.427,1.0549],[-0.0298,3.6845,48.8036]],[[-30.929,287.071],[300.451,0.8498],[2.4524,-45.6429,299.3333]],[[0.004,13.475],[13.431,1.0004],[-0.2988,1.7964,11.981]]][d][md]; const fn=md===0?(x=>M[0]*x+M[1]):md===1?(x=>M[0]*Math.pow(M[1],x)):(x=>M[0]*x*x+M[1]*x+M[2]); const sse=DS.reduce((a,p)=>a+(p[1]-fn(p[0]))**2,0); const eq=md===0?'ŷ = '+fmt(M[0])+'x '+sg(M[1]):md===1?'ŷ = '+fmt(M[0],1)+'('+fmt(M[1],3)+')ˣ':'ŷ = '+fmt(M[0],3)+'x² '+sg(M[1])+'x '+sg(M[2]); const best=[0,1,2][d]; return {DS,M,sse,eq,best,yr:[[40,85],[80,320],[10,16]][d],xr:[[0,9],[-0.5,6.5],[-0.5,6.5]][d]};",
        read: [ ["k1", "${eq}"], ["${sse<5?'k2':'k3'}", "SSE = ${fmt(sse,1)}"] ],
        note: "${d===0?'Equal steps add about the same amount, so a line fits.':d===1?'Each step multiplies by about 0.85, so exponential fits. A quadratic can bend too, but it would turn back up later, which makes no sense for something that keeps shrinking.':'Daylight rises to a peak and falls again: only a quadratic can turn around.'} ${md===best?'This is the right shape.':'This shape leaves a big error.'}",
        graph: { x: "xr", y: "yr", sx: 1, fns: [ { f: "md===0?M[0]*x+M[1]:md===1?M[0]*Math.pow(M[1],x):M[0]*x*x+M[1]*x+M[2]", c: 0 } ], pts: "DS.map(p=>[p[0],p[1]])" } } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Interpretation in context, matching a graph to an equation, and predictions outside the data.",
      body: `<ul><li><b>Interpretation choices.</b> Four sentences about the slope or intercept, differing only in units, \"predicted\", or which variable changes. Check that the sentence says \"for each 1-unit increase in x, y is predicted to change by slope\".</li>
<li><b>Which equation fits the graph?</b> Check the sign of the slope (rising or falling), then the y-intercept (where the line crosses the y-axis), then estimate one point.</li>
<li><b>Intercepts that don't make sense.</b> An intercept of −300 thousand gallons of water at 0°F isn't real; the model just doesn't apply there.</li>
<li><b>Counting points.</b> \"How many data points have a positive residual?\" means counting the dots above the line.</li></ul>
<p><b>Traps to watch for.</b> Reading the intercept off a chart whose axis doesn't start at 0. Flipping a residual's sign (it's actual minus predicted). Calling one odd dot a change in the trend. Choosing "causes" from an observational study.</p>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Read the axes first. Desmos can find a line of fit from a table in seconds.",
      body: `<p>Start every scatterplot question by reading both axis titles, units and scales. That takes five seconds and prevents most errors.</p>
<p>If a question gives a table and asks for the line of best fit, Desmos can compute it: add a table, enter the data in ${M("x₁")} and ${M("y₁")}, and type ${M("y₁ ~ mx₁ + b")}. Desmos reports ${M("m")} and ${M("b")}. For exponential data, ${M("y₁ ~ a·bˣ¹")} works the same way. For most questions, though, estimating from the graph is faster.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Task</th><th scope="col">Type in Desmos</th></tr></thead><tbody>
<tr><th scope="row">Enter the data</th><td>add a table (x₁, y₁)</td></tr>
<tr><th scope="row">Fit a line</th><td><code>y₁ ~ m x₁ + b</code></td></tr>
<tr><th scope="row">Fit a curve</th><td><code>y₁ ~ a b^x₁</code> or <code>y₁ ~ a x₁² + b x₁ + c</code></td></tr>
<tr><th scope="row">Predict</th><td><code>f(x) = m x + b</code>, then <code>f(7)</code></td></tr>
<tr><th scope="row">See residuals</th><td>click "plot" next to e₁</td></tr>
</tbody></table></div>
<p>Delete old regressions between questions, or the old m and b will linger.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "A line of fit for a data set is y = 0.8x + 12. What is the predicted value of y when x = 20?", num: 28,
      exp: "0.8(20) + 12 = 16 + 12 = 28." },
    { lvl: "Easy", stem: "In a scatterplot, the points fall steadily from upper left to lower right and lie close to a straight line. Which describes the association?", choices: ["Strong negative linear", "Strong positive linear", "Weak negative linear", "No association"], answer: 0,
      why: ["Falling to the right is negative, and points close to a line make it strong.", "Positive would rise to the right.", "The points lie close to the line, so it is strong.", "There is a clear pattern."] },
    { lvl: "Medium", stem: "A line of fit is y = 1.5x + 4. One data point is (10, 21). What is the residual for this point?", num: 2,
      exp: "Predicted: 1.5(10) + 4 = 19. Residual: 21 − 19 = 2." },
    { lvl: "Medium", stem: "A model for a town's monthly water use y (thousand gallons) based on average temperature x (°F) is y = 12.5x − 300. What does 12.5 mean?", choices: ["For each 1°F increase, predicted monthly water use increases by about 12.5 thousand gallons.", "When the average temperature is 0°F, the predicted monthly water use is about 12.5 thousand gallons.", "Each degree causes exactly 12.5 thousand more gallons to be used.", "For each 1,000-gallon increase in monthly water use, the predicted average temperature increases by about 12.5°F."], answer: 0,
      why: ["The slope is the predicted change in y per 1-unit change in x.", "That would be the y-intercept, which here is −300.", "A model predicts; it doesn't say every month changes exactly that much.", "That swaps the two variables."] },
    { lvl: "Medium", stem: "A data point lies below the line of fit. Which must be true about its residual?", choices: ["It is negative.", "It is positive.", "It is zero.", "It equals the y-intercept."], answer: 0,
      why: ["Below the line means actual is less than predicted, so actual − predicted < 0.", "Positive residuals belong to points above the line.", "Only points on the line have a residual of 0.", "The residual depends on the point, not on the intercept; it is actual minus predicted."] },
    { lvl: "Hard", stem: "For x = 0, 1, 2, 3, 4, the values of y are 64, 96, 144, 216, 324. Which equation fits the data exactly?", choices: ["y = 64(1.5)ˣ", "y = 32x + 64", "y = 64(0.5)ˣ", "y = 96(1.5)ˣ"], answer: 0,
      why: ["It is 64 at x = 0, and each value is 1.5 times the one before: 96/64 = 144/96 = 1.5.", "That gives 64, 96, 128, ...; the differences here are 32, 48, 72, 108, not equal.", "A factor of 0.5 halves each value. Each value here is 50% more than the one before, so the factor is 1 + 0.5 = 1.5.", "That gives 96 at x = 0, but y is 64 there; 96 is the value at x = 1."] },
    { lvl: "Medium", stem: "A study of 200 cities found a strong positive association between the number of coffee shops and the number of bookstores in each city. Which conclusion is best supported by the study?", choices: ["Cities with more coffee shops tend to have more bookstores.", "Opening more coffee shops in a city will cause more bookstores to open.", "Bookstores in these cities sell coffee to attract more customers.", "Cities that have few coffee shops have no bookstores at all."], answer: 0,
      why: ["A positive association means the two tend to rise together.", "An observational study can't show cause; city size could drive both.", "The study says nothing about what bookstores sell.", "A tendency doesn't mean every city with few coffee shops has zero bookstores."] },
    { lvl: "Hard", stem: "The model y = 500(1.2)ˣ predicts the number of users of an app x months after launch. Two months after launch, the app actually had 700 users. What is the residual for this month?", num: -20,
      exp: "Predicted: 500(1.2)² = 500 × 1.44 = 720. Residual = actual − predicted = 700 − 720 = −20. The app had 20 fewer users than the model predicted." },
    { lvl: "Medium", stem: "A model predicts the resale price ŷ, in dollars, of a scooter x years old as ŷ = 3,100 − 220x. A 5-year-old scooter actually sold for $2,240. What is the residual for this scooter, and what does it mean?", choices: ["−240; it sold for $240 less than predicted", "240; it sold for $240 more than predicted", "860; it lost $860 in value", "240; the model overestimated its price"], answer: 1,
      why: ["That's predicted minus actual. Residual is actual minus predicted.", "Predicted: 3,100 − 220(5) = 2,000. Residual: 2,240 − 2,000 = 240, so it sold for $240 more than the model said.", "That's 3,100 − 2,240, the drop from the starting value, not the residual.", "A positive residual means the model <i>under</i>estimated."] },
    { lvl: "Hard", stem: "A scatterplot's horizontal axis starts at x = 20. Its line of fit passes through (20, 34) and (30, 49). According to the line, what is the value of y when x = 0?", num: 4,
      exp: "Slope = (49 − 34) ÷ (30 − 20) = 1.5. Going from x = 20 back to x = 0 lowers y by 20 × 1.5 = 30, so y = 34 − 30 = 4. Reading 34 at the left edge is the trap." }
  ],
  takeaway: "Read the axes, then describe a scatterplot by direction, form and strength. Use the line of fit to predict, read its slope as a predicted rate, and find residuals as actual minus predicted. Equal differences mean linear, equal ratios mean exponential, and an association alone never proves cause."
};
