/* SAT lesson engine. Every lesson page sets window.LESSON (data from lessons/src/<slug>.js)
   and loads this file. The page's <main id="app"> is rendered here, and pre-rendered at build
   time by tools/build-pages.js so the text is in the HTML for search engines.
   Steps: Warm-up, Basics, Practice, Watch, Your turn, Check, Drill, Takeaway. */
(function(){
"use strict";
const L=window.LESSON; if(!L) return;
const app=document.getElementById("app"); if(!app) return;
const KEY=L.slug, LET="ABCD";
const unlocked=new Set();let cur=0;
const store={get(k,d){try{const v=localStorage.getItem("satp-"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("satp-"+k,JSON.stringify(v))}catch(e){}}};
const fmt=n=>{n=Math.round(n*1000)/1000;return (n<0?"−":"")+Math.abs(n)};
const fx=(n,d)=>{const s=Number(n).toFixed(d);return s.startsWith("-")?"−"+s.slice(1):s};
const STEPS=["Warm-up","Basics",(L.practice&&L.practice.label)||"Practice","Watch","Your turn","Check","Drill","Takeaway"];
const TITLES=["Warm-up: try before you learn","Learn the basics",(L.practice&&L.practice.title)||"Practice","Watch one solved","Your turn","Quick checks","Prove it: 10-question drill","Your takeaway"];

/* ---------- answer positions: random each visit, balanced, never the same letter as last time; wrong choices reshuffled too ---------- */
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function placeKey(q,t){const order=shuffle([...Array(q.choices.length).keys()].filter(i=>i!==q.answer));order.splice(t,0,q.answer);
  q.choices=order.map(i=>q.choices[i]);if(q.why)q.why=order.map(i=>q.why[i]);q.answer=t;return q}
function planKeys(sizes,prev,sub){const n=sizes.length,cap=Math.max(1,Math.floor(n*.35));
  for(let t=0;t<60000;t++){const k=sizes.map(s=>Math.floor(Math.random()*s));const c=[0,0,0,0];k.forEach(x=>c[x]++);if(Math.max(...c)>cap)continue;
    let ok=true;for(let i=2;i<n;i++)if(k[i]===k[i-1]&&k[i]===k[i-2]){ok=false;break}if(!ok)continue;
    if(sub){const c2=[0,0,0,0];k.slice(sub[0],sub[0]+sub[1]).forEach(x=>c2[x]++);if(Math.max(...c2)>Math.max(1,Math.floor(sub[1]*.35)))continue;
      let r=true;for(let i=sub[0]+2;i<sub[0]+sub[1];i++)if(k[i]===k[i-1]&&k[i]===k[i-2]){r=false;break}if(!r)continue;
      if(sub[0]>2){const c3=[0,0,0,0];k.slice(0,sub[0]).forEach(x=>c3[x]++);if(Math.max(...c3)>Math.max(1,Math.floor(sub[0]*.35)))continue}}
    if(prev&&prev.length===n&&k.some((x,i)=>sizes[i]>2&&x===prev[i]))continue;return k}
  return sizes.map((s,i)=>prev&&prev.length===n?(prev[i]+1)%s:i%s)}
const clone=o=>JSON.parse(JSON.stringify(o));
const hook=clone(L.hook), cards=clone(L.basics), yt=clone(L.yourTurn||[]), checks=clone(L.checks), drill=clone(L.drill);
const worked=L.worked&&L.worked.choices?clone(L.worked):L.worked;
const MCQ=[hook,...cards.filter(c=>c.check).map(c=>c.check),...(worked&&worked.choices?[worked]:[]),...yt.filter(y=>y.q).map(y=>y.q),...checks];
const drillMC=drill.filter(q=>q.choices);
const plan=planKeys([...MCQ,...drillMC].map(q=>q.choices.length),store.get(KEY+"-plan",null),[MCQ.length,drillMC.length]);
store.set(KEY+"-plan",plan);
[...MCQ,...drillMC].forEach((q,i)=>placeKey(q,plan[i]));
function rekeyDrill(){const k=planKeys(drillMC.map(q=>q.choices.length),drillMC.map(q=>q.answer),[0,drillMC.length]);k.forEach((t,i)=>placeKey(drillMC[i],t));const p=store.get(KEY+"-plan",null);if(p&&p.length===MCQ.length+drillMC.length){k.forEach((t,i)=>p[MCQ.length+i]=t);store.set(KEY+"-plan",p)}}
function parseNum(s){s=String(s).trim().replace(/[−–]/g,"-").replace(/\s+/g,"").replace(/,/g,"");if(!s)return NaN;
  if(/^-?\d*\.?\d+\/-?\d*\.?\d+$/.test(s)){const[a,b]=s.split("/");return Number(a)/Number(b)}return /^-?\d*\.?\d+$/.test(s)?Number(s):NaN}
function sprRight(ans,v){const x=parseNum(v);if(isNaN(x))return false;return [].concat(ans).some(a=>Math.abs(parseNum(a)-x)<1e-6)}

/* ---------- page frame ---------- */
const HASP=JSON.stringify(L).includes('"passage"');
const area=L.area;
app.innerHTML=`<div class="ls">
 <div class="ls-bar"><a class="ls-back" href="${area.path}">← Back to ${area.name}</a><button class="btn ghost sm" id="lsGloss" type="button">Glossary</button></div>
 <nav class="ls-rail" id="lsRail" aria-label="Lesson steps"></nav>
 <header class="ls-head"><p class="ls-crumb"><a href="/study/">Study</a> › <a href="${area.path}">${area.name}</a> › ${L.name}</p>
  <h1>${L.h1}</h1><p class="ls-intro">${L.intro}</p>${L.chapter?`<p class="ls-chlink"><a href="/study/chapters/${L.chapter[0]}/">Want the full story? Read the full chapter →</a></p>`:""}${HASP?'<p class="ls-muted ls-small ls-made">People, places and studies in the practice texts are invented for practice, except well-known historical figures and facts.</p>':""}<h2 id="lsStepTitle">${TITLES[0]}</h2></header>
 <div id="lsSteps"></div>
 <div class="ls-nav"><button class="btn ghost" id="lsBackBtn" type="button">Back</button><button class="btn" id="lsNextBtn" type="button">Next</button></div>
</div>
<dialog class="ls-dlg" id="lsDlg" aria-label="Glossary"><div class="ls-dh"><h3>Glossary</h3><button class="btn ghost sm" id="lsDlgClose" type="button">Close</button></div><div class="ls-db"><dl class="ls-gloss">${glossHTML()}</dl></div></dialog>`;
function glossHTML(){return L.glossary.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}
const S=document.getElementById("lsSteps");
const sec=(i,html)=>`<section class="ls-step" data-i="${i}" ${i?"hidden":""}><div class="panel nb ls-card">${html}</div></section>`;
S.innerHTML=[
 sec(0,`<p class="ls-why">Try this before the lesson, even if you have to guess. Trying first makes the explanation stick, and a wrong guess here costs nothing.</p><div id="lsHook"></div>`),
 sec(1,`<div class="ls-row ls-between"><div class="ls-dots" id="lsBdots"></div><button class="btn ghost sm" id="lsSkip" type="button">I know this, skip</button></div><div id="lsCards">${cards.map((c,i)=>basicCard(c,i)).join("")}${glossCard()}</div><div class="ls-row ls-between"><button class="btn ghost sm" id="lsBprev" type="button">Previous card</button><button class="btn sm" id="lsBnext" type="button">Next card</button></div>`),
 sec(2,`<div id="lsPractice"></div>`),
 sec(3,workedHTML()),
 sec(4,`<p class="ls-why">${L.yourTurnIntro||"Same method, now you fill in the steps."}</p><div id="lsYT"></div>`),
 sec(5,`<p class="ls-why">Three quick questions with instant feedback. If you pick a wrong answer, you'll see why it looked right.</p><div id="lsQC"></div>`),
 sec(6,`<div id="lsDrill"></div>`),
 sec(7,`<div class="ls-take">${L.takeaway}</div>${["Algebra","Advanced Math","Problem-Solving and Data Analysis","Geometry and Trigonometry"].includes(L.area.name)?`<p class="ls-muted ls-small">On test day you can check many of these questions with the built-in graphing calculator. See <a href="/strategies/desmos/">how to use Desmos on the SAT</a>.</p>`:""}<div class="ls-row"><button class="btn" id="lsSave" type="button">Save to my cheat sheet</button><span class="ls-muted" id="lsSaveMsg"></span></div>
   <div class="ls-two"><div><p class="eyebrow">${area.name} mastery map</p><div class="ls-map" id="lsMap"></div></div><div><p class="eyebrow">My cheat sheet</p><div class="ls-sheet" id="lsSheet"></div></div></div>
   <div class="ls-row"><a class="btn ghost" href="${area.path}">More ${area.name} skills</a>${L.next?`<a class="btn ghost" href="/lessons/${L.next[0]}.html">Next lesson: ${L.next[1]}</a>`:""}</div>
   <hr class="ls-hr"><p class="eyebrow">Back to the warm-up</p><p class="ls-muted">This is the question you tried at the start. Try it again now.</p><div id="lsHook2"></div>`)
].join("");

function basicCard(c,i){return `<div class="ls-bcard" ${i?"hidden":""}><p class="eyebrow">Basics ${i+1} of ${cards.length+1}</p><h3>${c.title}</h3>
  ${c.visual?`<div class="ls-pic"><div class="ls-pic-v">${visualHTML(c.visual,i)}</div><div class="ls-pic-t">${c.html}</div></div>`:`<div class="ls-text">${c.html}</div>`}
  ${c.after?`<div class="ls-text">${c.after}</div>`:""}${c.check?`<div class="ls-bq" data-i="${i}"></div>`:""}</div>`}
function glossCard(){return `<div class="ls-bcard" hidden><p class="eyebrow">Basics ${cards.length+1} of ${cards.length+1}</p><h3>Words to know</h3><p class="ls-muted">You can open this list any time from the Glossary button at the top.</p><dl class="ls-gloss">${glossHTML()}</dl><div class="ls-fb ok"><b>You've got the basics.</b>Next: ${(L.practice&&L.practice.title||"practice").replace(/^Practice: /,"").toLowerCase()}, then a full SAT-style question solved step by step.</div></div>`}
function visualHTML(v,i){if(typeof v==="string")return v;return `<div class="ls-scene" data-scene="b${i}"></div>`}
function workedHTML(){const w=L.worked;return `<p class="eyebrow">Worked example</p>${w.passage?`<div class="ls-passage">${blank(w.passage)}</div>`:""}<div class="ls-stem">${w.stem}</div>
  ${worked.choices?`<div class="ls-choices static covered" id="lsWeCh">${worked.choices.map((c,i)=>`<div class="ls-choice" id="lsWe${i}"><span class="ls-let">${LET[i]}</span><span class="ls-txt">${c}</span></div>`).join("")}</div>`:""}
  <ol class="ls-steps" id="lsWeSteps"></ol><div class="ls-row"><button class="btn" id="lsWeNext" type="button">Show step 1</button></div>`}
function blank(t){return t.replace("___",'<span class="ls-blank">______</span>')}

/* ---------- multiple choice with instant feedback ---------- */
function instantQ(el,q,onDone){
  el.innerHTML=`<div class="ls-q">${q.passage?`<div class="ls-passage">${blank(q.passage)}</div>`:""}<div class="ls-stem">${q.stem||""}</div><div class="ls-choices"></div><div class="ls-fbx" aria-live="polite"></div></div>`;
  const box=el.querySelector(".ls-choices"),fb=el.querySelector(".ls-fbx");let done=false;
  q.choices.forEach((c,i)=>{const b=document.createElement("button");b.type="button";b.className="ls-choice";b.innerHTML=`<span class="ls-let">${LET[i]}</span><span class="ls-txt">${c}</span>`;
    b.onclick=()=>{if(done)return;const right=i===q.answer;
      if(q.hideAnswer){done=true;box.querySelectorAll(".ls-choice").forEach(x=>x.disabled=true);b.classList.add("sel");fb.innerHTML=`<div class="ls-fb">${right?q.hideOk:q.hideBad}</div>`;onDone&&onDone(right);return}
      if(right){done=true;b.classList.add("ok");box.querySelectorAll(".ls-choice").forEach(x=>x.disabled=true);fb.innerHTML=`<div class="ls-fb ok"><b>✓ Correct.</b>${q.why[i]}</div>`;onDone&&onDone(true)}
      else{b.classList.add("bad");b.disabled=true;fb.innerHTML=`<div class="ls-fb bad"><b>✗ Not this one. Why ${LET[i]} is tempting, and why it's wrong:</b>${q.why[i]} Try again.</div>`}};
    box.appendChild(b)});
}

/* ---------- 1. warm-up ---------- */
const HOOK_OK='<b>Nice instinct.</b> The lesson will show you exactly why it works.',HOOK_BAD="<b>Not yet, and that is completely normal.</b> You'll learn the method in a few minutes, and we'll come back to this exact question at the end.";
instantQ(document.getElementById("lsHook"),{...hook,hideAnswer:true,hideOk:HOOK_OK,hideBad:HOOK_BAD},()=>unlock(0));

/* ---------- 2. basics ---------- */
const bEls=[...document.querySelectorAll("#lsCards .ls-bcard")],bDone=new Set();let bI=0;
function initBasics(){cards.forEach((c,i)=>{if(c.check){instantQ(document.querySelector(`.ls-bq[data-i="${i}"]`),{...c.check,stem:'<span class="eyebrow">Quick check</span><br>'+c.check.stem},()=>{bDone.add(i);bRender()})}else bDone.add(i);
  if(c.visual&&typeof c.visual==="object")mountScene(document.querySelector(`[data-scene="b${i}"]`),c.visual)})}
function bRender(){bEls.forEach((c,i)=>c.hidden=i!==bI);document.getElementById("lsBdots").innerHTML=bEls.map((_,i)=>`<span class="${i===bI?"on":bDone.has(i)?"done":""}"></span>`).join("");
  const last=bI===bEls.length-1,P=document.getElementById("lsBprev"),N=document.getElementById("lsBnext");P.disabled=bI===0;N.hidden=last;N.disabled=!bDone.has(bI);N.textContent=bDone.has(bI)?"Next card":"Answer the check to continue";if(last)unlock(1)}
document.getElementById("lsBprev").onclick=()=>{bI--;bRender()};
document.getElementById("lsBnext").onclick=()=>{bI++;bRender();scrollTop()};
document.getElementById("lsSkip").onclick=()=>{unlock(1);go(2)};

/* ---------- 3. practice ---------- */
const P=L.practice,PE=document.getElementById("lsPractice");
function initPractice(){({sort:mountSort,tap:mountTap,balance:mountBalance,explore:mountExplore})[P.type](PE,P,()=>unlock(2))}

function mountSort(el,p,done){
  el.innerHTML=`<div class="ls-text">${p.intro||"Tap an item, then tap the group it belongs to."}</div><div class="ls-pool" id="lsPool"></div><div class="ls-fb" id="lsSortFb" aria-live="polite">Pick an item to start.</div><div class="ls-buckets">${p.buckets.map((b,i)=>`<button type="button" class="ls-bucket c${i}" data-k="${b.k}"><span class="ls-bh">${b.sym?`<span class="ls-sym">${b.sym}</span>`:""}<b>${b.name}</b></span>${b.hint?`<span class="ls-muted ls-small">${b.hint}</span>`:""}<span class="ls-got"></span></button>`).join("")}</div>`;
  const pool=el.querySelector("#lsPool"),fb=el.querySelector("#lsSortFb");let sel=null,left=p.items.length;const name=k=>p.buckets.find(b=>b.k===k).name;
  shuffle([...p.items]).forEach(([t,k,why])=>{const b=document.createElement("button");b.type="button";b.className="ls-chip";b.innerHTML=t;b.dataset.k=k;b.dataset.why=why||"";
    b.setAttribute("aria-pressed","false");b.onclick=()=>{pool.querySelectorAll(".ls-chip").forEach(x=>{x.classList.remove("sel");x.setAttribute("aria-pressed","false")});b.classList.add("sel");b.setAttribute("aria-pressed","true");sel=b;fb.className="ls-fb";fb.innerHTML=`Where does <b>${t}</b> go?`};pool.appendChild(b)});
  el.querySelectorAll(".ls-bucket").forEach(B=>B.onclick=()=>{if(!sel){fb.className="ls-fb";fb.textContent="Pick an item first.";return}const k=B.dataset.k;
    if(k===sel.dataset.k){B.querySelector(".ls-got").insertAdjacentHTML("beforeend",`<span>${sel.innerHTML}</span>`);fb.className="ls-fb ok";fb.innerHTML=`<b>✓ Right: ${name(k)}.</b>${sel.dataset.why}`;sel.remove();sel=null;left--;
      if(!left){fb.innerHTML=`<b>✓ All sorted.</b>${p.done||""}`;done()}}
    else{B.classList.add("shake");setTimeout(()=>B.classList.remove("shake"),400);fb.className="ls-fb bad";fb.innerHTML=`<b>✗ Not ${name(k)}.</b>Think again about what this one does. Try another group.`}});
}
function mountTap(el,p,done){let r=0;
  const show=()=>{const R=p.rounds[r],isGrid=(R.layout||p.layout)==="grid";let found=0;const need=R.segments.filter(s=>s.ok).length;
    el.innerHTML=`<div class="ls-text">${p.intro||""}</div><p class="eyebrow">Round ${r+1} of ${p.rounds.length}</p><div class="ls-stem">${R.prompt}</div><div class="ls-tap ${R.layout||p.layout||"text"}">${(isGrid?shuffle([...R.segments.keys()]):[...R.segments.keys()]).map(i=>`<button type="button" class="ls-seg" data-i="${i}">${R.segments[i].t}</button>`).join(isGrid?"":" ")}</div><div class="ls-fb" aria-live="polite">${need>1?`Find all ${need}.`:"Tap your answer."}</div><div class="ls-row"><button class="btn sm" type="button" hidden>Next round</button></div>`;
    const fb=el.querySelector(".ls-fb"),nb=el.querySelector(".ls-row .btn");
    el.querySelectorAll(".ls-seg").forEach(b=>b.onclick=()=>{const s=R.segments[+b.dataset.i];if(b.classList.contains("ok"))return;
      if(s.ok){b.classList.add("ok");found++;fb.className="ls-fb ok";fb.innerHTML=`<b>✓ Yes.</b>${s.why||""}${found<need?` Find ${need-found} more.`:""}`;
        if(found===need){el.querySelectorAll(".ls-seg").forEach(x=>x.disabled=true);if(R.done)fb.innerHTML+=" "+R.done;if(r<p.rounds.length-1){nb.hidden=false;nb.onclick=()=>{r++;show()}}else{fb.innerHTML+=` <b>${p.done||"All rounds done."}</b>`;done()}}}
      else{b.classList.add("bad");fb.className="ls-fb bad";fb.innerHTML=`<b>✗ Not this one.</b>${s.why||"Look again."}`}})};
  show();
}
function mountBalance(el,p,done){
  el.innerHTML=`${p.intro?`<div class="ls-text">${p.intro}</div>`:""}<div class="ls-beam"><div class="ls-pan" data-s="L"></div>${p.stages[0].R!==undefined&&p.stages[0].R!==""?'<span class="ls-eq">=</span><div class="ls-pan" data-s="R"></div>':""}</div><div class="ls-moves"></div><div class="ls-fb" aria-live="polite">Pick a move.</div><div class="ls-hist"></div>`;
  const pl=el.querySelector('[data-s="L"]'),pr=el.querySelector('[data-s="R"]'),mv=el.querySelector(".ls-moves"),fb=el.querySelector(".ls-fb"),hist=el.querySelector(".ls-hist");let st=0;
  const op=p.op||"=";if(op!=="="){const e=el.querySelector(".ls-eq");if(e)e.textContent=op}
  const paint=()=>{const S=p.stages[st];pl.innerHTML=S.L;if(pr)pr.innerHTML=S.R;if(S.op&&el.querySelector(".ls-eq"))el.querySelector(".ls-eq").innerHTML=S.op;mv.innerHTML="";
    shuffle([...S.moves]).forEach(m=>{const b=document.createElement("button");b.type="button";b.className="ls-move";b.innerHTML=m[0];
      b.onclick=()=>{if(m[1]){hist.insertAdjacentHTML("beforeend",`<span>${S.L}${pr?` ${S.op||op} ${S.R}`:""} → ${m[0].toLowerCase()}</span>`);pl.innerHTML=m[2];if(pr)pr.innerHTML=m[3];if(m[5]&&el.querySelector(".ls-eq"))el.querySelector(".ls-eq").innerHTML=m[5];
          fb.className="ls-fb ok";fb.innerHTML=`<b>✓ ${m[4]}</b>`;st++;if(st>=p.stages.length){fb.innerHTML=`<b>✓ ${m[4]}</b>${p.done||""}`;mv.innerHTML="";done()}else setTimeout(paint,0)}
        else{b.classList.add("bad");fb.className="ls-fb bad";fb.innerHTML=`<b>✗ Try a different move.</b>${m[4]}`}};mv.appendChild(b)})};
  paint();
}
function mountExplore(el,p,done){
  el.innerHTML=`${p.intro?`<div class="ls-text">${p.intro}</div>`:""}<div class="ls-scene-host"></div>`;
  mountScene(el.querySelector(".ls-scene-host"),p,done);
}

/* ---------- interactive scenes (graphs and shapes) ---------- */
function grid(lo,hi,o){o=o||{};const W=300,u=W/(hi-lo),X=x=>(x-lo)*u,Y=y=>W-(y-(o.ylo!==undefined?o.ylo:lo))*u;let g="";
  for(let i=lo;i<=hi;i++){g+=`<line x1="${X(i)}" y1="0" x2="${X(i)}" y2="${W}" stroke="var(--ls-grid)"/>`}
  const ylo=o.ylo!==undefined?o.ylo:lo,yhi=ylo+(hi-lo);for(let i=ylo;i<=yhi;i++)g+=`<line x1="0" y1="${Y(i)}" x2="${W}" y2="${Y(i)}" stroke="var(--ls-grid)"/>`;
  if(ylo<=0&&yhi>=0)g+=`<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="var(--ls-axis)" stroke-width="1.5"/>`;
  if(lo<=0&&hi>=0)g+=`<line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${W}" stroke="var(--ls-axis)" stroke-width="1.5"/>`;
  const st=o.step||2;for(let i=lo+1;i<hi;i++)if(i&&i%st===0)g+=`<text x="${X(i)}" y="${Math.min(W-4,Math.max(12,Y(0)+14))}" class="ls-tk" text-anchor="middle">${fmt(i)}</text>`;
  for(let i=ylo+1;i<yhi;i++)if(i&&i%st===0)g+=`<text x="${Math.max(10,Math.min(W-4,X(0)-5))}" y="${Y(i)+4}" class="ls-tk" text-anchor="end">${fmt(i)}</text>`;
  if(o.xl)g+=`<text x="${W-4}" y="${Math.min(W-6,Y(0)-6)}" class="ls-tk" text-anchor="end">${o.xl}</text>`;if(o.yl)g+=`<text x="${Math.max(4,X(0)+6)}" y="12" class="ls-tk">${o.yl}</text>`;
  return {g,X,Y,u,W}}
const dot=(x,y,c,r)=>`<circle cx="${x}" cy="${y}" r="${r||6}" fill="${c||"var(--ls-line)"}" stroke="var(--surface)" stroke-width="2"/>`;
const svgWrap=(inner,label)=>`<svg class="ls-plot" viewBox="0 0 300 300" role="img" aria-label="${label||"Interactive diagram"}"><defs><clipPath id="lsclip"><rect width="300" height="300"/></clipPath></defs>${inner}</svg>`;
const fline=(G,f,lo,hi,c,w,dash)=>{let d="";for(let i=0;i<=120;i++){const x=lo+(hi-lo)*i/120,y=f(x);if(!isFinite(y))continue;d+=(d?"L":"M")+G.X(x).toFixed(1)+" "+G.Y(y).toFixed(1)}return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||3}" ${dash?'stroke-dasharray="7 6"':""} clip-path="url(#lsclip)" stroke-linecap="round"/>`};
const SCENES={
 line:{sl:[["m","Slope m",-4,4,.5,1],["b","Starting value b",-5,5,1,2]],
  draw:(v,t,p)=>{const G=grid(-6,6,{xl:p.xl||"x",yl:p.yl||"y"});let g=G.g;if(t)g+=fline(G,x=>t.m*x+t.b,-6,6,"var(--ls-mark)",2.5,1);g+=fline(G,x=>v.m*x+v.b,-6,6,"var(--ls-line)",3.5);
   if(v.m){g+=`<path d="M${G.X(0)} ${G.Y(v.b)} H${G.X(1)} V${G.Y(v.b+v.m)}" fill="none" stroke="var(--ls-ref)" stroke-width="2.5"/><text x="${G.X(.5)}" y="${G.Y(v.b)+(v.m>0?16:-8)}" class="ls-lab" fill="var(--ls-ref)" text-anchor="middle">run 1</text><text x="${G.X(1)+6}" y="${G.Y(v.b+v.m/2)+4}" class="ls-lab" fill="var(--ls-line)">rise ${fmt(v.m)}</text>`}
   return g+dot(G.X(0),G.Y(v.b),"var(--ls-ref)")},
  read:v=>({nums:{m:v.m,b:v.b},html:`<span class="ls-big">${eq(v.m,v.b)}</span>`})},
 system:{sl:[["m","Slope of line 2",-3,3,.5,-1],["b","Intercept of line 2",-5,5,1,4]],
  draw:(v,t,p)=>{const G=grid(-6,6);let g=G.g;const m1=p.m1,b1=p.b1;g+=fline(G,x=>m1*x+b1,-6,6,"var(--ls-ref)",3);g+=fline(G,x=>v.m*x+v.b,-6,6,"var(--ls-line)",3);
   if(v.m!==m1){const x=(b1-v.b)/(v.m-m1),y=m1*x+b1;if(Math.abs(x)<=6&&Math.abs(y)<=6)g+=dot(G.X(x),G.Y(y),"var(--ls-mark)",7)}return g},
  read:(v,p)=>{const m1=p.m1,b1=p.b1;let s,n;let px=NaN,py=NaN;if(v.m===m1){n=v.b===b1?99:0;s=v.b===b1?"Same line: <b>infinitely many solutions</b>":"Parallel lines: <b>no solution</b>"}else{const x=(b1-v.b)/(v.m-m1),y=m1*x+b1;px=x;py=y;n=1;s=`One solution: <b>(${fmt(x)}, ${fmt(y)})</b>`}
   return {nums:{count:n,x:px,y:py},html:`<span class="ls-key"><i style="background:var(--ls-ref)"></i>${eq(m1,b1)}</span><span class="ls-key"><i style="background:var(--ls-line)"></i>${eq(v.m,v.b)}</span><span>${s}</span>`}}},
 parabola:{sl:[["a","a (stretch and direction)",-2,2,.5,1],["h","h (left / right)",-4,4,1,0],["k","k (up / down)",-5,5,1,-2]],
  draw:(v,t)=>{const G=grid(-6,6);let g=G.g;if(t)g+=fline(G,x=>t.a*(x-t.h)**2+t.k,-6,6,"var(--ls-mark)",2.5,1);g+=`<line x1="${G.X(v.h)}" y1="0" x2="${G.X(v.h)}" y2="300" stroke="var(--ls-ref)" stroke-dasharray="4 4"/>`;
   if(v.a)g+=fline(G,x=>v.a*(x-v.h)**2+v.k,-6,6,"var(--ls-line)",3.5);else g+=fline(G,x=>v.k,-6,6,"var(--ls-line)",3.5);return g+dot(G.X(v.h),G.Y(v.k),"var(--ls-ref)")},
  read:v=>{let z="";if(v.a){const d=-v.k/v.a;z=d<0?"none (it never crosses the x-axis)":d===0?`x = ${fmt(v.h)} (touches once)`:`x = ${fx(v.h-Math.sqrt(d),2).replace(/\.00$/,"")} and x = ${fx(v.h+Math.sqrt(d),2).replace(/\.00$/,"")}`}
   const nz=v.a?(-v.k/v.a<0?0:v.k===0?1:2):NaN;return {nums:{a:v.a,h:v.h,k:v.k,n:nz},html:`<span class="ls-big">y = ${v.a===1?"":v.a===-1?"−":fmt(v.a)}(x ${v.h<0?"+ "+fmt(-v.h):"− "+fmt(v.h)})² ${v.k<0?"− "+fmt(-v.k):"+ "+fmt(v.k)}</span><span>Vertex <b>(${fmt(v.h)}, ${fmt(v.k)})</b> · opens <b>${v.a>0?"up":v.a<0?"down":"(flat line)"}</b> · ${v.a>0?"minimum":v.a<0?"maximum":""} y = ${fmt(v.k)}</span><span>x-intercepts: ${z||"—"}</span>`}}},
 exponential:{sl:[["a","Starting value a",1,8,1,2],["r","Percent change per step",-50,50,10,20]],
  draw:(v,t)=>{const G=grid(0,10,{ylo:0,step:2,xl:"x",yl:"y"});let g=G.g;const f=x=>v.a*Math.pow(1+v.r/100,x);g+=fline(G,f,0,10,"var(--ls-line)",3.5);for(let x=0;x<=6;x++)g+=dot(G.X(x),G.Y(f(x)),"var(--ls-line)",4);return g+dot(G.X(0),G.Y(v.a),"var(--ls-ref)")},
  read:v=>{const b=1+v.r/100;return {nums:{a:v.a,r:v.r},html:`<span class="ls-big">y = ${v.a}(${fx(b,1).replace(/\.0$/,"")})<sup>x</sup></span><span>${v.r>0?`<b>Growth</b>: ×${fx(b,1)} each step (+${v.r}%)`:v.r<0?`<b>Decay</b>: ×${fx(b,1)} each step (${fmt(v.r)}%)`:"No change"} · after 3 steps: <b>${fx(v.a*b**3,2)}</b></span>`}}},
 percent:{sl:[["base","Original amount",20,200,10,80],["p","Percent change",-60,60,5,25]],
  draw:(v)=>{const mx=320,w=x=>Math.max(2,x/mx*260),n=v.base*(1+v.p/100);return `<text x="20" y="70" class="ls-lab">Original: ${fmt(v.base)}</text><rect x="20" y="80" width="${w(v.base)}" height="44" rx="6" fill="var(--ls-ref)"/><text x="20" y="170" class="ls-lab">New: ${fx(n,2).replace(/\.00$/,"")}</text><rect x="20" y="180" width="${w(n)}" height="44" rx="6" fill="var(--ls-line)"/><line x1="${20+w(v.base)}" y1="70" x2="${20+w(v.base)}" y2="240" stroke="var(--ls-axis)" stroke-dasharray="4 4"/>`},
  read:v=>{const m=1+v.p/100,n=v.base*m;return {nums:{base:v.base,p:v.p,next:Math.round(n*100)/100},html:`<span class="ls-big">${fmt(v.base)} × ${fx(m,2).replace(/0$/,"")} = ${fx(n,2).replace(/\.00$/,"")}</span><span>A ${v.p>=0?"increase":"decrease"} of ${Math.abs(v.p)}% means multiply by <b>1 ${v.p>=0?"+":"−"} ${fx(Math.abs(v.p)/100,2)} = ${fx(m,2)}</b>. The change is ${fx(Math.abs(n-v.base),2).replace(/\.00$/,"")}.</span>`}}},
 dots:{sl:[["x","The movable value",0,30,1,9]],
  draw:(v,t,p)=>{const data=[...p.data,v.x],lo=0,hi=30,X=x=>15+(x-lo)/(hi-lo)*270;let g=`<line x1="15" y1="230" x2="285" y2="230" stroke="var(--ls-axis)" stroke-width="1.5"/>`;for(let i=0;i<=30;i+=5)g+=`<line x1="${X(i)}" y1="226" x2="${X(i)}" y2="234" stroke="var(--ls-axis)"/><text x="${X(i)}" y="250" class="ls-tk" text-anchor="middle">${i}</text>`;
   const cnt={};p.data.forEach(d=>{cnt[d]=(cnt[d]||0)+1;g+=dot(X(d),230-cnt[d]*16,"var(--ls-line)",6)});cnt[v.x]=(cnt[v.x]||0)+1;g+=dot(X(v.x),230-cnt[v.x]*16,"var(--ls-mark)",8);
   const s=stats(data);g+=`<line x1="${X(s.mean)}" y1="40" x2="${X(s.mean)}" y2="232" stroke="var(--ls-ref)" stroke-width="2.5"/><text x="${X(s.mean)}" y="32" class="ls-lab" fill="var(--ls-ref)" text-anchor="middle">mean</text><line x1="${X(s.med)}" y1="62" x2="${X(s.med)}" y2="232" stroke="var(--ls-line)" stroke-width="2.5" stroke-dasharray="5 4"/><text x="${X(s.med)}" y="56" class="ls-lab" fill="var(--ls-line)" text-anchor="middle">median</text>`;return g},
  read:(v,p)=>{const s=stats([...p.data,v.x]);return {nums:{mean:Math.round(s.mean*100)/100,med:s.med,range:s.range,x:v.x},html:`<span>Data: ${[...p.data,v.x].sort((a,b)=>a-b).join(", ")}</span><span>Mean <b>${fx(s.mean,2).replace(/\.?0+$/,"")}</b> · Median <b>${fmt(s.med)}</b> · Range <b>${s.range}</b></span>`}}},
 scatter:{sl:[["m","Slope",-1,3,.1,.5],["b","y-intercept",0,10,.5,2]],
  draw:(v,t,p)=>{const G=grid(0,12,{ylo:0,xl:p.xl||"x",yl:p.yl||"y"});let g=G.g;p.pts.forEach(([x,y])=>{g+=`<line x1="${G.X(x)}" y1="${G.Y(y)}" x2="${G.X(x)}" y2="${G.Y(v.m*x+v.b)}" stroke="var(--ls-mark)" stroke-width="1.2" opacity=".7"/>`});p.pts.forEach(([x,y])=>g+=dot(G.X(x),G.Y(y),"var(--ls-ref)",5));return g+fline(G,x=>v.m*x+v.b,0,12,"var(--ls-line)",3)},
  read:(v,p)=>{const e=p.pts.reduce((s,[x,y])=>s+Math.abs(y-(v.m*x+v.b)),0)/p.pts.length;return {nums:{m:Math.round(v.m*10)/10,b:v.b,err:Math.round(e*100)/100},html:`<span class="ls-big">ŷ = ${fx(v.m,1)}x + ${fx(v.b,1)}</span><span>Average distance from the points to the line: <b>${fx(e,2)}</b>. Smaller is a better fit.</span>`}}},
 margin:{sl:[["i","Sample size",0,7,1,1]],
  draw:(v,t,p)=>{const n=p.ns[v.i],me=100/Math.sqrt(n),X=x=>20+x/100*260,c=p.est;let g=`<line x1="20" y1="170" x2="280" y2="170" stroke="var(--ls-axis)" stroke-width="1.5"/>`;for(let i=0;i<=100;i+=20)g+=`<line x1="${X(i)}" y1="165" x2="${X(i)}" y2="175" stroke="var(--ls-axis)"/><text x="${X(i)}" y="192" class="ls-tk" text-anchor="middle">${i}%</text>`;
   g+=`<rect x="${X(Math.max(0,c-me))}" y="140" width="${X(Math.min(100,c+me))-X(Math.max(0,c-me))}" height="20" rx="6" fill="var(--ls-line)" opacity=".35"/>`+dot(X(c),150,"var(--ls-line)",7)+`<text x="${X(c)}" y="126" class="ls-lab" text-anchor="middle">${c}% ± ${fx(me,1)}</text>`;return g},
  read:(v,p)=>{const n=p.ns[v.i],me=100/Math.sqrt(n);return {nums:{n,me:Math.round(me*10)/10},html:`<span class="ls-big">n = ${n.toLocaleString("en-US")}</span><span>Margin of error ≈ <b>±${fx(me,1)} points</b>, so the true value is likely between ${fx(p.est-me,1)}% and ${fx(p.est+me,1)}%.</span>`}},
  label:(k,v,p)=>p.ns[v].toLocaleString("en-US")},
 prism:{sl:[["l","Length",1,8,1,4],["w","Width",1,6,1,3],["h","Height",1,6,1,2]],
  draw:(v)=>{const s=20,ox=60,oy=250,dx=.6*s,dy=.45*s;const P=(x,y,z)=>[ox+x*s+z*dx,oy-y*s-z*dy];const pg=pts=>pts.map(q=>q.join(",")).join(" ");
   const a=P(0,0,0),b=P(v.l,0,0),c=P(v.l,v.h,0),d=P(0,v.h,0),e=P(0,v.h,v.w),f=P(v.l,v.h,v.w),g2=P(v.l,0,v.w);
   return `<polygon points="${pg([a,b,c,d])}" fill="var(--ls-line)" fill-opacity=".28" stroke="var(--ls-line)" stroke-width="2"/><polygon points="${pg([d,c,f,e])}" fill="var(--ls-line)" fill-opacity=".14" stroke="var(--ls-line)" stroke-width="2"/><polygon points="${pg([b,g2,f,c])}" fill="var(--ls-line)" fill-opacity=".42" stroke="var(--ls-line)" stroke-width="2"/>
   <text x="${(a[0]+b[0])/2}" y="${a[1]+18}" class="ls-lab" text-anchor="middle">l = ${v.l}</text><text x="${b[0]+dx*v.w/2+12}" y="${b[1]-dy*v.w/2+12}" class="ls-lab">w = ${v.w}</text><text x="${a[0]-8}" y="${(a[1]+d[1])/2}" class="ls-lab" text-anchor="end">h = ${v.h}</text>`},
  read:v=>{const V=v.l*v.w*v.h,SA=2*(v.l*v.w+v.l*v.h+v.w*v.h);return {nums:{V,SA},html:`<span>Volume = l × w × h = ${v.l} × ${v.w} × ${v.h} = <b>${V}</b> cubic units</span><span>Surface area = 2(lw + lh + wh) = <b>${SA}</b> square units</span>`}}},
 angles:{sl:[["a","Angle 1",40,140,5,65]],
  draw:(v)=>{const r=v.a*Math.PI/180,y1=105,y2=205,D=(y2-y1)/Math.tan(r),P1=[150+D/2,y1],P2=[150-D/2,y2],dx=Math.cos(r),dy=-Math.sin(r);
   let g=`<line x1="10" y1="${y1}" x2="290" y2="${y1}" stroke="var(--ls-ink)" stroke-width="2.5"/><line x1="10" y1="${y2}" x2="290" y2="${y2}" stroke="var(--ls-ink)" stroke-width="2.5"/><text x="12" y="${y1-8}" class="ls-tk">line p</text><text x="12" y="${y2-8}" class="ls-tk">line q</text>`;
   g+=`<line x1="${P2[0]-dx*80}" y1="${P2[1]-dy*80}" x2="${P1[0]+dx*80}" y2="${P1[1]+dy*80}" stroke="var(--ls-line)" stroke-width="2.5"/>`;
   const bis=[v.a/2,(v.a+180)/2,180+v.a/2,(v.a+180)/2+180];
   [P1,P2].forEach((P,k)=>bis.forEach((b,i)=>{const t=b*Math.PI/180,x=P[0]+Math.cos(t)*24,y=P[1]-Math.sin(t)*24+4;g+=`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="ls-lab" text-anchor="middle" fill="${i%2?"var(--ls-line)":"var(--ls-ref)"}">${k*4+i+1}</text>`}));
   return g+dot(P1[0],P1[1],"var(--ls-ink)",3)+dot(P2[0],P2[1],"var(--ls-ink)",3)},
  read:v=>({nums:{a:v.a,b:180-v.a},html:`<span><b style="color:var(--ls-ref)">∠1 = ∠3 = ∠5 = ∠7 = ${v.a}°</b></span><span><b style="color:var(--ls-line)">∠2 = ∠4 = ∠6 = ∠8 = ${180-v.a}°</b></span><span>Any angle from the first group plus any angle from the second group = 180°.</span>`})},
 trig:{sl:[["A","Angle A",10,80,5,30],["c","Hypotenuse",4,12,1,10]],
  draw:(v)=>{const r=v.A*Math.PI/180,sc=200/12,a=v.c*Math.sin(r),b=v.c*Math.cos(r),Ax=40,Ay=260,Cx=Ax+b*sc,By=Ay-a*sc;
   return `<polygon points="${Ax},${Ay} ${Cx},${Ay} ${Cx},${By}" fill="var(--ls-line)" fill-opacity=".14" stroke="var(--ls-line)" stroke-width="2.5"/><rect x="${Cx-12}" y="${Ay-12}" width="12" height="12" fill="none" stroke="var(--ls-ink)"/>
   <text x="${Ax-6}" y="${Ay+16}" class="ls-lab">A</text><text x="${Cx+4}" y="${Ay+16}" class="ls-lab">C</text><text x="${Cx+6}" y="${By}" class="ls-lab">B</text>
   <text x="${Math.max(Ax+30,(Ax+Cx)/2)}" y="${Ay+34}" class="ls-lab" text-anchor="middle" fill="var(--ls-ref)">adj ${fx(b,2)}</text><text x="${Cx+8}" y="${(Ay+By)/2}" class="ls-lab" fill="var(--ls-mark)">opp ${fx(a,2)}</text><text x="${(Ax+Cx)/2-14}" y="${(Ay+By)/2-8}" class="ls-lab" text-anchor="end" fill="var(--ls-line)">hyp ${v.c}</text>`},
  read:v=>{const r=v.A*Math.PI/180,R3=x=>Math.round(x*1000)/1000;return {nums:{A:v.A,c:v.c,sin:R3(Math.sin(r)),cos:R3(Math.cos(r)),tan:R3(Math.tan(r)),opp:Math.round(v.c*Math.sin(r)*100)/100,adj:Math.round(v.c*Math.cos(r)*100)/100},html:`<span>sin A = opp/hyp = <b>${fx(Math.sin(r),3)}</b> · cos A = adj/hyp = <b>${fx(Math.cos(r),3)}</b> · tan A = opp/adj = <b>${fx(Math.tan(r),3)}</b></span><span>Angle B = ${90-v.A}°, and sin A = cos B. Change the hypotenuse: the ratios stay the same.</span>`}}},
 sector:{sl:[["r","Radius",1,10,1,6],["d","Central angle (degrees)",30,360,30,90]],
  draw:(v)=>{const R=110,cx=150,cy=150,a=v.d*Math.PI/180,x=cx+R*Math.cos(-a),y=cy+R*Math.sin(-a);const big=v.d>180?1:0;
   return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ls-axis)" stroke-width="2"/>${v.d>=360?`<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--ls-line)" fill-opacity=".25"/>`:`<path d="M${cx} ${cy} L${cx+R} ${cy} A${R} ${R} 0 ${big} 0 ${x} ${y} Z" fill="var(--ls-line)" fill-opacity=".25" stroke="var(--ls-line)" stroke-width="2"/>`}
   <path d="M${cx+R} ${cy} A${R} ${R} 0 ${big} 0 ${x} ${y}" fill="none" stroke="var(--ls-ref)" stroke-width="5"/>${dot(cx,cy,"var(--ls-ink)",4)}<text x="${cx+R/2}" y="${cy+18}" class="ls-lab" text-anchor="middle">r = ${v.r}</text>`},
  read:v=>{const f=v.d/360,arc=2*Math.PI*v.r*f,ar=Math.PI*v.r*v.r*f;const g=gcd(v.d,180);return {nums:{arc:Math.round(arc*100)/100,area:Math.round(ar*100)/100,d:v.d,r:v.r},html:`<span>Fraction of the circle: ${v.d}/360 = <b>${fx(f,3).replace(/0+$/,"").replace(/\.$/,"")}</b> · in radians: <b>${v.d/g===1?"":v.d/g}π${180/g===1?"":"/"+180/g}</b></span><span>Arc length = ${fx(f,3).replace(/0+$/,"").replace(/\.$/,"")} × 2π(${v.r}) ≈ <b>${fx(arc,2)}</b> · Sector area ≈ <b>${fx(ar,2)}</b></span>`}}},
 plane:{sl:[],static:1,
  draw:(v,t,p,st)=>{const G=grid(-6,6);let g=G.g;if(st.pt){const[x,y]=st.pt;g+=`<path d="M${G.X(0)} ${G.Y(0)} H${G.X(x)} V${G.Y(y)}" fill="none" stroke="var(--ls-ref)" stroke-width="2.5" stroke-dasharray="5 4"/>`+dot(G.X(x),G.Y(y))}return g},
  read:(v,p,st)=>({nums:{},html:st.pt?`<span class="ls-big">(${fmt(st.pt[0])}, ${fmt(st.pt[1])})</span><span>${Math.abs(st.pt[0])} ${st.pt[0]<0?"left":"right"}, then ${Math.abs(st.pt[1])} ${st.pt[1]<0?"down":"up"}</span>`:"<span>Tap anywhere on the grid.</span>"}),
  click:(x,y,st)=>{st.pt=[Math.round(x/25-6),Math.round(6-y/25)]}},
 tablebuild:{sl:[],static:1,
  draw:(v,t,p,st)=>{const G=grid(-6,6);let g=G.g;const n=st.n||0;const xs=p.xs.slice(0,n);if(n>=p.xs.length)g+=fline(G,x=>p.m*x+p.b,-6,6,"var(--ls-line)",3,0).replace('stroke-width="3"','stroke-width="3" opacity=".55"');xs.forEach(x=>g+=dot(G.X(x),G.Y(p.m*x+p.b)));return g},
  read:(v,p,st)=>{const n=st.n||0;return {nums:{n},html:`<table class="ls-table"><thead><tr><th>x</th><th>${p.rule}</th><th>y</th></tr></thead><tbody>${p.xs.slice(0,n).map(x=>`<tr><td>${fmt(x)}</td><td>${p.show.replace(/X/g,fmt(x))}</td><td>${fmt(p.m*x+p.b)}</td></tr>`).join("")}</tbody></table>${n<p.xs.length?`<button type="button" class="btn sm" data-act="add">Add x = ${fmt(p.xs[n])}</button>`:"<span><b>The dots line up.</b> That's why it's called a linear equation.</span>"}`}},
  act:(st)=>{st.n=(st.n||0)+1}}
};
function stats(a){const s=[...a].sort((x,y)=>x-y),n=s.length,mean=s.reduce((x,y)=>x+y,0)/n,med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;return {mean,med,range:s[n-1]-s[0]}}
function gcd(a,b){return b?gcd(b,a%b):a}
function eq(m,b){if(m===0)return "y = "+fmt(b);let s="y = "+(m===1?"":m===-1?"−":fmt(m))+"x";if(b>0)s+=" + "+fmt(b);else if(b<0)s+=" − "+fmt(-b);return s}
function mountScene(host,p,done){
  const sc=SCENES[p.scene];const sl=(p.sliders||sc.sl).map(s=>Array.isArray(s)?{id:s[0],label:s[1],min:s[2],max:s[3],step:s[4],value:s[5]}:s);
  const ov=p.start||{};sl.forEach(s=>{if(ov[s.id]!==undefined)s.value=ov[s.id]});
  const st={};let ti=0;const targets=p.targets||[];const uid="s"+Math.random().toString(36).slice(2,7);
  host.innerHTML=`<div class="ls-lab-wrap"><div class="ls-svg"></div><div class="ls-ctl">${sl.map(s=>`<div class="ls-sl"><label for="${uid}${s.id}"><span>${s.label}</span><b class="ls-mono" data-v="${s.id}"></b></label><input type="range" id="${uid}${s.id}" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.value}"></div>`).join("")}<div class="ls-read" aria-live="polite"></div>${targets.length?'<div class="ls-goal"></div>':""}${p.note?`<p class="ls-muted ls-small">${p.note}</p>`:""}</div></div>`;
  const vals=()=>Object.fromEntries(sl.map(s=>[s.id,Number(host.querySelector("#"+uid+s.id).value)]));
  const goal=host.querySelector(".ls-goal");let won=false;
  function draw(){const v=vals(),t=targets[ti]&&targets[ti].set&&!targets[ti].hideTarget?targets[ti].set:null;
    host.querySelector(".ls-svg").innerHTML=svgWrap(sc.draw(v,t,p,st),p.alt);
    sl.forEach(s=>{host.querySelector(`[data-v="${s.id}"]`).textContent=sc.label?sc.label(s.id,v[s.id],p):fmt(v[s.id])});
    const r=sc.read(v,p,st);host.querySelector(".ls-read").innerHTML=r.html;
    const ab=host.querySelector('[data-act="add"]');if(ab)ab.onclick=()=>{sc.act(st);draw();if(st.n>=p.xs.length&&done&&!won){won=true;done()}};
    if(!goal){if(sc.static&&done&&p.scene==="plane"&&st.pt&&!won){won=true;done()}return}
    if(won)return;const T=targets[ti];const hit=T.set?Object.entries(T.set).every(([k,x])=>Math.abs(v[k]-x)<1e-9):Object.entries(T.want).every(([k,x])=>Math.abs(r.nums[k]-x)<(T.tol||1e-9));
    if(hit){ti++;if(ti>=targets.length){won=true;goal.className="ls-goal won";goal.innerHTML=`<b>✓ ${targets.length>1?"All challenges done.":"Challenge done."}</b><span>${p.done||""}</span>`;done&&done()}
      else{goal.className="ls-goal won";goal.innerHTML=`<b>✓ Done!</b><span>Next: ${targets[ti].txt}</span>`;setTimeout(()=>{goal.className="ls-goal";showGoal();draw()},1300)}}
    else showGoal()}
  function showGoal(){if(goal&&!won)goal.innerHTML=`<b>Challenge ${ti+1} of ${targets.length}</b><span>${targets[ti].txt}</span>`}
  sl.forEach(s=>host.querySelector("#"+uid+s.id).addEventListener("input",draw));
  if(sc.click){const svgBox=host.querySelector(".ls-svg");svgBox.style.cursor="crosshair";svgBox.addEventListener("click",e=>{const R=svgBox.querySelector("svg").getBoundingClientRect();sc.click((e.clientX-R.left)/R.width*300,(e.clientY-R.top)/R.height*300,st);draw()})}
  draw();
  if(!targets.length&&!sc.static&&done){done()}
}

/* ---------- 4. worked example ---------- */
let weI=0;const weList=document.getElementById("lsWeSteps"),weBtn=document.getElementById("lsWeNext");
weBtn.onclick=()=>{const s=L.worked.steps[weI];if(!s)return;const li=document.createElement("li");li.innerHTML=`<div><b>${s[0]}</b><span>${s[1]}</span></div>`;weList.appendChild(li);
  if(s[2]==="reveal"&&worked.choices){document.getElementById("lsWeCh").classList.remove("covered");document.getElementById("lsWe"+worked.answer).classList.add("ok")}
  if(s[2]==="eliminate"&&worked.choices)worked.choices.forEach((_,i)=>{if(i!==worked.answer)document.getElementById("lsWe"+i).classList.add("out")});
  weI++;if(weI>=L.worked.steps.length){weBtn.textContent="All steps shown";weBtn.disabled=true;unlock(3)}else weBtn.textContent=`Show step ${weI+1}`};

/* ---------- 5. your turn ---------- */
const ytEl=document.getElementById("lsYT");let ytDone=0;
yt.forEach((y,n)=>{const d=document.createElement("div");d.className="ls-yt";ytEl.appendChild(d);const fin=()=>{ytDone++;if(ytDone===yt.length)unlock(4)};
  const head=`<p class="eyebrow">Part ${n+1} of ${yt.length}</p>${y.passage?`<div class="ls-passage">${blank(y.passage)}</div>`:""}${y.stem?`<div class="ls-stem">${y.stem}</div>`:""}`;
  if(y.type==="fill"){d.innerHTML=head+y.rows.map((r,i)=>`<div class="ls-fill" data-r="${i}" ${i?"hidden":""}><div class="ls-row">${r.pre}<input class="ls-in" inputmode="decimal" aria-label="${r.label||"Your answer"}">${r.post||""}<button class="btn sm" type="button">Check</button></div><div class="ls-fbx" aria-live="polite"></div></div>`).join("")+`<div class="ls-fb ok" data-done hidden><b>✓ ${y.done||"Done."}</b></div>`;
    y.rows.forEach((r,i)=>{const box=d.querySelector(`[data-r="${i}"]`),inp=box.querySelector("input"),btn=box.querySelector("button"),fb=box.querySelector(".ls-fbx");
      const chk=()=>{if(sprRight(r.answer,inp.value)){box.classList.add("done");inp.disabled=btn.disabled=true;fb.innerHTML=`<div class="ls-fb ok"><b>✓ ${r.ok}</b></div>`;const nx=d.querySelector(`[data-r="${i+1}"]`);if(nx){nx.hidden=false;nx.querySelector("input").focus()}else{d.querySelector("[data-done]").hidden=false;fin()}}
        else fb.innerHTML=`<div class="ls-fb bad"><b>✗ Not quite.</b>${r.hint}</div>`};btn.onclick=chk;inp.addEventListener("keydown",e=>{if(e.key==="Enter")chk()})})}
  else if(y.type==="twostep"){d.innerHTML=head+`<p><b>Step 1.</b> ${y.prompt}</p><div class="ls-moves ls-rel">${shuffle([...y.options.keys()]).map(i=>`<button type="button" class="ls-move" data-i="${i}">${y.options[i]}</button>`).join("")}</div><div class="ls-fbx1" aria-live="polite"></div><div class="ls-stage2" hidden><p><b>Step 2.</b> ${y.prompt2||"Now choose the answer."}</p><div class="ls-q2"></div></div>`;
    d.querySelectorAll(".ls-rel .ls-move").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,fb=d.querySelector(".ls-fbx1");if(i===y.answer){d.querySelectorAll(".ls-rel .ls-move").forEach(x=>x.disabled=true);b.classList.add("okm");fb.innerHTML=`<div class="ls-fb ok"><b>✓ Yes.</b>${y.okWhy}</div>`;d.querySelector(".ls-stage2").hidden=false;instantQ(d.querySelector(".ls-q2"),y.q,fin)}
      else{b.classList.add("bad");fb.innerHTML=`<div class="ls-fb bad"><b>✗ Look again.</b>${(y.wrongWhy&&y.wrongWhy[i])||"Is that really what's happening here?"}</div>`}})}
  else if(y.type==="mc"){d.innerHTML=head+'<div class="ls-q2"></div>';instantQ(d.querySelector(".ls-q2"),y.q,fin)}
  else if(y.type==="balance"){d.innerHTML=head+'<div class="ls-b2"></div>';mountBalance(d.querySelector(".ls-b2"),y,fin)}
  else if(y.type==="explore"){d.innerHTML=head+'<div class="ls-b2"></div>';mountExplore(d.querySelector(".ls-b2"),y,fin)}
});

