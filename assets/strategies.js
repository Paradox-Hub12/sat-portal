/* SAT strategy guides: /strategies/ and the pacing, Desmos and adaptive-test guides.
   Pages with <body data-page="strat-..."> load this file, which draws their <main id="app">.
   tools/build-pages.js prerenders the result so the full text is in the HTML for search engines.
   All example questions are original. */
(function(){
"use strict";
const app=document.getElementById("app"), page=document.body.dataset.page||"";
if(!app||!page.startsWith("strat")) return;
const $=s=>document.querySelector(s);
const HUB="/strategies/", P={pacing:"/strategies/pacing/", desmos:"/strategies/desmos/", adaptive:"/strategies/adaptive-sat/"};
const L=slug=>"/lessons/"+slug+".html";
const crumbs=name=>`<div class="crumbs"><a href="${HUB}">Strategies</a>${name?` / ${name}`:""}</div>`;
const more=skip=>`<section class="stack" style="gap:12px" aria-labelledby="more"><h2 id="more">More strategy guides</h2><div class="scards">${CARDS.filter(c=>c.k!==skip).map(card).join("")}</div></section>`;
const CARDS=[
  {k:"pacing", t:"Pacing on the digital SAT", d:"How much time each question gets, where to check the clock, and when to skip and come back.", m:"8 minute read · pace planner"},
  {k:"desmos", t:"Using Desmos on the SAT", d:"When the built-in graphing calculator beats algebra, with five worked examples you can step through.", m:"10 minute read · 5 walkthroughs"},
  {k:"adaptive", t:"How the adaptive SAT works", d:"What the two modules are, how Module 1 decides your second module, and what that means for you.", m:"7 minute read · route explorer"}
];
function card(c,i){ return `<a class="pcard ${["c1","c2","c3"][CARDS.indexOf(c)%3]} rise" style="--i:${i||0}" href="${P[c.k]}"><span class="meta">${c.m}</span><h3>${c.t}</h3><p>${c.d}</p><span class="go">Read the guide <i aria-hidden="true">→</i></span></a>`; }

/* ---- small SVG plotter for the Desmos walkthroughs ---- */
function plot(o){
  const W=320,H=240,pad=26, X=x=>pad+(x-o.x[0])/(o.x[1]-o.x[0])*(W-2*pad), Y=y=>H-pad-(y-o.y[0])/(o.y[1]-o.y[0])*(H-2*pad);
  let g="";
  for(let x=Math.ceil(o.x[0]/o.step[0])*o.step[0];x<=o.x[1];x+=o.step[0]) g+=`<line x1="${X(x)}" x2="${X(x)}" y1="${pad}" y2="${H-pad}" class="gl"/>`+(x?`<text x="${X(x)}" y="${Math.min(H-pad,Math.max(pad,Y(0)))+13}" class="gt" text-anchor="middle">${x}</text>`:"");
  for(let y=Math.ceil(o.y[0]/o.step[1])*o.step[1];y<=o.y[1];y+=o.step[1]) g+=`<line y1="${Y(y)}" y2="${Y(y)}" x1="${pad}" x2="${W-pad}" class="gl"/>`+(y?`<text x="${Math.min(W-pad,Math.max(pad,X(0)))-5}" y="${Y(y)+4}" class="gt" text-anchor="end">${y}</text>`:"");
  if(o.y[0]<=0&&o.y[1]>=0) g+=`<line x1="${pad}" x2="${W-pad}" y1="${Y(0)}" y2="${Y(0)}" class="ax"/>`;
  if(o.x[0]<=0&&o.x[1]>=0) g+=`<line y1="${pad}" y2="${H-pad}" x1="${X(0)}" x2="${X(0)}" class="ax"/>`;
  (o.fns||[]).forEach((f,i)=>{ let d="", pen=false; for(let k=0;k<=240;k++){ const x=o.x[0]+(o.x[1]-o.x[0])*k/240, y=f(x); if(y<o.y[0]-50||y>o.y[1]+50||!isFinite(y)){ pen=false; continue; } d+=(pen?"L":"M")+X(x).toFixed(1)+" "+Y(y).toFixed(1); pen=true; } g+=`<path d="${d}" class="fn f${i}" clip-path="url(#cp${o.id})"/>`; });
  (o.dots||[]).forEach(p=>{ g+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${p[2]?5:3.5}" class="${p[2]?"poi":"dt"}"/>`+(p[2]?`<text x="${X(p[0])+(p[3]||8)}" y="${Y(p[1])+(p[4]||-8)}" class="pl" text-anchor="${(p[3]||8)<0?"end":"start"}">${p[2]}</text>`:""); });
  return `<svg viewBox="0 0 ${W} ${H}" class="dgraph" role="img" aria-label="${o.alt}"><defs><clipPath id="cp${o.id}"><rect x="${pad}" y="${pad}" width="${W-2*pad}" height="${H-2*pad}"/></clipPath></defs>${g}</svg>`;
}

/* ---------------- HUB ---------------- */
function hub(){
  app.innerHTML=`<div class="stack">
    ${crumbs("")}
    <div class="stack" style="gap:10px"><span class="eyebrow">Strategies</span><h1>SAT strategies that save time and points</h1>
    <p class="lead">Knowing the content is half the job. These guides cover the other half: how to spend your minutes, how to use the built-in calculator, and how the adaptive format works.</p></div>
    <div class="scards">${CARDS.map(card).join("")}</div>
    <section class="prose stack" style="gap:10px" aria-labelledby="why"><h2 id="why">Why strategy matters on the digital SAT</h2>
      <p>The digital SAT gives you 64 minutes for Reading and Writing and 70 minutes for Math, split into two modules each. That is a little over a minute per Reading and Writing question and about a minute and a half per Math question. Most students who run short of time don't lack knowledge. They spend three minutes on one hard question and rush the last five.</p>
      <p>The test also gives you tools that many students never practice with: a Desmos graphing calculator on every Math question, a timer you can hide, a mark-for-review flag, and an option eliminator. A few hours of practice with them is often worth more than another chapter of content.</p>
      <p>Each guide here is short, uses original examples, and links to the lessons where you can practice. When you are ready, try everything together on a <a href="/practice-tests/">full-length practice test</a>, then let your <a href="/study/plan/">study plan</a> pick what to work on next.</p>
    </section>
  </div>`;
}

/* ---------------- PACING ---------------- */
const MODS={rw:{n:27,min:32,name:"Reading and Writing module"},math:{n:22,min:35,name:"Math module"}};
function paceRows(k,buf){
  const m=MODS[k], per=(m.min-buf)*60/m.n, qs=[...new Set([Math.round(m.n/4),Math.round(m.n/2),Math.round(3*m.n/4),m.n])];
  const t=s=>{ s=Math.max(0,Math.round(s)); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); };
  return `<p class="note">About <b>${Math.round(per)} seconds</b> per question${buf?`, leaving ${buf} minutes to check flagged questions`:""}.</p>
    <table class="ptable"><thead><tr><th scope="col">After question</th><th scope="col">Time used</th><th scope="col">Clock shows about</th></tr></thead><tbody>
    ${qs.map(q=>`<tr><td>${q}${q===m.n?" (last)":""}</td><td>${t(per*q)}</td><td><b>${t(m.min*60-per*q)}</b> left</td></tr>`).join("")}</tbody></table>`;
}
function pacing(){
  app.innerHTML=`<div class="stack">
    ${crumbs("Pacing")}
    <div class="stack" style="gap:10px"><span class="eyebrow">Strategy guide</span><h1>Digital SAT pacing: how much time per question</h1>
    <p class="lead">You get about 71 seconds per Reading and Writing question and about 95 seconds per Math question. Here is how to use them well, with checkpoints you can plan before test day.</p></div>
    <aside class="inshort" aria-label="In short"><b>In short</b><ul><li>About 71 seconds per Reading and Writing question, 95 per Math question.</li><li>Answer what you can, guess and flag the rest, then come back.</li><li>Check the clock at the quarter, half and three-quarter marks.</li></ul></aside>
    <div class="facts4"><div><b>27</b><span>questions per Reading and Writing module</span></div><div><b>32 min</b><span>per Reading and Writing module</span></div><div><b>22</b><span>questions per Math module</span></div><div><b>35 min</b><span>per Math module</span></div></div>
    <section class="prose stack" style="gap:10px" aria-labelledby="time"><h2 id="time">The time you actually have</h2>
      <p>Divide the time by the questions and you get about <b>71 seconds</b> for each Reading and Writing question and about <b>95 seconds</b> for each Math question. Those are averages, not limits. A comma question might take 25 seconds, and a hard data question might take two and a half minutes. Pacing is about letting the quick ones pay for the slow ones.</p>
      <p>Within a module you can move freely. The question menu shows which questions you skipped or flagged, and you can jump to any of them until time runs out. When the timer ends, the module closes and you can't go back.</p>
    </section>
    <section class="panel nb stack" style="gap:14px" aria-labelledby="planner"><h2 id="planner">Pace planner</h2>
      <p class="note">Pick a module and how many minutes you want to save for checking flagged questions. Write the checkpoints on your scratch paper before you start.</p>
      <div class="pform"><label>Module<select id="pmod"><option value="rw">Reading and Writing (27 questions, 32 min)</option><option value="math">Math (22 questions, 35 min)</option></select></label>
      <label>Minutes saved for review<select id="pbuf">${[0,2,3,4,5].map(n=>`<option${n===3?" selected":""}>${n}</option>`).join("")}</select></label></div>
      <div id="prows">${paceRows("rw",3)}</div>
    </section>
    <section class="prose stack" style="gap:10px" aria-labelledby="rules"><h2 id="rules">Six pacing rules that work</h2>
      <h3>1. Never leave a question blank</h3>
      <p>There is no penalty for a wrong answer. College Board says that for most students it is better to guess than to leave a question blank, especially after ruling out one or two choices. Before time runs out, make sure every question has an answer.</p>
      <h3>2. Use the two-pass method</h3>
      <p>On your first pass, answer everything you can do with confidence. When a question is still unclear after about a minute and a half, pick your best guess, flag it with Mark for Review, and move on. On the second pass, go back to the flagged questions with the time you saved. A guess you already entered protects you if time runs out.</p>
      <h3>3. Check the clock at checkpoints, not after every question</h3>
      <p>Looking at the timer constantly costs focus. Check it at about a quarter, half and three quarters of the way through, using the planner above. If you are more than a minute behind, speed up on the next easy questions rather than rushing a hard one. You can hide the timer; Bluebook shows it again with a warning when 5 minutes remain.</p>
      <h3>4. Bank time on fast question types</h3>
      <p>In Reading and Writing, the grammar questions (<a href="${L("boundaries")}">Boundaries</a> and <a href="${L("form-structure-and-sense")}">Form, Structure, and Sense</a>) and <a href="${L("rhetorical-synthesis")}">Rhetorical Synthesis</a> are often quick once you know the rules. Questions that ask you to reason about a whole text, like <a href="${L("inferences")}">Inferences</a> and <a href="${L("cross-text-connections")}">Cross-Text Connections</a>, take longer. Moving fast on the first group gives you room for the second.</p>
      <h3>5. In Math, decide your method in 10 seconds</h3>
      <p>Read the question and choose: solve by hand, plug in the answer choices, or graph it in Desmos. Switching methods halfway is a big time sink. If a question has a picture of a graph, or asks where two things are equal, graphing is often fastest. See <a href="${P.desmos}">Using Desmos on the SAT</a>.</p>
      <h3>6. Don't spend time on the questions that don't count, because you can't tell which they are</h3>
      <p>Each module includes two pretest questions that don't affect your score, but they look exactly like the others. So treat every question the same: give it a fair try, then move on if it is taking too long.</p>
    </section>
    <section class="prose stack" style="gap:10px" aria-labelledby="last5"><h2 id="last5">The last five minutes of a module</h2>
      <p>When the 5-minute warning appears, stop starting long questions. Open the question menu and do three things in order. First, put an answer on every blank question, even a pure guess. Second, go back to flagged questions where you had narrowed it down to two choices, since those are the quickest points to recover. Third, if time is left, recheck any Math answer you typed in yourself, because a sign or decimal slip there can't be caught by looking at answer choices.</p>
      <p>On the last module of a section, there is no next module to save energy for. Use every second, and only finish early if you have truly checked everything.</p>
    </section>
    <section class="prose stack" style="gap:10px" aria-labelledby="practice"><h2 id="practice">How to practice pacing</h2>
      <p>Pacing improves with timed practice, not with reading about it. Start by doing a lesson drill with a timer and noting how long you take. Then take a <a href="/practice-tests/">full-length practice test</a> in one sitting, with the timer on and the break taken. Afterward, look at which questions took longest and why: was it the content, or getting stuck between two choices? Your <a href="/study/plan/">study plan</a> will point you to the skills that cost you the most questions.</p>
    </section>
    ${more("pacing")}
  </div>`;
  const upd=()=>{ $("#prows").innerHTML=paceRows($("#pmod").value,+$("#pbuf").value); };
  $("#pmod").onchange=upd; $("#pbuf").onchange=upd;
}

/* ---------------- DESMOS ---------------- */
const DEX=[
  {id:"sys", t:"Solve a system by finding the intersection", lesson:"systems-of-linear-equations", lname:"Systems of linear equations",
   q:"y = 2x − 3<br>3x + 2y = 15<br>The solution to the system of equations above is (x, y). What is the value of x + y?",
   steps:["Type the first equation exactly as written: <code>y=2x-3</code>.","On a new line, type <code>3x+2y=15</code>. Desmos graphs it without you solving for y.","Click the point where the lines cross. Desmos shows its coordinates: <b>(3, 3)</b>.","Add them: x + y = 3 + 3 = <b>6</b>."],
   g:{id:1,x:[-2,8],y:[-4,9],step:[2,2],fns:[x=>2*x-3,x=>(15-3*x)/2],dots:[[3,3,"(3, 3)"]],alt:"Two lines crossing at the point (3, 3)"},
   why:"By hand this takes substitution and a little arithmetic. In Desmos it takes about 20 seconds and can't go wrong with a sign error."},
  {id:"eq", t:"Solve a hard equation by graphing both sides", lesson:"nonlinear-equations-and-systems", lname:"Nonlinear equations and systems",
   q:"What is the sum of the solutions to x² − 4x − 5 = 2x − 10?",
   steps:["Graph the left side: <code>y=x^2-4x-5</code>.","Graph the right side: <code>y=2x-10</code>.","Every solution is an x-value where the graphs meet. Click the two intersections: <b>(1, −8)</b> and <b>(5, 0)</b>.","The solutions are x = 1 and x = 5, so the sum is <b>6</b>."],
   g:{id:2,x:[-2,7],y:[-12,8],step:[1,4],fns:[x=>x*x-4*x-5,x=>2*x-10],dots:[[1,-8,"(1, −8)",10,18],[5,0,"(5, 0)",-8]],alt:"A parabola and a line crossing at (1, −8) and (5, 0)"},
   why:"Graphing both sides works for any equation, even ones with square roots, absolute values or exponents that are slow to solve by hand. Read only the x-values: the y-values are not the solutions."},
  {id:"vtx", t:"Find a minimum or maximum by clicking the vertex", lesson:"nonlinear-functions", lname:"Nonlinear functions",
   q:"The function f is defined by f(x) = 2x² − 12x + 7. What is the minimum value of f(x)?",
   steps:["Type <code>f(x)=2x^2-12x+7</code>.","Zoom out until you see the bottom of the parabola, then click the curve. Desmos shows the vertex as a gray dot.","Click the vertex: <b>(3, −11)</b>.","The minimum value is the y-coordinate, <b>−11</b>. (The x-coordinate, 3, is where the minimum happens.)"],
   g:{id:3,x:[-1,7],y:[-14,10],step:[1,4],fns:[x=>2*x*x-12*x+7],dots:[[3,-11,"(3, −11)"]],alt:"A parabola opening upward with its lowest point at (3, −11)"},
   why:"Questions about the greatest or least value, or where a function crosses an axis, are all points Desmos marks for you. Watch which coordinate the question asks for."},
  {id:"reg", t:"Fit a line to data with a regression", lesson:"two-variable-data", lname:"Two-variable data",
   q:"A plant's height h, in centimeters, was measured d days after planting: (0, 12.1), (2, 15.8), (4, 20.3), (6, 23.9), (8, 28.2), (10, 31.7). Which equation best models h in terms of d?<br>A) h = 2d + 12 &nbsp; B) h = 12d + 2 &nbsp; C) h = 1.5d + 12 &nbsp; D) h = 2d + 10",
   steps:["Click the + in the expression list and add a table. Enter the d-values in the x₁ column and the heights in the y₁ column.","On a new line, type <code>y_1~mx_1+b</code>. The ~ (tilde) tells Desmos to find the best-fit line.","Desmos shows <b>m ≈ 1.98</b> and <b>b ≈ 12.09</b>.","The closest choice is <b>A) h = 2d + 12</b>."],
   g:{id:4,x:[-1,11],y:[0,36],step:[2,6],fns:[x=>1.9829*x+12.086],dots:[[0,12.1],[2,15.8],[4,20.3],[6,23.9],[8,28.2],[10,31.7]],alt:"Six data points rising steadily with a best-fit line through them"},
   why:"Regression also works for quadratic (<code>y_1~ax_1^2+bx_1+c</code>) and exponential (<code>y_1~ab^{x_1}</code>) models. You rarely need it, but when a question gives a table and asks for a model, it is the fastest route."},
  {id:"sld", t:"Use a slider to find a missing constant", lesson:"systems-of-linear-equations", lname:"Systems of linear equations",
   q:"kx + 3y = 12<br>2x + y = 5<br>In the system of equations above, k is a constant. For what value of k does the system have no solution?",
   steps:["Type <code>2x+y=5</code>.","Type <code>kx+3y=12</code>. Desmos offers to add a slider for k: click it.","Drag the slider. A system has no solution when the lines are parallel and never meet. The lines become parallel at <b>k = 6</b>.","Check by hand: at k = 6, both lines have slope −2 but different y-intercepts (4 and 5), so they never cross. The answer is <b>6</b>."],
   g:{id:5,x:[-2,6],y:[-4,8],step:[1,2],fns:[x=>5-2*x,x=>4-2*x],dots:[],alt:"Two parallel lines with slope −2 that never meet"},
   why:"Sliders turn \"for what value of the constant\" questions into something you can see. Always confirm with a quick check, because a slider can stop on a value that only looks right."}
];
function dexHTML(e,i){
  return `<article class="dex panel nb" id="ex-${e.id}" aria-labelledby="h-${e.id}">
    <span class="eyebrow">Example ${i+1}</span><h3 id="h-${e.id}">${e.t}</h3>
    <div class="dq">${e.q}</div>
    <div class="dgrid"><ol class="dsteps" data-n="1">${e.steps.map((s,j)=>`<li${j?" class=\"later\"":""}>${s}</li>`).join("")}</ol>
      <figure class="dfig">${plot(e.g)}<figcaption class="note">What you should see in Desmos. The answer point appears with the last step.</figcaption></figure></div>
    <div class="row"><button class="btn sm" data-next>Show next step</button><button class="btn sm ghost" data-all>Show all steps</button></div>
    <p class="dwhy"><b>Why it helps:</b> ${e.why} Practice this skill in the <a href="${L(e.lesson)}">${e.lname}</a> lesson.</p>
  </article>`;
}
function desmos(){
  app.innerHTML=`<div class="stack">
    ${crumbs("Desmos")}
    <div class="stack" style="gap:10px"><span class="eyebrow">Strategy guide</span><h1>How to use Desmos on the digital SAT</h1>
    <p class="lead">Every Math question on the digital SAT comes with a built-in Desmos graphing calculator. Used well, it turns some of the hardest questions into 30-second problems. Here is when to use it and how.</p></div>
    <aside class="inshort" aria-label="In short"><b>In short</b><ul><li>Graph it when two things are equal, or you need a vertex, zero or intersection.</li><li>Use a slider for "for what value of the constant" questions.</li><li>Skip it for one-line algebra: typing is slower than solving.</li></ul></aside>
    <section class="prose stack" style="gap:10px" aria-labelledby="what"><h2 id="what">What you get on test day</h2>
      <p>The Bluebook testing app includes a Desmos calculator on the whole Math section, with a graphing mode and a scientific mode. You can drag it anywhere on the screen and switch modes at any time. You may also bring your own approved calculator, but the built-in one graphs quickly and is the same for everyone, so practicing with it pays off. Calculators are not allowed in Reading and Writing.</p>
      <p>To practice, open the free <a href="https://www.desmos.com/calculator" target="_blank" rel="noopener">Desmos graphing calculator</a> in another tab and follow the examples below. The <a href="/calculator/">calculator page on this site</a> also has the formulas you are given on test day.</p>
    </section>
    <section class="prose stack" style="gap:10px" aria-labelledby="when"><h2 id="when">When Desmos beats algebra</h2>
      <ul>
        <li><b>Two equations, one solution:</b> graph both and click where they cross.</li>
        <li><b>Any equation that is hard to rearrange:</b> graph each side as y = … and read the x-values where they meet.</li>
        <li><b>Greatest or least value, intercepts, zeros:</b> click the curve and Desmos marks these points for you.</li>
        <li><b>A table of data and a question about a model:</b> run a regression.</li>
        <li><b>"For what value of the constant…":</b> make the constant a slider and watch the graph change.</li>
      </ul>
      <p>And when not to: if a question takes one line of algebra, like 3x + 7 = 22, typing it is slower than solving it. Questions about what a number means in context, or that ask for an expression rather than a number, usually need reasoning rather than a graph.</p>
    </section>
    <section class="stack" style="gap:16px" aria-labelledby="ex"><h2 id="ex">Five walkthroughs</h2>
      <p class="note">Each example is an original SAT-style question. Try it yourself first, then reveal the steps one at a time. Tap an example to open it.</p>
      ${DEX.map((e,i)=>i?`<details class="faq dexwrap"><summary><span>Example ${i+1}: ${e.t}</span></summary>${dexHTML(e,i)}</details>`:dexHTML(e,i)).join("")}
    </section>
    <section class="prose stack" style="gap:10px" aria-labelledby="tips"><h2 id="tips">Typing tips that save time</h2>
      <ul>
        <li>Type <code>^</code> for exponents and <code>sqrt</code> for a square root. Press the right arrow to leave an exponent or fraction.</li>
        <li>Desmos understands implicit multiplication: <code>2x</code> and <code>3(x+1)</code> work as written.</li>
        <li>Use parentheses around whole numerators and denominators, like <code>(x+1)/(x-2)</code>.</li>
        <li>If you can't see the graph, use the zoom-fit button or zoom out. Many "nothing showed up" moments are just the wrong window.</li>
        <li>Click a curve to see its marked points. Hover or tap a point to read its exact coordinates.</li>
        <li>Inequalities like <code>y&lt;2x+1</code> are shaded, which helps with "which point is a solution" questions.</li>
      </ul>
      <p>Desmos is a tool, not a replacement for understanding. If you can't tell which equation to type, start with the matching lesson. The <a href="/study/algebra/">Algebra</a> and <a href="/study/advanced-math/">Advanced Math</a> areas cover most of the questions where graphing helps.</p>
    </section>
    ${more("desmos")}
  </div>`;
  app.addEventListener("click",ev=>{ const b=ev.target.closest("[data-next],[data-all]"); if(!b) return; const art=b.closest(".dex"), later=[...art.querySelectorAll(".dsteps li.later")];
    if(b.hasAttribute("data-all")) later.forEach(li=>li.classList.remove("later")); else if(later[0]) later[0].classList.remove("later");
    if(!art.querySelector(".dsteps li.later")){ art.querySelector("[data-next]").disabled=true; art.classList.add("done"); } });
}

/* ---------------- ADAPTIVE ---------------- */
function routeSVG(sel){
  const on=k=>sel===k?" on":sel?" off":"";
  return `<svg viewBox="0 0 560 230" class="route" role="img" aria-label="Diagram: Module 1 of mixed difficulty leads to either a higher-difficulty or a lower-difficulty Module 2, and the section score uses both modules">
    <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="arh"/></marker></defs>
    <rect x="10" y="80" width="150" height="70" rx="12" class="bx"/><text x="85" y="108" class="bt" text-anchor="middle">Module 1</text><text x="85" y="128" class="bs" text-anchor="middle">mixed difficulty</text>
    <path d="M160 105 C200 105 200 50 236 50" class="ln${on("hi")}" marker-end="url(#ar)"/><path d="M160 125 C200 125 200 180 236 180" class="ln${on("lo")}" marker-end="url(#ar)"/>
    <rect x="240" y="18" width="160" height="64" rx="12" class="bx${on("hi")}"/><text x="320" y="45" class="bt" text-anchor="middle">Module 2</text><text x="320" y="65" class="bs" text-anchor="middle">higher difficulty</text>
    <rect x="240" y="148" width="160" height="64" rx="12" class="bx${on("lo")}"/><text x="320" y="175" class="bt" text-anchor="middle">Module 2</text><text x="320" y="195" class="bs" text-anchor="middle">lower difficulty</text>
    <path d="M400 50 C440 50 440 105 470 108" class="ln${on("hi")}" marker-end="url(#ar)"/><path d="M400 180 C440 180 440 125 470 122" class="ln${on("lo")}" marker-end="url(#ar)"/>
    <rect x="474" y="80" width="80" height="70" rx="12" class="bx"/><text x="514" y="110" class="bt" text-anchor="middle">Score</text><text x="514" y="130" class="bs" text-anchor="middle">both modules</text>
  </svg>`;
}
const ROUTE_TXT={
  "":"Pick how Module 1 went to see the path.",
  hi:"<b>Strong Module 1:</b> your second module has more hard questions and fewer easy ones. It may feel tougher, and that is expected. Your score still comes from every question you answered in both modules.",
  lo:"<b>Weaker Module 1:</b> your second module has more easy questions and fewer hard ones. A range of section scores is still possible, and your score counts every question in both modules. The very top scores, though, come through the harder route."
};
function adaptive(){
  app.innerHTML=`<div class="stack">
    ${crumbs("Adaptive SAT")}
    <div class="stack" style="gap:10px"><span class="eyebrow">Strategy guide</span><h1>How the adaptive digital SAT works</h1>
    <p class="lead">The digital SAT adapts once per section: how you do on the first module decides which version of the second module you get. Here is what that means and how to make it work for you.</p></div>
    <aside class="inshort" aria-label="In short"><b>In short</b><ul><li>Module 1 of each section decides whether Module 2 is easier or harder.</li><li>Top scores come through the harder Module 2, so be careful in Module 1.</li><li>A harder Module 2 usually means Module 1 went well.</li></ul></aside>
    <section class="prose stack" style="gap:10px" aria-labelledby="two"><h2 id="two">Two sections, two modules each</h2>
      <p>The test has a Reading and Writing section and a Math section. Each section is split into two modules of equal length. In the first module of a section, every student gets a mix of easy, medium and hard questions. When it ends, the test uses your answers to choose your second module: one with more harder questions, or one with more easier questions. This is called multistage adaptive testing. It happens once for Reading and Writing and once for Math, not after every question.</p>
      <p>Inside a module, nothing changes as you go. You can skip questions, flag them and come back to them, just like on a paper test. The adapting only happens between modules.</p>
    </section>
    <section class="panel nb stack" style="gap:12px" aria-labelledby="explore"><h2 id="explore">Route explorer</h2>
      <div class="row" id="rbtn"><button class="flag" data-r="hi">Module 1 went well</button><button class="flag" data-r="lo">Module 1 was rough</button></div>
      <div id="rsvg">${routeSVG("")}</div>
      <p id="rtxt" aria-live="polite">${ROUTE_TXT[""]}</p>
    </section>
    <section class="prose stack" style="gap:10px" aria-labelledby="score"><h2 id="score">How scoring works</h2>
      <p>Your section score, from 200 to 800, is based on all of the questions in both modules. The SAT uses a method called Item Response Theory. In plain words, the score looks at which questions you got right, how hard those questions are, and whether your pattern of answers looks like guessing. Two students with the same number right can get different scores if they answered different questions correctly.</p>
      <p>College Board says students are not helped just by seeing the harder second module, or hurt just by seeing the easier one, and that a range of scores is possible on either route. Its own chart shows how the routes overlap: the lower-difficulty route covers scores from 200 to a little above the college readiness benchmark (480 for Reading and Writing, 530 for Math), and the higher-difficulty route covers scores from a little below the benchmark up to 800. So the top scores come through the harder second module, and a strong first module matters.</p>
      <p>Each module also has two pretest questions. They are new questions being tried out, they don't count toward your score, and you can't tell which ones they are.</p>
      <p>Our <a href="/practice-tests/">adaptive practice tests</a> follow the same two-stage design, with a harder and an easier second module. Their scores use a simplified version of the College Board's method, matched to its official score tables. They are still estimates, so use them to track progress rather than to predict an exact score.</p>
    </section>
    <section class="prose stack" style="gap:10px" aria-labelledby="mean"><h2 id="mean">What it means for your strategy</h2>
      <h3>Take Module 1 seriously</h3>
      <p>Because it decides your route, the first module matters a lot. Don't rush it to "save energy" for later. Work carefully, and use the two-pass method from the <a href="${P.pacing}">pacing guide</a> so a single hard question doesn't cost you several easy ones.</p>
      <h3>A hard second module is good news</h3>
      <p>If Module 2 suddenly feels harder, that usually means Module 1 went well. Don't panic or second-guess yourself. Stay steady and give every question a fair try.</p>
      <h3>Answer every question</h3>
      <p>There is no penalty for wrong answers. Unanswered questions are simply wrong, so guess on anything you can't finish, ideally after eliminating a choice or two.</p>
      <h3>Don't try to game which questions count</h3>
      <p>You can't spot the pretest questions, and the route depends on your whole first module. The only reliable plan is to do your best on each question in order.</p>
      <h3>Practice with the real format</h3>
      <p>Take full-length adaptive tests in one sitting so the switch to Module 2 feels normal. After each test, the score report shows which route you took and which skills cost you questions, and your <a href="/study/plan/">study plan</a> turns that into a list of lessons.</p>
    </section>
    <section class="prose stack" style="gap:10px" aria-labelledby="myths"><h2 id="myths">Three common myths</h2>
      <h3>"The test gets harder after every right answer."</h3>
      <p>No. The digital SAT adapts only between modules, once per section. Inside a module, the questions are fixed before you start, so one wrong answer doesn't change what comes next.</p>
      <h3>"If Module 2 feels easy, my score is ruined."</h3>
      <p>Not ruined. An easier second module limits how high the section score can go, but a solid score is still possible on that route. Keep working carefully: every question you get right still raises your score.</p>
      <h3>"Hard questions are worth more, so I should spend my time on them."</h3>
      <p>Harder questions do affect your score differently, but missing an easy question because you ran out of time still costs you. Get the questions you know first, then spend what's left on the hard ones.</p>
    </section>
    ${more("adaptive")}
  </div>`;
  $("#rbtn").onclick=e=>{ const b=e.target.closest("[data-r]"); if(!b) return; const r=b.dataset.r;
    document.querySelectorAll("#rbtn .flag").forEach(x=>x.classList.toggle("on",x===b));
    $("#rsvg").innerHTML=routeSVG(r); $("#rtxt").innerHTML=ROUTE_TXT[r]; };
}

({"strat-hub":hub,"strat-pacing":pacing,"strat-desmos":desmos,"strat-adaptive":adaptive}[page]||hub)();
})();
