/* SAT chapter pages (/study/chapters/<slug>/). Draws window.CHAPTER into <main id="app">.
   tools/build-pages.js prerenders the result so the full text is in the HTML for search engines.
   Styles: assets/lesson.css (shared question parts, ls-) + assets/chapter.css (ch-).
   Self-check choices are reshuffled on every visit: no letter above 35% of the set, no letter 3 times in a row. */
(function(){
"use strict";
const C=window.CHAPTER, app=document.getElementById("app");
if(!C||!app||document.body.dataset.page!=="chapter") return;
const LET="ABCD", KEY="sat-ch-"+C.slug;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const load=()=>{ try{ return JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ return {}; } };
const save=o=>{ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} };
let state=load();
const shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

/* Pick where each right answer lands so keys are balanced, then order the other choices randomly. */
function balancedOrders(qs){
  const mc=qs.filter(q=>q.choices), n=mc.length, cap=Math.max(1,Math.ceil(n*0.35));
  for(let t=0;t<200;t++){
    const pos=mc.map(()=>Math.floor(Math.random()*4)), cnt=[0,0,0,0]; pos.forEach(p=>cnt[p]++);
    if(cnt.some(c=>c>cap)) continue;
    if(pos.some((p,i)=>i>1&&p===pos[i-1]&&p===pos[i-2])) continue;
    let k=0; return qs.map(q=>{ if(!q.choices) return null; const p=pos[k++], rest=shuffle(q.choices.map((_,i)=>i).filter(i=>i!==q.answer)); rest.splice(p,0,q.answer); return rest; });
  }
  return qs.map(q=>q.choices?q.choices.map((_,i)=>i):null);
}

/* ---------- page ---------- */
const lessonHref=C.lesson?`/lessons/${C.lesson}.html`:"";
const nLabs=C.sections.filter(s=>s.lab).length;
function head(){
  return `<nav class="crumbs" aria-label="Breadcrumb"><a href="/study/">Study</a> › <a href="${C.area.path}">${C.area.name}</a> › ${esc(C.h1)}</nav>
  <header class="ch-head stack" style="gap:10px">
    <span class="eyebrow">${C.unit}</span>
    <h1>${C.h1}</h1>
    <p class="lead">${C.intro}</p>
    <div class="ch-meta"><span class="chip">${C.minutes} min read</span>${nLabs?`<span class="chip">${nLabs} interactive lab${nLabs>1?"s":""}</span>`:""}<span class="chip">${C.check.length} practice questions</span>${lessonHref?`<a class="ch-quick" href="${lessonHref}">Quick lesson instead →</a>`:""}</div>
  </header>
  <aside class="inshort" aria-label="In short"><b>In short</b><ul>${C.inShort.map(x=>`<li>${x}</li>`).join("")}</ul></aside>
  <div class="ch-keys">${C.keys.map((k,i)=>`<div class="ch-key k${i+1}"><span class="ch-key-t">${k.t}</span><b>${k.big}</b><p>${k.d}</p></div>`).join("")}</div>
  <nav class="ch-toc" aria-label="In this chapter"><span class="ch-toc-h">In this chapter</span>${C.sections.map((s,i)=>`<a href="#${s.id}"><i>${i+1}</i>${s.title}</a>`).join("")}<a href="#check"><i>${C.sections.length+1}</i>Check yourself</a></nav>`;
}
function section(s,i){
  return `<section class="ch-sec" id="${s.id}" aria-labelledby="${s.id}-h">
    <div class="ch-sec-top"><span class="ch-num">${String(i+1).padStart(2,"0")}</span><h2 id="${s.id}-h">${s.title}</h2></div>
    <p class="ch-short">${s.short}</p>
    <div class="prose ch-body">${s.body}</div>
    ${s.lab?labShell(s.lab,s.id):""}
    ${s.trap?`<div class="ch-trap"><b>${s.trap.title}</b>${s.trap.html}</div>`:""}
    ${s.worked?workedHTML(s.worked,s.id):""}
    ${s.more?`<details class="faq ch-more"><summary><span>Go deeper</span></summary><div class="prose">${s.more}</div></details>`:""}
  </section>`;
}
function labShell(l,id){
  const tabs=l.sets?`<div class="ch-tabs" role="tablist" aria-label="${l.title} examples">${l.sets.map((t,i)=>`<button type="button" role="tab" aria-selected="${i?"false":"true"}" data-tab="${i}">${t.name}</button>`).join("")}</div>`:"";
  const presets=l.presets?`<div class="ch-tabs" aria-label="Presets">${l.presets.map((p,i)=>`<button type="button" data-preset="${i}">${p[0]}</button>`).join("")}</div>`:"";
  return `<div class="panel nb ch-lab" data-lab="${l.type}" data-sec="${id}"><div class="ch-lab-top"><span class="ch-lab-k">Lab</span><h3>${l.title}</h3></div><p class="ch-lab-intro">${l.intro}</p>${tabs}${presets}<div class="ch-lab-body"></div></div>`;
}
function workedHTML(w,id){
  return `<div class="panel nb ch-worked" data-worked="${id}"><h3>${w.title}</h3><p class="ch-stem">${w.stem}</p>
    <ol class="ch-steps">${w.steps.map((s,i)=>`<li class="${i?"later":""}"><b>${s[0]}</b> ${s[1]}</li>`).join("")}</ol>
    <div class="row ch-wbtns"><button class="btn" type="button" data-wnext>Show next step</button><button class="btn ghost" type="button" data-wall>Show all</button></div></div>`;
}
function checkShell(){
  return `<section class="ch-sec" id="check" aria-labelledby="check-h">
    <div class="ch-sec-top"><span class="ch-num">${String(C.sections.length+1).padStart(2,"0")}</span><h2 id="check-h">Check yourself</h2></div>
    <p class="ch-short">${C.check.length} SAT-style questions, from easy to hard. Answer one at a time; your score is saved on this device.</p>
    <div class="panel nb ch-quiz"><div class="ch-qbar"><div class="ls-dots" aria-hidden="true"></div><span class="ch-score" aria-live="polite"></span></div><div class="ch-q"></div><div class="row ch-qnav"><button class="btn ghost" type="button" data-qprev>Back</button><button class="btn" type="button" data-qnext>Next question</button></div></div>
  </section>`;
}
function foot(){
  return `<section class="panel nb ch-end"><h2 class="h3">The whole chapter in two sentences</h2><p>${C.takeaway}</p>
    <div class="row">${C.next?`<a class="btn" href="/study/chapters/${C.next[0]}/">Next: ${C.next[1]} →</a>`:""}${lessonHref?`<a class="btn${C.next?" ghost":""}" href="${lessonHref}">Practise with the quick lesson</a>`:""}<a class="btn ghost" href="${C.area.path}">Back to ${C.area.name}</a><a class="btn ghost" href="/study/chapters/">All chapters</a></div></section>`;
}
app.innerHTML=`<article class="ch stack">${head()}${C.sections.map(section).join("")}${checkShell()}${foot()}</article>`;

/* ---------- labs ---------- */
const LABS={
  balance(el,l){
    let set=0, st=0, hist=[];
    const body=el.querySelector(".ch-lab-body");
    function draw(tilt,msg,cls){
      const S=l.sets[set].stages[st];
      body.innerHTML=`<div class="ch-scale ${tilt?"tip-"+tilt:""}"><div class="ch-beam"><div class="ls-pan">${S.L}</div><span class="ls-eq">${tilt?"≠":"="}</span><div class="ls-pan">${S.R}</div></div><div class="ch-post" aria-hidden="true"></div></div>
        ${S.moves?`<div class="ls-moves">${shuffle(S.moves.map((_,i)=>i)).map(i=>`<button type="button" class="ls-move" data-m="${i}">${S.moves[i][0]}</button>`).join("")}</div>`:""}
        <div class="ls-fb ${cls||""}" aria-live="polite">${msg||(S.done?`<b>Solved.</b> ${S.done}`:"Pick a move.")}</div>
        ${hist.length?`<div class="ls-hist">${hist.map(h=>`<span>${h}</span>`).join("")}</div>`:""}
        ${S.done&&set<l.sets.length-1?`<button class="btn ghost ch-small" type="button" data-nextset>Try the next equation →</button>`:""}`;
    }
    function reset(i){ set=i; st=0; hist=[]; const S=l.sets[set].stages[0]; hist.push(`${S.L} = ${S.R}`); draw(); }
    el.addEventListener("click",ev=>{
      const t=ev.target.closest("[data-tab],[data-m],[data-nextset]"); if(!t) return;
      if(t.dataset.tab!==undefined){ tabSel(el,+t.dataset.tab); reset(+t.dataset.tab); return; }
      if(t.hasAttribute("data-nextset")){ tabSel(el,set+1); reset(set+1); return; }
      const m=l.sets[set].stages[st].moves[+t.dataset.m];
      if(m[1]){ st++; const S=l.sets[set].stages[st]; hist.push(`${S.L} = ${S.R}`); draw(0,`<b>✓</b> ${m[4]}${S.done?` <b>Solved.</b> ${S.done}`:""}`,"ok"); }
      else{ const S=l.sets[set].stages[st]; const keep={L:S.L,R:S.R}; S.L=m[2]; S.R=m[3]; const tip=/ only$/.test(m[0]); draw(tip?"l":0,`<b>${tip?"✗ Tipped.":"Not the best move."}</b> ${m[4]}`,tip?"bad":"warn"); S.L=keep.L; S.R=keep.R;
        el.querySelectorAll(".ls-move").forEach(b=>{ if(+b.dataset.m===+t.dataset.m) b.classList.add("bad"); }); }
    });
    reset(0);
  },
  steps(el,l){
    let set=0, i=0; const body=el.querySelector(".ch-lab-body");
    function draw(){
      const S=l.sets[set].steps;
      body.innerHTML=`<ol class="ch-eqs">${S.slice(0,i+1).map((s,k)=>`<li class="${k===i?"on":""}"><span class="ch-eq">${s[0]}</span><span class="ch-why">${s[1]}</span></li>`).join("")}</ol>
      <div class="row ch-stepnav"><button class="btn ghost" type="button" data-prev ${i?"":"disabled"}>Back</button><span class="note">Step ${i+1} of ${S.length}</span><button class="btn" type="button" data-next ${i<S.length-1?"":"disabled"}>Next step</button></div>`;
    }
    el.addEventListener("click",ev=>{ const t=ev.target.closest("[data-tab],[data-prev],[data-next]"); if(!t) return;
      if(t.dataset.tab!==undefined){ tabSel(el,+t.dataset.tab); set=+t.dataset.tab; i=0; }
      else if(t.hasAttribute("data-prev")) i=Math.max(0,i-1); else i=Math.min(l.sets[set].steps.length-1,i+1);
      draw(); });
    draw();
  },
  slider(el,l){
    const body=el.querySelector(".ch-lab-body"), [m2,b2]=l.right;
    body.innerHTML=`<div class="ch-slgrid"><div class="ch-sliders">
      <label>a (x-coefficient) <b data-av></b><input type="range" min="${l.a[0]}" max="${l.a[1]}" step="1" data-a></label>
      <label>c (number on the left) <b data-cv></b><input type="range" min="${l.c[0]}" max="${l.c[1]}" step="1" data-c></label>
      <p class="ch-live"><span class="ch-eq" data-eq></span></p><p class="ch-verdict" data-v aria-live="polite"></p></div>
      <div class="ch-graph" data-g></div></div>`;
    const A=body.querySelector("[data-a]"), Cc=body.querySelector("[data-c]");
    function fmt(a,c){ const ax=a===0?"":a===1?"x":a===-1?"−x":`${a<0?"−":""}${Math.abs(a)}x`; const cc=c===0?"":`${ax?(c<0?" − ":" + "):(c<0?"−":"")}${Math.abs(c)}`; return (ax+cc)||"0"; }
    function draw(){
      const a=+A.value, c=+Cc.value; body.querySelector("[data-av]").textContent=a<0?"−"+(-a):a; body.querySelector("[data-cv]").textContent=c<0?"−"+(-c):c;
      body.querySelector("[data-eq]").textContent=`${fmt(a,c)} = 3x − 2`;
      let v, pt=null;
      if(a!==m2){ const x=(b2-c)/(a-m2); pt=[x,m2*x+b2]; v=`<b>One solution:</b> x = ${Number.isInteger(x)?x:x.toFixed(2)}. The x-coefficients differ (${a} and 3), so the lines cross once.`; }
      else if(c!==b2) v=`<b>No solution.</b> Same x-coefficient, different numbers (${c} and −2): the lines are parallel.`;
      else v=`<b>Infinitely many solutions.</b> Both sides are identical: one line on top of the other.`;
      body.querySelector("[data-v]").innerHTML=v;
      body.querySelector("[data-g]").innerHTML=plot({x:[-6,6],y:[-12,12],lines:[[a,c],[m2,b2]],pt,same:a===m2&&c===b2,alt:`Graph of y = ${fmt(a,c)} and y = 3x − 2`});
    }
    A.value=1; Cc.value=4; A.oninput=Cc.oninput=draw;
    el.addEventListener("click",ev=>{ const t=ev.target.closest("[data-preset]"); if(!t) return; const p=l.presets[+t.dataset.preset]; A.value=p[1]; Cc.value=p[2]; draw(); });
    draw();
  },
  compare(el,l){
    let set=0, mode="hand"; const body=el.querySelector(".ch-lab-body");
    function draw(){
      const S=l.sets[set];
      body.innerHTML=`<p class="ch-live"><span class="ch-eq">${S.eq}</span></p>
      <div class="ch-seg" role="group" aria-label="Method"><button type="button" data-mode="hand" aria-pressed="${mode==="hand"}">By hand</button><button type="button" data-mode="desmos" aria-pressed="${mode==="desmos"}">With Desmos</button></div>
      ${mode==="hand"?`<ol class="ch-eqs">${S.hand.map(h=>`<li><span class="ch-eq">${h}</span></li>`).join("")}</ol>`
        :`<div class="ch-slgrid"><div><p class="note">Type these two lines:</p><ol class="ch-eqs">${S.desmos.map(d=>`<li><span class="ch-eq">${d}</span></li>`).join("")}</ol><p class="note">Click the crossing point: (${S.cross[0]}, ${S.cross[1]}). The answer is the x-value, <b>${S.cross[0]}</b>.</p></div><div class="ch-graph">${plot({x:S.view.slice(0,2),y:S.view.slice(2),lines:[S.fl,S.fr],pt:S.cross,alt:`Graphs of ${S.desmos.join(" and ")} crossing at x = ${S.cross[0]}`})}</div></div>`}
      <p class="ls-fb">${S.verdict}</p>`;
    }
    el.addEventListener("click",ev=>{ const t=ev.target.closest("[data-tab],[data-mode]"); if(!t) return;
      if(t.dataset.tab!==undefined){ tabSel(el,+t.dataset.tab); set=+t.dataset.tab; mode="hand"; } else mode=t.dataset.mode; draw(); });
    draw();
  }
};
function tabSel(el,i){ el.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-selected",+b.dataset.tab===i?"true":"false")); }

/* Small SVG graph of straight lines y = m x + b. */
function plot(o){
  const W=320,H=240,p=24, X=x=>p+(x-o.x[0])/(o.x[1]-o.x[0])*(W-2*p), Y=y=>H-p-(y-o.y[0])/(o.y[1]-o.y[0])*(H-2*p);
  const sx=niceStep(o.x[1]-o.x[0]), sy=niceStep(o.y[1]-o.y[0]); let g="";
  for(let x=Math.ceil(o.x[0]/sx)*sx;x<=o.x[1];x+=sx) g+=`<line x1="${X(x)}" x2="${X(x)}" y1="${p}" y2="${H-p}" class="gl"/>`+(x?`<text x="${X(x)}" y="${Math.min(H-p,Math.max(p,Y(0)))+13}" class="gt" text-anchor="middle">${x}</text>`:"");
  for(let y=Math.ceil(o.y[0]/sy)*sy;y<=o.y[1];y+=sy) g+=`<line y1="${Y(y)}" y2="${Y(y)}" x1="${p}" x2="${W-p}" class="gl"/>`+(y?`<text x="${Math.min(W-p,Math.max(p,X(0)))-4}" y="${Y(y)+4}" class="gt" text-anchor="end">${y}</text>`:"");
  if(o.y[0]<=0&&o.y[1]>=0) g+=`<line x1="${p}" x2="${W-p}" y1="${Y(0)}" y2="${Y(0)}" class="ax"/>`;
  if(o.x[0]<=0&&o.x[1]>=0) g+=`<line y1="${p}" y2="${H-p}" x1="${X(0)}" x2="${X(0)}" class="ax"/>`;
  const id="c"+Math.random().toString(36).slice(2,7);
  o.lines.forEach(([m,b],i)=>{ g+=`<line x1="${X(o.x[0])}" y1="${Y(m*o.x[0]+b)}" x2="${X(o.x[1])}" y2="${Y(m*o.x[1]+b)}" class="fn f${i}${o.same&&i?" dash":""}" clip-path="url(#${id})"/>`; });
  if(o.pt&&o.pt[0]>=o.x[0]&&o.pt[0]<=o.x[1]&&o.pt[1]>=o.y[0]&&o.pt[1]<=o.y[1]) g+=`<circle cx="${X(o.pt[0])}" cy="${Y(o.pt[1])}" r="5" class="poi"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="ch-svg" role="img" aria-label="${o.alt}"><defs><clipPath id="${id}"><rect x="${p}" y="${p}" width="${W-2*p}" height="${H-2*p}"/></clipPath></defs>${g}</svg>`;
}
function niceStep(r){ return r<=12?(r<=8?1:2):r<=30?4:r<=60?10:20; }

app.querySelectorAll(".ch-lab").forEach(el=>{ const s=C.sections.find(x=>x.id===el.dataset.sec); LABS[s.lab.type](el,s.lab); });

/* ---------- worked examples ---------- */
app.addEventListener("click",ev=>{
  const b=ev.target.closest("[data-wnext],[data-wall]"); if(!b) return; const w=b.closest(".ch-worked"), later=[...w.querySelectorAll(".ch-steps li.later")];
  if(b.hasAttribute("data-wall")) later.forEach(li=>li.classList.remove("later")); else if(later[0]) later[0].classList.remove("later");
  if(!w.querySelector(".ch-steps li.later")) w.querySelectorAll("[data-wnext],[data-wall]").forEach(x=>x.disabled=true);
});

/* ---------- self-check ---------- */
const Q=C.check, orders=balancedOrders(Q); let cur=0; const got=state.got||{};
const quiz=app.querySelector(".ch-quiz"), qEl=quiz.querySelector(".ch-q"), dots=quiz.querySelector(".ls-dots"), score=quiz.querySelector(".ch-score");
function bar(){
  dots.innerHTML=Q.map((_,i)=>`<span class="${i===cur?"on":got[i]!==undefined?"done":""}"></span>`).join("");
  const n=Object.keys(got).length, r=Object.values(got).filter(Boolean).length;
  score.textContent=n?`${r} of ${n} right${n===Q.length?` · best ${state.best||r}/${Q.length}`:""}`:`Question ${cur+1} of ${Q.length}`;
  quiz.querySelector("[data-qprev]").disabled=cur===0;
  const nx=quiz.querySelector("[data-qnext]"); nx.textContent=cur===Q.length-1?"Start again":"Next question";
}
function record(ok){
  got[cur]=ok; state.got=got;
  if(Object.keys(got).length===Q.length){ const r=Object.values(got).filter(Boolean).length; state.best=Math.max(state.best||0,r); }
  save(state); bar();
}
function drawQ(){
  const q=Q[cur]; let html=`<p class="ch-lvl"><span class="ls-tag">${q.lvl}</span></p>${q.passage?`<div class="ls-passage">${q.passage}</div>`:""}<div class="ls-stem">${q.stem}</div>`;
  if(q.choices) html+=`<div class="ls-choices">${orders[cur].map((ci,k)=>`<button type="button" class="ls-choice" data-ci="${ci}"><span class="ls-let">${LET[k]}</span><span class="ls-txt">${q.choices[ci]}</span></button>`).join("")}</div>`;
  else html+=`<form class="ch-num-in"><label>Your answer <input inputmode="decimal" autocomplete="off" aria-label="Your answer"></label><button class="btn" type="submit">Check</button></form>`;
  qEl.innerHTML=html+`<div class="ch-fb" aria-live="polite"></div>`;
  const fb=qEl.querySelector(".ch-fb");
  if(q.choices) qEl.querySelectorAll(".ls-choice").forEach(b=>b.onclick=()=>{
    const ci=+b.dataset.ci, ok=ci===q.answer;
    qEl.querySelectorAll(".ls-choice").forEach(x=>{ x.disabled=true; if(+x.dataset.ci===q.answer) x.classList.add("ok"); });
    if(!ok) b.classList.add("bad");
    fb.innerHTML=`<div class="ls-fb ${ok?"ok":"bad"}"><b>${ok?"✓ Right.":"✗ Not quite."}</b> ${q.why[ci]}${ok?"":` <br><b>Right answer:</b> ${q.why[q.answer]}`}</div>`;
    record(ok);
  });
  else qEl.querySelector("form").onsubmit=e=>{ e.preventDefault(); const inp=qEl.querySelector("input"), v=inp.value.trim().replace("−","-");
    if(!v) return; const val=v.includes("/")?v.split("/").reduce((a,b)=>+a/+b):+v, ok=Math.abs(val-q.num)<1e-9;
    inp.disabled=true; qEl.querySelector("form button").disabled=true;
    fb.innerHTML=`<div class="ls-fb ${ok?"ok":"bad"}"><b>${ok?"✓ Right.":"✗ The answer is "+q.num+"."}</b> ${q.exp}</div>`; record(ok); };
  bar();
}
quiz.querySelector("[data-qprev]").onclick=()=>{ if(cur>0){ cur--; drawQ(); } };
quiz.querySelector("[data-qnext]").onclick=()=>{ if(cur<Q.length-1) cur++; else{ cur=0; for(const k in got) delete got[k]; state.got={}; save(state); } drawQ(); };
drawQ();
})();