/* ---------- 6. quick checks ---------- */
const qcEl=document.getElementById("lsQC");let qcDone=0;
checks.forEach((q,i)=>{const d=document.createElement("div");d.className="ls-qc";qcEl.appendChild(d);instantQ(d,{...q,stem:`<span class="eyebrow">Check ${i+1} of ${checks.length}</span><br>`+q.stem},()=>{qcDone++;if(qcDone===checks.length)unlock(5)})});

/* ---------- 7. drill ---------- */
const dc=document.getElementById("lsDrill");let dAns,dCur,dStart,dTick;const nSpr=drill.filter(q=>!q.choices).length;
function drillIntro(){dc.innerHTML=`<p class="ls-why">${drill.length} questions, mixed difficulty, no hints. Answer in any order, then press Finish.${nSpr?` ${nSpr} of them ask you to type the answer, like on the real test.`:""}</p>
  <div class="ls-tiers"><div><b>10 / 10 · Gold</b><span class="ls-muted">Comes back for review less often.</span></div><div><b>8 or 9 · Mastered</b><span class="ls-muted">Misses come back in your warm-up.</span></div><div><b>7 or less · Not yet</b><span class="ls-muted">Review, then retake.</span></div></div>
  <div class="ls-row"><button class="btn" id="lsDGo" type="button">Start drill</button><span class="ls-muted">About ${L.drillMinutes||10} minutes · no time limit</span></div>`;document.getElementById("lsDGo").onclick=startDrill}
