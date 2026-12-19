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
<p>Single dots can go against the trend. In a positive cloud of practice time against points scored, one player who practiced a lot and scored little is still just one dot; the trend comes from the whole cloud.</p>`,
      labs: [ { type: "explore", title: "Association explorer",
        intro: "Pick a data set. Each dot is one person or thing; the cloud shows the trend.",
        presets: [ ["Study time and score", { s: 0 }], ["Price and units sold", { s: 1 }], ["Shoe size and quiz score", { s: 2 }], ["Bending upward", { s: 3 }] ], init: { s: 0 },
        toggles: [ { k: "ln", label: "Show a line of fit", v: true } ],
        calc: "const P=[[[1,48],[2,55],[3,53],[4,61],[5,64],[5,59],[6,68],[7,70],[8,76],[8,72]],[[1,88],[2,84],[3,79],[3,83],[4,74],[5,70],[6,68],[6,63],[7,60],[8,55]],[[1,66],[2,58],[3,72],[3,61],[4,69],[5,57],[6,70],[6,62],[7,59],[8,68]],[[1,41],[2,42],[3,46],[4,49],[5,56],[6,61],[7,70],[8,78]]][s]; const n=P.length, mx=P.reduce((a,p)=>a+p[0],0)/n, my=P.reduce((a,p)=>a+p[1],0)/n; let sxy=0,sxx=0; P.forEach(p=>{sxy+=(p[0]-mx)*(p[1]-my); sxx+=(p[0]-mx)*(p[0]-mx);}); const m=sxy/sxx, b=my-m*mx; const words=['Positive: more study time tends to go with a higher score.','Negative: a higher price tends to go with fewer units sold.','No association: shoe size tells you nothing reliable about the score; a line would be nearly flat.','Positive but curved: the points bend upward, so a straight line runs above the middle points and below the end points. A curved model would fit better.'][s]; return {P,m,b,words,y0:[30,95]};",
        read: [ ["k1", "${ln?'line of fit: ŷ = '+fmt(m)+'x '+sg(b):'line hidden'}"], ["k0", "${m>0.5?'positive':m<-0.5?'negative':'about flat'}"] ],
        note: "${words}",
        graph: { x: [0, 9], y: "y0", sx: 1, sy: 10, fns: [ { f: "m*x+b", c: 0, when: "ln" } ], pts: "P.map(p=>[p[0],p[1]])" } } ]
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
<p><b>Say it in words.</b> Models are often written ŷ = mx + b, where the hat means <i>predicted</i>. For the plant model, a good slope sentence is \"each extra week goes with about 3.2 cm more predicted height\", and a good intercept sentence is \"at week 0 the predicted height is 10 cm\". Swap in the variables and units of your own question, and keep the word \"predicted\".</p>
<p class="ch-warn"><b>Charts that don't start at 0.</b> When the x-axis begins at some other value, say 2010 for years or 50 for test scores, the height where the line meets the left edge is <i>not</i> the y-intercept. Find the slope from two points and work back to x = 0.</p>`,
      trap: { title: "Trap: reading too much into the line", html: `<p>Predicting far outside the data (week 60 for data from weeks 1 to 10) is risky, and the slope never means \"every plant grows exactly 3.2 cm\". <span class="ch-no">Wrong:</span> \"the plant grows 3.2 cm per week.\" <span class="ch-yes">Right:</span> \"predicted to grow about 3.2 cm per week.\"</p>` },
      labs: [ { type: "explore", title: "Where does the axis start?",
        intro: "The line goes through (40, 62) and (60, 47). The chart starts at x = 40. Extend it to x = 0 to find the real intercept.",
        toggles: [ { k: "ext", label: "Extend the axis to x = 0", v: false } ],
        calc: "const m=(47-62)/(60-40), b=62-m*40; return {m,b};",
        read: [ ["k3", "left edge: y = 62 at x = 40"], ["k1", "slope = (47 − 62) ÷ (60 − 40) = ${fmt(m)}"], ["k0", "intercept b = ${fmt(b)}"] ],
        note: "${ext?'From x = 40 back to x = 0 is 40 steps of −0.75, so y rises by 30: b = 62 + 30 = 92. The model is ŷ = −0.75x + 92.':'Reading 62 as the intercept is the trap: the left edge is x = 40, not x = 0.'}",
        graph: { x: "ext?[0,70]:[40,70]", y: [0, 100], sx: 10, sy: 10, fns: [ { f: "m*x+b", c: 0 } ], pts: "[[40,62,'(40, 62)'],[60,47,'(60, 47)']].concat(ext?[[0,b,'(0, '+fmt(b)+')','k2']]:[])" } },
        { type: "explore", title: "Fit your own line",
        intro: "Eight players: practice hours (x) and free throws made out of 15 (y). Move the slope and intercept until the line runs through the middle of the cloud. The dashed segments are the residuals.",
        params: [ { k: "m", label: "Slope m", min: 0, max: 2.5, step: 0.05, v: 1.6 }, { k: "b", label: "Intercept b", min: -2, max: 8, step: 0.25, v: 0 } ],
        presets: [ ["Too steep", { m: 2, b: -1 }], ["Too flat", { m: 0.5, b: 6 }], ["Close fit", { m: 1.2, b: 2.5 }] ],
        calc: "const P=[[1,4],[2,5],[3,7],[4,6],[5,9],[6,10],[7,10],[8,13]]; const r=P.map(p=>p[1]-(m*p[0]+b)); const sr=r.reduce((a,v)=>a+v,0), ss=r.reduce((a,v)=>a+v*v,0), up=r.filter(v=>v>0.001).length, dn=r.filter(v=>v<-0.001).length; return {P,sr,ss,up,dn};",
        read: [ ["k1", "your line: ŷ = ${m===0?'':fmt(m)+'x'}${b===0?(m===0?'0':''):(m===0?fmt(b):' '+sg(b))}"], ["k2", "sum of residuals ${fmt(sr,2)}"], ["${ss<6?'k1':'k3'}", "sum of squared residuals ${fmt(ss,1)}"] ],
        note: "${up} points above your line, ${dn} below. ${Math.abs(sr)>3?(sr>0?'The residuals add to a big positive number, so the line sits too low overall.':'The residuals add to a big negative number, so the line sits too high overall.'):ss<6?'Close: the residuals balance out and their squares are small. The best possible line here is about ŷ = 1.19x + 2.64, with a squared total of about 4.5.':'The residuals roughly balance, but the squared total is still large: try changing the slope.'}",
        graph: { x: [0, 9], y: [0, 16], sx: 1, sy: 2, fns: [ { f: "m*x+b", c: 0 } ], segs: "P.map(p=>[p[0],p[1],p[0],m*p[0]+b,'fn f1 dash'])", pts: "P.map(p=>[p[0],p[1]])" } } ]
    },
    {
      id: "residual", title: "Residuals",
      short: "Residual = actual − predicted. Positive means the point is above the line.",
      body: `<p>A residual says how far a real point is from the line, measured straight up or down. Use the point's x to get the predicted y from the model, then subtract: actual minus predicted. Points above the line have positive residuals (the model guessed too low), points below have negative residuals (it guessed too high), and points on the line have a residual of 0.</p>
<p>On a graph, a residual is the vertical gap between the dot and the line. The point with the largest residual in absolute value is the one farthest above or below the line, not the one farthest from the origin.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 200" width="320" style="max-width:100%;height:auto" role="img" aria-label="A scatterplot with the line y = 3.2x + 10. The point (5, 30) sits 4 above the line and the point (8, 33) sits 2.6 below it; dashed vertical segments show these residuals."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><line x1="40" y1="180" x2="305" y2="180" stroke-width="1.4"/><line x1="40" y1="180" x2="40" y2="15" stroke-width="1.4"/><line x1="40" y1="148" x2="300" y2="45.6" stroke-width="2.5"/><line x1="170" y1="84" x2="170" y2="96.8" stroke-dasharray="3 3"/><line x1="248" y1="74.4" x2="248" y2="66.1" stroke-dasharray="3 3"/></g><circle cx="66" cy="135.2" r="4.5" fill="currentColor"/><circle cx="92" cy="132" r="4.5" fill="currentColor"/><circle cx="118" cy="116" r="4.5" fill="currentColor"/><circle cx="144" cy="109.6" r="4.5" fill="currentColor"/><circle cx="170" cy="84" r="4.5" fill="currentColor"/><circle cx="196" cy="87.2" r="4.5" fill="currentColor"/><circle cx="222" cy="80.8" r="4.5" fill="currentColor"/><circle cx="248" cy="74.4" r="4.5" fill="currentColor"/><circle cx="274" cy="48.8" r="4.5" fill="currentColor"/><g fill="currentColor" font-size="12" font-family="inherit"><text x="136" y="94.4">+4</text><text x="255" y="74.2">−2.6</text><text x="150" y="75" font-size="11">(5, 30)</text><text x="226" y="92.4" font-size="11">(8, 33)</text><text x="222" y="37.6" font-size="11">y = 3.2x + 10</text><text x="37" y="195" font-size="10">0</text><text x="167" y="195" font-size="10">5</text><text x="297" y="195" font-size="10">10</text><text x="18" y="152" font-size="10">10</text><text x="18" y="88" font-size="10">30</text><text x="18" y="24" font-size="10">50</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Residuals are the dashed vertical gaps: (5, 30) is 4 above the line, (8, 33) is 2.6 below it.</figcaption></figure>
<p><b>Adding residuals.</b> Some questions ask for the sum of several residuals. Find each one with its sign, then add. For the figure's line, (5, 30) has residual +4 and (8, 33) has residual −2.6, so together they add to ${M("4 + (−2.6) = 1.4")}. A good line of fit has residuals that roughly cancel out across all the points.</p>`,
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
        intro: "The line is ŷ = 3x + 8. Drag the actual value of the point at x = 5 and watch the residual change sign.",
        params: [ { k: "ya", label: "Actual y at x = 5", min: 13, max: 33, step: 0.5, v: 27 } ],
        presets: [ ["Model too low (+4)", { ya: 27 }], ["Exact fit", { ya: 23 }], ["Model too high (−5)", { ya: 18 }] ],
        calc: "const yp=3*5+8, r=ya-yp; return {yp,r};",
        read: [ ["k2", "predicted ŷ(5) = 3(5) + 8 = ${yp}"], ["k1", "residual = ${fmt(ya)} − ${yp} = ${r===0?'0':sg(r).replace('+ ','+').replace('− ','−')}"] ],
        note: "${r>0?'Actual is '+fmt(r)+' above predicted: the model <b>underestimated</b> by '+fmt(r)+'.':r<0?'Actual is '+fmt(-r)+' below predicted: the model <b>overestimated</b> by '+fmt(-r)+'.':'The point is on the line: zero error.'}",
        graph: { x: [0, 10], y: [0, 40], sx: 1, sy: 5, fns: [ { f: "3*x+8", c: 0 } ], segs: "[[5,yp,5,ya,'fn f'+(r>=0?1:3)]]", pts: "[[5,ya,'(5, '+fmt(ya)+')','k2']]" } } ],
      worked: { title: "Worked example: build the line, then the residual",
        stem: "A line of fit passes through (4, 30) and (12, 50). One data point is (7, 41). What is its residual?",
        steps: [
          ["Slope.", "(50 − 30) ÷ (12 − 4) = 20 ÷ 8 = 2.5."],
          ["Intercept.", "30 = 2.5(4) + b, so b = 20. The line is ŷ = 2.5x + 20."],
          ["Predict at x = 7.", "ŷ = 2.5(7) + 20 = 37.5."],
          ["Actual minus predicted.", "41 − 37.5 = 3.5. The point is 3.5 above the line."]] }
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
      labs: [ { type: "explore", title: "Test every shape",
        intro: "Pick a data set. All three kinds of model are fitted to it, and each one's sum of squared residuals (SSE) is shown: the smaller, the closer the fit. Use the buttons to show or hide each curve.",
        presets: [ ["Distance and calories", { d: 0 }], ["Medicine left in the body", { d: 1 }], ["Height of a thrown ball", { d: 2 }] ], init: { d: 0 },
        toggles: [ { k: "sl", label: "Line", v: true }, { k: "se", label: "Exponential", v: true }, { k: "sq", label: "Quadratic", v: true } ],
        calc: "const DS=[[[1,23],[2,28],[3,30],[4,36],[5,38],[6,45],[7,46],[8,52]],[[0,250],[1,150],[2,90],[3,54],[4,32],[5,19],[6,12]],[[0,2],[1,9.2],[2,13.8],[3,17.1],[4,17.9],[5,17.2],[6,13.9],[7,9.1]]][d]; const lin=Q=>{const n=Q.length,mx=Q.reduce((a,p)=>a+p[0],0)/n,my=Q.reduce((a,p)=>a+p[1],0)/n;let sxy=0,sxx=0;Q.forEach(p=>{sxy+=(p[0]-mx)*(p[1]-my);sxx+=(p[0]-mx)*(p[0]-mx);});const m=sxy/sxx;return [m,my-m*mx];}; const S=[0,0,0,0,0],T=[0,0,0]; DS.forEach(([x,y])=>{for(let k=0;k<5;k++)S[k]+=Math.pow(x,k);for(let k=0;k<3;k++)T[k]+=y*Math.pow(x,k);}); const A=[[S[4],S[3],S[2],T[2]],[S[3],S[2],S[1],T[1]],[S[2],S[1],S[0],T[0]]]; for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const f=A[j][i]/A[i][i];for(let k=i;k<4;k++)A[j][k]-=f*A[i][k];} const q=[0,0,0]; for(let i=2;i>=0;i--){let t=A[i][3];for(let k=i+1;k<3;k++)t-=A[i][k]*q[k];q[i]=t/A[i][i];} const L=lin(DS); const El=lin(DS.map(p=>[p[0],Math.log(p[1])])), E=[Math.exp(El[1]),Math.exp(El[0])]; const fL=x=>L[0]*x+L[1], fE=x=>E[0]*Math.pow(E[1],x), fQ=x=>q[0]*x*x+q[1]*x+q[2]; const sse=f=>DS.reduce((a,p)=>a+Math.pow(p[1]-f(p[0]),2),0); const s0=sse(fL), s1=sse(fE), s2=sse(fQ); const cf=v=>Math.abs(v)<0.1?fmt(v,3):fmt(v,2), ld=v=>{const t=cf(v);return t==='1'?'':t==='−1'?'−':t;}, sn=v=>(v<0?'− ':'+ ')+cf(Math.abs(v)); const eL='ŷ = '+ld(L[0])+'x '+sn(L[1]), eE='ŷ = '+cf(E[0])+'('+fmt(E[1],3)+')ˣ', eQ='ŷ = '+ld(q[0])+'x² '+sn(q[1])+'x '+sn(q[2]); const nm=['line','exponential','quadratic'], SS=[s0,s1,s2], best=SS.indexOf(Math.min(...SS)); return {DS,L,E,q,s0,s1,s2,eL,eE,eQ,best,bn:nm[best],yr:[[10,60],[-40,280],[-2,22]][d],xr:[[0,9],[-0.5,6.5],[-0.5,7.5]][d]};",
        read: [ ["k1", "line: ${eL}, SSE ${fmt(s0,1)}"], ["k2", "exponential: ${eE}, SSE ${fmt(s1,1)}"], ["k3", "quadratic: ${eQ}, SSE ${fmt(s2,1)}"] ],
        note: "${d===0?'Equal steps add about the same amount, so a line fits. The quadratic has a slightly smaller SSE, but its x² coefficient is only about '+fmt(q[0],2)+': it is really the same line with a tiny bend. The exponential misses by almost twice as much.':d===1?'Each step multiplies by about 0.6, and the exponential fits almost perfectly (SSE '+fmt(s1,1)+'). The line misses badly. The quadratic gets closer, but its SSE is still hundreds of times bigger, and it turns back up after x = 5, which makes no sense for medicine that keeps leaving the body.':'The ball rises, peaks and falls, and only the quadratic can turn around (SSE '+fmt(s2,1)+'). The line and the exponential keep going one way, so their errors are huge.'}",
        graph: { x: "xr", y: "yr", sx: 1, fns: [ { f: "L[0]*x+L[1]", c: 1, when: "sl" }, { f: "E[0]*Math.pow(E[1],x)", c: 2, when: "se" }, { f: "q[0]*x*x+q[1]*x+q[2]", c: 3, when: "sq" } ], pts: "DS.map(p=>[p[0],p[1]])" } } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Interpretation in context, matching a graph to an equation, and predictions outside the data.",
      body: `<ul><li><b>Interpretation choices.</b> Four sentences about the slope or intercept, differing only in units, \"predicted\", or which variable changes. Check three things: the units, the word \"predicted\" (or \"about\"), and which variable is doing the changing.</li>
<li><b>Which equation fits the graph?</b> Check the sign of the slope (rising or falling), then the y-intercept (where the line crosses the y-axis), then estimate one point.</li>
<li><b>Intercepts that don't make sense.</b> An intercept of −300 thousand gallons of water at 0°F isn't real; the model just doesn't apply there.</li>
<li><b>Counting points.</b> \"How many data points have a positive residual?\" means counting the dots above the line.</li></ul>
<p><b>Traps to watch for.</b> Reading the intercept off a chart whose axis doesn't start at 0. Flipping a residual's sign (it's actual minus predicted). Calling one odd dot a change in the trend. Choosing "causes" from an observational study.</p>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Read the axes first. Desmos can find a line of fit from a table in seconds.",
      body: `<p>Start every scatterplot question by reading both axis titles, units and scales. That takes five seconds and prevents most errors.</p>
<p>If a question gives a table and asks for a model, Desmos can fit one. Add a table and enter the data in the columns ${M("x₁")} and ${M("y₁")}. Then type the shape you want, using ${M("~")} instead of ${M("=")}:</p>
<ul><li>a line: ${M("y₁ ~ mx₁ + b")}</li>
<li>an exponential: ${M("y₁ ~ a·b^(x₁)")}</li>
<li>a quadratic: ${M("y₁ ~ ax₁² + bx₁ + c")}</li></ul>
<p>Desmos fills in the letters, and you can then use them to predict, for example by typing ${M("m·7 + b")}. For most questions, though, estimating from the graph is faster.</p>`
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
    { lvl: "Medium", stem: "A study of 200 cities found a strong positive association between the number of coffee shops and the number of bookstores in each city. Which conclusion is best supported by the study?", choices: ["Cities with more coffee shops tend to have more bookstores.", "Opening more coffee shops in a city will cause more bookstores to open.", "Bookstores in these cities sell coffee to attract more customers.", "Cities that have few coffee shops have no bookstores at all."], answer: 0,
      why: ["A positive association means the two tend to rise together.", "An observational study can't show cause; city size could drive both.", "The study says nothing about what bookstores sell.", "A tendency doesn't mean every city with few coffee shops has zero bookstores."] },
    { lvl: "Medium", stem: "A caterer models the cost ŷ, in dollars, of an order for x guests as ŷ = 12x + 150. Four actual orders were: 20 guests for $420, 30 guests for $490, 40 guests for $640 and 50 guests for $735. Which order has the residual with the greatest absolute value?", choices: ["The order for 20 guests", "The order for 30 guests", "The order for 40 guests", "The order for 50 guests"], answer: 0,
      why: ["Predicted: 12(20) + 150 = 390, so the residual is 420 − 390 = 30, the largest in size.", "Predicted 510, residual −20. The minus sign only says the point is below the line; 20 is smaller than 30.", "Predicted 630, residual 10.", "Predicted 750, residual −15. The biggest order doesn't have the biggest residual."] },
    { lvl: "Medium", stem: "The line of fit for a data set is ŷ = 2x + 5. Three of the data points are (1, 8), (3, 10) and (4, 12). What is the sum of the residuals for these three points?", num: -1,
      exp: "Predicted values: 7, 11 and 13. Residuals: 8 − 7 = 1, 10 − 11 = −1 and 12 − 13 = −1. Sum: 1 − 1 − 1 = −1." },
    { lvl: "Hard", stem: "For x = 0, 1, 2, 3, the values of y are 400, 300, 225, 168.75. Which equation fits the data exactly?", choices: ["y = 400(0.75)ˣ", "y = 400 − 100x", "y = 400(0.25)ˣ", "y = 300(0.75)ˣ"], answer: 0,
      why: ["It is 400 at x = 0, and each value is 0.75 times the one before: 300/400 = 225/300 = 0.75.", "That gives 400, 300, 200, …; the drops here are 100, 75 and 56.25, not equal.", "Each value is 25% less than the one before, so the factor is 1 − 0.25 = 0.75, not 0.25.", "That gives 300 at x = 0, but y is 400 there; 300 is the value at x = 1."] },
    { lvl: "Hard", stem: "The model y = 500(1.2)ˣ predicts the number of users of an app x months after launch. Two months after launch, the app actually had 700 users. What is the residual for this month?", num: -20,
      exp: "Predicted: 500(1.2)² = 500 × 1.44 = 720. Residual = actual − predicted = 700 − 720 = −20. The app had 20 fewer users than the model predicted." },
    { lvl: "Hard", stem: "A chart shows the fuel y, in gallons, left in a truck's tank after it has driven x miles. The horizontal axis starts at x = 50. The line of fit passes through (50, 11) and (150, 7). According to the line, how many gallons were in the tank at x = 0?", num: 13,
      exp: "Slope = (7 − 11) ÷ (150 − 50) = −0.04 gallon per mile. Going from x = 50 back to x = 0 adds 50 × 0.04 = 2 gallons, so y = 11 + 2 = 13. Reading 11 at the left edge is the trap." }
  ],
  takeaway: "Read the axes, then describe a scatterplot by direction, form and strength. Use the line of fit to predict, read its slope as a predicted rate, and find residuals as actual minus predicted. Equal differences mean linear, equal ratios mean exponential, and an association alone never proves cause."
};