function startDrill(){if(dAns)rekeyDrill();dAns=Array(drill.length).fill(null);dCur=0;dStart=Date.now();clearInterval(dTick);dTick=setInterval(()=>{const t=document.getElementById("lsDTime");if(t){const s=Math.floor((Date.now()-dStart)/1000);t.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}},1000);renderDrill()}
const answered=i=>dAns[i]!==null&&dAns[i]!=="";
function renderDrill(){const q=drill[dCur];
  dc.innerHTML=`<div class="ls-row ls-between"><div class="ls-dnav" id="lsDNav"></div><span class="ls-timer">⏱ <span id="lsDTime">0:00</span></span></div>
   <div class="ls-q"><div class="ls-row"><span class="eyebrow">Question ${dCur+1} of ${drill.length}</span><span class="ls-tag">${q.lvl}</span></div>${q.passage?`<div class="ls-passage">${blank(q.passage)}</div>`:""}<div class="ls-stem">${q.stem}</div><div id="lsDA"></div></div>
   <div class="ls-row ls-between"><button class="btn ghost sm" id="lsDPrev" type="button" ${dCur?"":"disabled"}>Previous</button><div class="ls-row"><button class="btn ghost sm" id="lsDNext" type="button" ${dCur<drill.length-1?"":"disabled"}>Next</button><button class="btn sm" id="lsDFin" type="button">Finish drill</button></div></div><div id="lsDWarn"></div>`;
  const nav=document.getElementById("lsDNav");drill.forEach((_,i)=>{const b=document.createElement("button");b.type="button";b.textContent=i+1;b.className=(answered(i)?"ans ":"")+(i===dCur?"cur":"");b.setAttribute("aria-label","Question "+(i+1)+(answered(i)?", answered":""));if(i===dCur)b.setAttribute("aria-current","step");b.onclick=()=>{dCur=i;renderDrill();document.getElementById("lsDNav").children[dCur].focus()};nav.appendChild(b)});
  const A=document.getElementById("lsDA");
  if(!q.choices){A.innerHTML=`<div class="ls-row"><input class="ls-in" id="lsDIn" inputmode="decimal" placeholder="Your answer" aria-label="Your answer" ><span class="ls-muted ls-small">Negatives, decimals and fractions like −2/5 are fine.</span></div>`;const inp=document.getElementById("lsDIn");inp.value=dAns[dCur]??"";inp.oninput=()=>{dAns[dCur]=inp.value.trim();nav.children[dCur].classList.toggle("ans",!!inp.value.trim())}}
  else{A.innerHTML='<div class="ls-choices"></div>';const box=A.firstChild;q.choices.forEach((c,i)=>{const b=document.createElement("button");b.type="button";b.className="ls-choice"+(dAns[dCur]===i?" sel":"");b.setAttribute("aria-pressed",dAns[dCur]===i?"true":"false");b.innerHTML=`<span class="ls-let">${LET[i]}</span><span class="ls-txt">${c}</span>`;b.onclick=()=>{dAns[dCur]=i;box.querySelectorAll(".ls-choice").forEach(x=>{x.classList.remove("sel");x.setAttribute("aria-pressed","false")});b.classList.add("sel");b.setAttribute("aria-pressed","true");nav.children[dCur].classList.add("ans")};box.appendChild(b)})}
  const refocus=id=>{const e=document.getElementById(id);(e&&!e.disabled?e:document.getElementById("lsDNav").children[dCur]).focus()};document.getElementById("lsDPrev").onclick=()=>{dCur--;renderDrill();refocus("lsDPrev")};document.getElementById("lsDNext").onclick=()=>{dCur++;renderDrill();refocus("lsDNext")};
  document.getElementById("lsDFin").onclick=()=>{const blank=dAns.filter((a,i)=>!answered(i)).length,w=document.getElementById("lsDWarn");
    if(blank&&!w.dataset.ok){w.dataset.ok=1;w.innerHTML=`<div class="ls-fb"><b>${blank} question${blank>1?"s are":" is"} blank.</b>Blank answers count as wrong. Press Finish again to submit anyway.</div>`;return}finishDrill()}}
function isRight(q,a){if(a===null||a==="")return false;return q.choices?a===q.answer:sprRight(q.answer,a)}
function finishDrill(){clearInterval(dTick);const res=drill.map((q,i)=>isRight(q,dAns[i])),score=res.filter(Boolean).length,n=drill.length,secs=Math.floor((Date.now()-dStart)/1000);
  const tier=score===n?"gold":score>=n-2?"green":"notyet",tierName={gold:"Gold",green:"Mastered",notyet:"Not yet"}[tier];
  const best=store.get(KEY+"-best",null);if(!best||score>best.score)store.set(KEY+"-best",{score,tier});
  store.set(KEY+"-last",{at:Date.now(),score,tier});{const d=new Date(),day=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"),days=store.get("days",[]);if(!days.includes(day)){days.push(day);store.set("days",days.slice(-400))}}
  const missed=[...new Set(drill.filter((_,i)=>!res[i]).map(q=>q.skill))];
  const msg={gold:"Perfect score. This skill turns gold on your mastery map.",green:`Skill mastered. Look over the ${n-score===1?"question":"questions"} you missed below.`,notyet:"Not yet, and that's fine. Read the explanations below, then retake the drill. The answer choices will be in a new order."}[tier];
  dc.innerHTML=`<div class="ls-result"><div class="ls-medal ${tier}"><span>${score}/${n}</span><small>${tierName}</small></div><div><h3>${tierName}</h3><p>${msg}</p><p class="ls-muted ls-small">Time: ${Math.floor(secs/60)} min ${secs%60} s${missed.length?" · Review: "+missed.join(", "):""}</p></div></div>
    <div class="ls-row">${tier!=="gold"?'<button class="btn ghost" id="lsDRe" type="button">Retake drill</button>':""}</div><p class="eyebrow">Review every question</p><div class="ls-review" id="lsRev"></div>`;
  const rev=document.getElementById("lsRev");drill.forEach((q,i)=>{const a=dAns[i];const your=!answered(i)?"Blank":q.choices?LET[a]:String(a).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);const right=q.choices?LET[q.answer]:[].concat(q.answer)[0];
    rev.insertAdjacentHTML("beforeend",`<div class="ls-ritem"><div class="ls-row"><b>${res[i]?"✓":"✗"} Q${i+1}</b><span class="ls-tag">${q.skill}</span><span class="ls-tag">${q.lvl}</span><span class="ls-muted ls-small ls-push">You: ${your} · Answer: ${right}</span></div>${q.passage?`<div class="ls-passage">${blank(q.passage)}</div>`:""}<div>${q.stem}</div>${q.choices?`<ol class="ls-olist">${q.choices.map((c,j)=>`<li class="${j===q.answer?"ok":j===a?"bad":""}">${LET[j]}. ${c}</li>`).join("")}</ol>`:""}<div class="ls-exp">${q.exp}</div></div>`)});
  const re=document.getElementById("lsDRe");if(re)re.onclick=startDrill;unlock(6);renderMap();scrollTop()}

/* ---------- 8. takeaway ---------- */
function renderMap(){document.getElementById("lsMap").innerHTML=area.skills.map(([slug,nm])=>{const b=store.get(slug+"-best",null),s=b?b.tier:null;
  return `<a class="ls-mrow ${s==="gold"?"gold":s==="green"?"green":""}" href="/lessons/${slug}.html"><span class="ls-sq"></span><span>${nm}</span><span class="ls-st">${s==="gold"?"Gold":s==="green"?"Mastered":s==="notyet"?"In progress":slug===KEY?"This lesson":"Not started"}</span></a>`}).join("")}
function renderSheet(){const s=store.get("sheet",[]);document.getElementById("lsSheet").innerHTML=s.length?s.map(x=>`<div>${x}</div>`).join(""):'<span class="ls-muted">Nothing saved yet. Takeaways you save from each lesson collect here.</span>'}
const TAKE=L.sheet||L.takeaway;
document.getElementById("lsSave").onclick=()=>{const s=store.get("sheet",[]);if(!s.includes(TAKE)){s.push(TAKE);store.set("sheet",s)}document.getElementById("lsSaveMsg").textContent="Saved.";renderSheet()};
const hook2=clone(hook);placeKey(hook2,(hook.answer+1+Math.floor(Math.random()*(hook.choices.length-1)))%hook.choices.length);
instantQ(document.getElementById("lsHook2"),hook2);renderMap();renderSheet();

/* ---------- stepper ---------- */
const steps=[...document.querySelectorAll(".ls-step")],rail=document.getElementById("lsRail"),nextBtn=document.getElementById("lsNextBtn"),backBtn=document.getElementById("lsBackBtn"),title=document.getElementById("lsStepTitle");
let maxOpen=Math.min(7,Number(store.get(KEY+"-open",0))||0);function unlock(i){unlocked.add(i);const nb=document.getElementById("lsNextBtn");if(i===cur&&nb)nb.disabled=false}
function scrollTop(){const r=document.querySelector(".ls-rail");if(r&&r.getBoundingClientRect().top<0)r.scrollIntoView({behavior:"smooth"})}
function go(i){cur=i;maxOpen=Math.max(maxOpen,i);store.set(KEY+"-open",maxOpen);steps.forEach((s,j)=>s.hidden=j!==i);title.textContent=TITLES[i];
  rail.innerHTML="";STEPS.forEach((n,j)=>{const b=document.createElement("button");b.type="button";b.className=(j<=maxOpen&&j!==i?"done":"")+(j===i?" on":"");b.disabled=j>maxOpen;b.innerHTML=`<span class="ls-rb"></span><span class="ls-rl">${j+1}. ${n}</span>`;b.setAttribute("aria-label",`Step ${j+1}: ${n}`);if(j===i)b.setAttribute("aria-current","step");b.onclick=()=>go(j);rail.appendChild(b)});
  backBtn.disabled=i===0;nextBtn.hidden=i===steps.length-1;nextBtn.disabled=!(unlocked.has(i)||i<maxOpen);nextBtn.textContent=i===6?"Continue to takeaway":"Next";
  if(i===6&&!dc.innerHTML)drillIntro();scrollTop()}
nextBtn.onclick=()=>go(cur+1);backBtn.onclick=()=>go(cur-1);
const dlg=document.getElementById("lsDlg");
document.getElementById("lsGloss").onclick=()=>{try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}};
document.getElementById("lsDlgClose").onclick=()=>dlg.close?dlg.close():dlg.removeAttribute("open");
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
initBasics();initPractice();bRender();go(0);
window.__lesson={drill,checks,hook,cards,yt,worked,plan,MCQ,drillMC,go,unlock};
})();
