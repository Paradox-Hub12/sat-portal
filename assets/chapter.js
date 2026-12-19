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
const labsOf=s=>(s.lab?[s.lab]:[]).concat(s.labs||[]);
const nLabs=C.sections.reduce((n,s)=>n+labsOf(s).length,0);
function head(){
  return `<nav class="crumbs" aria-label="Breadcrumb"><a href="/study/">Study</a> › ${/Basics/.test(C.unit||"")?`<a href="/study/chapters/">Chapters</a>`:`<a href="${C.area.path}">${C.area.name}</a>`} › ${esc(C.h1)}</nav>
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
    ${labsOf(s).map((l,k)=>labShell(l,s.id,k)).join("")}
    ${s.trap?`<div class="ch-trap"><b>${s.trap.title}</b>${s.trap.html}</div>`:""}
    ${s.worked?workedHTML(s.worked,s.id):""}
    ${s.more?`<details class="faq ch-more"><summary><span>Go deeper</span></summary><div class="prose">${s.more}</div></details>`:""}
  </section>`;
}
function labShell(l,id,k){
  const tabs=(l.sets||l.views)?`<div class="ch-tabs" role="tablist" aria-label="${l.title} examples">${(l.sets||l.views).map((t,i)=>`<button type="button" role="tab" aria-selected="${i?"false":"true"}" data-tab="${i}">${t.name}</button>`).join("")}</div>`:"";
  const presets=l.presets?`<div class="ch-tabs" aria-label="Presets">${l.presets.map((p,i)=>`<button type="button" data-preset="${i}">${p[0]}</button>`).join("")}</div>`:"";
  return `<div class="panel nb ch-lab" data-lab="${l.type}" data-sec="${id}" data-li="${k||0}"><div class="ch-lab-top"><span class="ch-lab-k">Lab</span><h3>${l.title}</h3></div><p class="ch-lab-intro">${l.intro}</p>${tabs}${presets}<div class="ch-lab-body"></div></div>`;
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
  },
  /* ---------- generic labs, driven by data in src/chapters/<slug>.js ---------- */
  /* explore: sliders and presets feed short formulas; the lab shows live readouts, a note, and a graph or figure.
     Formulas and templates are strings from our own chapter files, run with Math and the helpers in H. */
  explore(el,l){
    const body=el.querySelector(".ch-lab-body"), P=l.params||[], T=l.toggles||[];
    const calc=l.calc?ev(`${l.calc}`):null, read=(l.read||[]).map(r=>Array.isArray(r)?[r[0],tpl(r[1])]:["",tpl(r)]), note=l.note?tpl(l.note):null, svg=l.svg?tpl(l.svg.t):null;
    body.innerHTML=`<div class="${l.graph||l.svg?"ch-slgrid":""}"><div class="ch-sliders">
      ${P.map(p=>`<label>${p.label} <b data-pv="${p.k}"></b><input type="range" min="${p.min}" max="${p.max}" step="${p.step||1}" data-p="${p.k}"></label>`).join("")}
      ${T.length?`<div class="ch-seg ch-wrapseg" role="group" aria-label="Show">${T.map(t=>`<button type="button" data-tog="${t.k}" aria-pressed="${t.v?"true":"false"}">${t.label}</button>`).join("")}</div>`:""}
      <div class="ch-read" data-r aria-live="polite"></div></div>${l.graph||l.svg?`<div data-g></div>`:""}</div>`;
    const V=Object.assign({},l.init||{}); P.forEach(p=>V[p.k]=p.v); T.forEach(t=>V[t.k]=!!t.v);
    const inp=k=>body.querySelector(`[data-p="${k}"]`);
    function draw(){
      P.forEach(p=>{ V[p.k]=+inp(p.k).value; body.querySelector(`[data-pv="${p.k}"]`).textContent=p.show?tpl(p.show)(V):H.fmt(V[p.k])+(p.unit||""); });
      const W=Object.assign({},V, calc?calc(V)||{}:{});
      body.querySelector("[data-r]").innerHTML=read.map(([c,f])=>`<span class="${c}">${f(W)}</span>`).join("")+(note?`<p>${note(W)}</p>`:"");
      if(l.graph) body.querySelector("[data-g]").innerHTML=gplot(l.graph,W,l.title);
      if(svg) body.querySelector("[data-g]").innerHTML=`<svg viewBox="0 0 ${l.svg.w||320} ${l.svg.h||240}" class="ch-svg ch-geo" role="img" aria-label="${esc(l.svg.alt||l.title)}">${svg(W)}</svg>`;
    }
    P.forEach(p=>{ const i=inp(p.k); i.value=p.v; i.oninput=draw; });
    el.addEventListener("click",e=>{ const t=e.target.closest("[data-preset],[data-tog]"); if(!t||t.closest(".ch-lab")!==el) return;
      if(t.dataset.tog!==undefined){ const k=t.dataset.tog; V[k]=!V[k]; t.setAttribute("aria-pressed",V[k]); }
      else { const pr=l.presets[+t.dataset.preset][1]; Object.keys(pr).forEach(k=>{ if(inp(k)) inp(k).value=pr[k]; else V[k]=pr[k]; }); el.querySelectorAll("[data-preset]").forEach(b=>b.setAttribute("aria-selected",b===t?"true":"false")); body.querySelectorAll("[data-tog]").forEach(b=>b.setAttribute("aria-pressed",V[b.dataset.tog]?"true":"false")); }
      draw(); });
    draw();
  },
  /* views: tabs that swap short panels. A panel may hold <button data-reveal> followed by <div class="ch-hide">. */
  views(el,l){
    const body=el.querySelector(".ch-lab-body"); let i=0;
    function draw(){ body.innerHTML=`<div class="prose ch-view">${l.views[i].html}</div>`; }
    el.addEventListener("click",e=>{ const t=e.target.closest("[data-tab],[data-reveal]"); if(!t||t.closest(".ch-lab")!==el) return;
      if(t.dataset.tab!==undefined){ i=+t.dataset.tab; tabSel(el,i); draw(); }
      else { const h=t.nextElementSibling; if(h) h.classList.add("show"); t.remove(); } });
    draw();
  },
  /* choices: a short question; every choice explains itself when tapped. */
  choices(el,l){
    const body=el.querySelector(".ch-lab-body"); let set=0;
    function draw(){ const S=l.sets[set];
      const gate=S.gate?`<div class="ch-gate"><p class="ch-gq"><b>First:</b> ${S.gate.q}</p><div class="ch-tabs">${S.gate.opts.map((o,k)=>`<button type="button" data-g="${k}">${o[0]}</button>`).join("")}</div><div class="ls-fb" data-gfb></div></div>`:"";
      body.innerHTML=`<div class="ch-stem">${S.stem}</div>${gate}<div class="ch-after"${S.gate?" hidden":""}>${S.ask?`<p class="ch-gq">${S.ask}</p>`:""}<div class="ls-choices">${shuffle(S.choices.map((_,k)=>k)).map((k,n)=>`<button type="button" class="ls-choice" data-c="${k}"><span class="ls-let">${LET[n]}</span><span class="ls-txt">${S.choices[k][0]}</span></button>`).join("")}</div><div class="ls-fb" data-cfb aria-live="polite">Tap a choice to see why it works or fails.</div></div>`; }
    el.addEventListener("click",e=>{ const t=e.target.closest("[data-tab],[data-c],[data-g]"); if(!t||t.closest(".ch-lab")!==el) return;
      if(t.dataset.tab!==undefined){ set=+t.dataset.tab; tabSel(el,set); draw(); return; }
      if(t.dataset.g!==undefined){ const o=l.sets[set].gate.opts[+t.dataset.g], fb=body.querySelector("[data-gfb]"); t.classList.add(o[1]?"right":"wrong"); fb.className="ls-fb "+(o[1]?"ok":"bad"); fb.innerHTML=`<b>${o[1]?"✓ Yes.":"✗ Not quite."}</b> ${o[2]}`; body.querySelector(".ch-gate .ch-tabs").classList.add("ch-bins"); body.querySelector(".ch-after").hidden=false; return; }
      const c=l.sets[set].choices[+t.dataset.c], fb=body.querySelector("[data-cfb]");
      t.classList.add(c[1]?"ok":"bad"); fb.className="ls-fb "+(c[1]?"ok":"bad"); fb.innerHTML=`<b>${c[1]?"✓ Right.":"✗ Trap."}</b> ${c[2]}`; });
    draw();
  },
  /* sort: one card at a time; tap the bin it belongs in. */
  sort(el,l){
    const body=el.querySelector(".ch-lab-body"); let order=shuffle(l.items.map((_,i)=>i)), i=0, right=0, done=false;
    function draw(){
      if(i>=order.length){ body.innerHTML=`<p class="ls-fb ok"><b>${right} of ${order.length} on the first try.</b> ${l.end||""}</p><button class="btn ghost ch-small" type="button" data-again>Sort again</button>`; return; }
      const it=l.items[order[i]];
      body.innerHTML=`<div class="ch-card"><span class="note">Card ${i+1} of ${order.length}</span><div class="ch-cardt">${it[0]}</div></div>
        <div class="ch-tabs ch-bins">${l.bins.map((b,k)=>`<button type="button" data-bin="${k}">${b}</button>`).join("")}</div><div class="ls-fb" aria-live="polite">${l.ask||"Which group does it belong to?"}</div>`;
      done=false; tried=false;
    }
    let tried=false;
    el.addEventListener("click",e=>{ const t=e.target.closest("[data-bin],[data-next],[data-again]"); if(!t||t.closest(".ch-lab")!==el) return;
      if(t.hasAttribute("data-again")){ order=shuffle(order); i=0; right=0; draw(); return; }
      if(t.hasAttribute("data-next")){ i++; draw(); return; }
      if(done) return; const it=l.items[order[i]], fb=body.querySelector(".ls-fb"), ok=+t.dataset.bin===it[1];
      if(ok){ if(!tried) right++; done=true; t.classList.add("right"); fb.className="ls-fb ok"; fb.innerHTML=`<b>✓ ${l.bins[it[1]]}.</b> ${it[2]} <button class="btn ch-small" type="button" data-next>Next card →</button>`; }
      else { tried=true; t.classList.add("wrong"); t.disabled=true; fb.className="ls-fb bad"; fb.innerHTML=`<b>✗ Not ${l.bins[+t.dataset.bin]}.</b> Look again and try another group.`; }
    });
    draw();
  },
  /* tap: tap parts of a sentence or passage. Parts are [text, label, hit]; hits are what the question asks for. */
  tap(el,l){
    const body=el.querySelector(".ch-lab-body"); let set=0, found=0, show=false;
    function draw(){ const S=l.sets[set]; found=0; show=false;
      body.innerHTML=`<p class="ch-stem">${S.ask}</p><div class="ch-tapbox">${S.parts.map((p,k)=>p[1]||p[2]?`<span role="button" tabindex="0" class="ch-part" data-pt="${k}">${p[0]}<em class="ch-tag">${p[1]||""}</em></span>`:`<span>${p[0]}</span>`).join("")}</div>
        <div class="row" style="gap:8px"><button class="btn ghost ch-small" type="button" data-roles>${l.rolesBtn||"Show every label"}</button></div><div class="ls-fb" aria-live="polite">Tap a highlighted part of the text.</div>`; }
    el.addEventListener("click",e=>{ const t=e.target.closest("[data-tab],[data-pt],[data-roles]"); if(!t||t.closest(".ch-lab")!==el) return;
      if(t.dataset.tab!==undefined){ set=+t.dataset.tab; tabSel(el,set); draw(); return; }
      const S=l.sets[set], fb=body.querySelector(".ls-fb");
      if(t.hasAttribute("data-roles")){ show=!show; body.querySelector(".ch-tapbox").classList.toggle("roles",show); return; }
      const p=S.parts[+t.dataset.pt]; t.classList.add("seen", p[2]?"right":"wrong");
      if(p[2]&&!t.dataset.got){ t.dataset.got=1; found++; }
      const total=S.parts.filter(x=>x[2]).length;
      fb.className="ls-fb "+(p[2]?"ok":"bad"); fb.innerHTML=`<b>${p[2]?"✓":"✗"} ${p[1]||""}</b> ${p[3]||""}${p[2]&&found===total?` <b>All found.</b> ${S.done||""}`:""}`; });
    el.addEventListener("keydown",e=>{ if((e.key==="Enter"||e.key===" ")&&e.target.matches(".ch-part")){ e.preventDefault(); e.target.click(); } });
    draw();
  },
  /* ---------- geometry labs (triangles chapter) ---------- */
  anglesum(el,l){
    const body=el.querySelector(".ch-lab-body");
    body.innerHTML=`<div class="ch-slgrid"><div class="ch-sliders">
      <label>∠B <b data-bv></b><input type="range" min="15" max="120" step="1" data-b></label>
      <label>∠C <b data-cv></b><input type="range" min="15" max="120" step="1" data-c></label>
      <div class="ch-seg" role="group" aria-label="Show">${["Parallel line","Exterior angle"].map((t,i)=>`<button type="button" data-show="${i}" aria-pressed="true">${t}</button>`).join("")}</div>
      <div class="ch-read" data-r aria-live="polite"></div></div><div data-g></div></div>`;
    const B=body.querySelector("[data-b]"), Cc=body.querySelector("[data-c]"), show=[true,true];
    function draw(){
      let b=+B.value, c=+Cc.value; if(b+c>165){ c=165-b; Cc.value=c; } const a=180-b-c;
      body.querySelector("[data-bv]").textContent=b+"°"; body.querySelector("[data-cv]").textContent=c+"°";
      const PB=[0,0], PC=[10,0], tb=Math.tan(b*Math.PI/180), tc=Math.tan(c*Math.PI/180);
      let x; if(b===90) x=0; else if(c===90) x=10; else x=10*tc/(tb+tc); const y=b===90?10*tc:x*tb; const PA=[x,y];
      const pts=[PB,PC,PA], xs=pts.map(p=>p[0]).concat([PC[0]+4]), ys=pts.map(p=>p[1]);
      const minx=Math.min(...xs,-1), maxx=Math.max(...xs,11), maxy=Math.max(...ys);
      const sc=Math.min(260/(maxx-minx),170/Math.max(maxy,1)), X=p=>30+(p[0]-minx)*sc, Y=p=>205-p[1]*sc;
      const P=p=>`${X(p).toFixed(1)},${Y(p).toFixed(1)}`;
      const arc=(v,a1,a2,r,cls)=>{ let d=((a2-a1)%(2*Math.PI)+2*Math.PI)%(2*Math.PI); if(d>Math.PI){ const t=a1; a1=a2; a2=t; d=2*Math.PI-d; } const s=[X(v)+r*Math.cos(a1),Y(v)-r*Math.sin(a1)], e=[X(v)+r*Math.cos(a1+d),Y(v)-r*Math.sin(a1+d)]; return `<path d="M ${s[0].toFixed(1)},${s[1].toFixed(1)} A ${r} ${r} 0 0 0 ${e[0].toFixed(1)},${e[1].toFixed(1)}" class="${cls}" fill="none"/>`; };
      const ang=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0]);
      let g=`<polygon points="${P(PB)} ${P(PC)} ${P(PA)}" class="ch-tri"/>`;
      g+=arc(PB,0,ang(PB,PA),22,"ch-a1")+arc(PC,ang(PC,PA),Math.PI,22,"ch-a2")+arc(PA,ang(PA,PC),ang(PA,PB),18,"ch-a0");
      if(show[0]){ const L=[PA[0]-6,PA[1]], R=[PA[0]+6,PA[1]]; g+=`<line x1="${X(L)}" y1="${Y(L)}" x2="${X(R)}" y2="${Y(R)}" class="ch-aux"/>`+arc(PA,Math.PI,ang(PA,PB)+0,14,"ch-a1")+arc(PA,ang(PA,PC),0,14,"ch-a2"); }
      if(show[1]){ const E=[PC[0]+4,0]; g+=`<line x1="${X(PC)}" y1="${Y(PC)}" x2="${X(E)}" y2="${Y(E)}" class="ch-aux"/>`+arc(PC,0,ang(PC,PA),30,"ch-a3"); }
      g+=`<text x="${X(PA)-4}" y="${Y(PA)-8}" class="ch-lbl">A</text><text x="${X(PB)-14}" y="${Y(PB)+14}" class="ch-lbl">B</text><text x="${X(PC)+2}" y="${Y(PC)+16}" class="ch-lbl">C</text>`;
      body.querySelector("[data-g]").innerHTML=`<svg viewBox="0 0 320 225" class="ch-svg ch-geo" role="img" aria-label="Triangle with angles A ${a}°, B ${b}°, C ${c}°">${g}</svg>`;
      body.querySelector("[data-r]").innerHTML=`<span class="k0">∠A = ${a}°</span><span class="k1">∠B = ${b}°</span><span class="k2">∠C = ${c}°</span><span class="k3">Exterior at C = ${180-c}°</span>
        <p>Inside: ${a} + ${b} + ${c} = <b>180</b>.${show[0]?" The dashed line through A is parallel to BC: the two small angles at A copy ∠B and ∠C, and with ∠A they make a straight line.":""}${show[1]?` Exterior at C: ${180-c}° = ∠A + ∠B = ${a} + ${b}.`:""}</p>`;
    }
    B.value=55; Cc.value=63; B.oninput=Cc.oninput=draw;
    el.addEventListener("click",ev=>{ const t=ev.target.closest("[data-preset],[data-show]"); if(!t) return;
      if(t.dataset.show!==undefined){ const i=+t.dataset.show; show[i]=!show[i]; t.setAttribute("aria-pressed",show[i]); }
      else { const p=l.presets[+t.dataset.preset]; B.value=p[1]; Cc.value=p[2]; } draw(); });
    draw();
  },
  isosceles(el,l){
    const body=el.querySelector(".ch-lab-body"); let mode=0;
    body.innerHTML=`<div class="ch-seg" role="group" aria-label="Mode">${["Top angle","Base angle","The 40° trap"].map((t,i)=>`<button type="button" data-mode="${i}" aria-pressed="${i?"false":"true"}">${t}</button>`).join("")}</div>
      <div class="ch-slgrid"><div class="ch-sliders"><label data-lab>Top angle <b data-v></b><input type="range" min="20" max="150" step="2" data-s></label><div class="ch-read" data-r aria-live="polite"></div></div><div data-g></div></div>`;
    const S=body.querySelector("[data-s]");
    function tri(base,ox,w,lab){ // base angle in degrees; returns svg
      const h=Math.min(w/2*Math.tan(base*Math.PI/180),165), A=[ox,195], C=[ox+w,195], Bp=[ox+w/2,195-h];
      const tick=(p,q)=>{ const m=[(p[0]+q[0])/2,(p[1]+q[1])/2], d=Math.hypot(q[0]-p[0],q[1]-p[1]), n=[-(q[1]-p[1])/d*6,(q[0]-p[0])/d*6]; return `<line x1="${(m[0]-n[0]).toFixed(1)}" y1="${(m[1]-n[1]).toFixed(1)}" x2="${(m[0]+n[0]).toFixed(1)}" y2="${(m[1]+n[1]).toFixed(1)}" class="ch-tick"/>`; };
      const top=180-2*base;
      return `<polygon points="${A} ${C} ${Bp[0]},${Bp[1].toFixed(1)}" class="ch-tri"/>${tick(A,Bp)}${tick(C,Bp)}
        <text x="${A[0]-4}" y="${A[1]+15}" class="ch-lbl k1">${+base.toFixed(1)}°</text><text x="${C[0]-26}" y="${C[1]+15}" class="ch-lbl k1">${+base.toFixed(1)}°</text>
        <text x="${Bp[0]-12}" y="${Math.max(Bp[1]+26,Bp[1]+20)}" class="ch-lbl k0">${+top.toFixed(1)}°</text>${lab?`<text x="${ox+w/2-40}" y="232" class="ch-lbl">${lab}</text>`:""}`;
    }
    function draw(){
      const v=+S.value; let svg, txt;
      body.querySelector("[data-lab]").style.display=mode===2?"none":"";
      if(mode===0){ body.querySelector("[data-lab]").firstChild.textContent="Top angle "; const base=(180-v)/2; svg=tri(base,60,200); body.querySelector("[data-v]").textContent=v+"°";
        txt=`<span class="k0">Top = ${v}°</span><span class="k1">Each base = ${+base.toFixed(1)}°</span><p>Base = (180 − ${v}) ÷ 2 = ${+base.toFixed(1)}. Check: ${v} + ${+base.toFixed(1)} + ${+base.toFixed(1)} = 180.</p>`; }
      else if(mode===1){ body.querySelector("[data-lab]").firstChild.textContent="Base angle "; const base=v/2+10, top=180-2*base; svg=tri(base,60,200); body.querySelector("[data-v]").textContent=base+"°";
        txt=`<span class="k1">Each base = ${base}°</span><span class="k0">Top = ${top}°</span><p>Top = 180 − 2 × ${base} = ${top}. ${base===60?"All three angles are 60°: equilateral.":base===45?"The top angle is exactly 90°: a right isosceles triangle.":base>45?"The top angle is acute.":"The top angle is obtuse."}</p>`; }
      else { svg=tri(70,10,140,"40° on top")+tri(40,170,140,"40° at the base");
        txt=`<p>\"An isosceles triangle has a 40° angle\" fits <b>two</b> triangles: 40°, 70°, 70° or 40°, 40°, 100°. If the question doesn't say which angle is 40°, check both, or look for a clue (\"the vertex angle\", \"an obtuse triangle\").</p>`; }
      body.querySelector("[data-g]").innerHTML=`<svg viewBox="0 0 320 240" class="ch-svg ch-geo" role="img" aria-label="Isosceles triangle with tick marks on the two equal sides">${svg}</svg>`;
      body.querySelector("[data-r]").innerHTML=txt;
    }
    S.value=40; S.oninput=draw;
    el.addEventListener("click",ev=>{ const t=ev.target.closest("[data-mode]"); if(!t) return; mode=+t.dataset.mode; body.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.mode===mode)); S.value=mode===1?100:40; draw(); });
    draw();
  },
  congruence(el,l){
    const body=el.querySelector(".ch-lab-body"); let cur=0, alt=false;
    const K=["SSS","SAS","ASA","AAS","HL","SSA","AAA"];
    const info={SSS:["yes","All three pairs of sides match. Three lengths can only close into one triangle, so the angles are fixed too."],
      SAS:["yes","Two sides and the angle between them. The angle fixes how far apart the free ends are, so the third side is forced."],
      ASA:["yes","Two angles and the side between them. The two angles fix the directions from each end, and the rays meet at one point."],
      AAS:["yes","Two angles and a side that isn't between them. Two angles force the third (180°), so this becomes ASA."],
      HL:["yes","Right triangles only: the hypotenuse and one leg. Pythagoras fixes the other leg, so it works like SSS."],
      SSA:["no","Two sides and an angle that isn't between them. The side across from the angle can swing to two places: tap \"Swing\" to see the second triangle."],
      AAA:["sim","All three angles match, but the size doesn't. This proves the triangles similar, not congruent. Drag the scale."]};
    body.innerHTML=`<div class="ch-tabs" role="tablist" aria-label="Criterion">${K.map((k,i)=>`<button type="button" role="tab" data-k="${i}" aria-selected="${i?"false":"true"}">${k}</button>`).join("")}</div>
      <div data-g></div><label class="ch-sliders" data-kk style="display:none">Scale of the second triangle <b data-kv></b><input type="range" min="0.6" max="1.4" step="0.05" value="1.3" data-scale></label>
      <button type="button" class="btn ghost ch-small" data-swing style="display:none">Swing the side</button><div class="ch-read" data-r aria-live="polite"></div>`;
    const tri0=[[20,180],[130,180],[85,90]], right0=[[20,180],[130,180],[130,95]];
    function shape(base,ox,s){ return base.map(p=>[ox+(p[0]-20)*s,180-(180-p[1])*s]); }
    function parts(k){ // sides: 0=AB,1=BC,2=CA ; angles at 0,1,2
      return {SSS:{s:[0,1,2],a:[]},SAS:{s:[0,2],a:[0]},ASA:{s:[0],a:[0,1]},AAS:{s:[1],a:[0,1]},HL:{s:[1,2],a:[],r:1},SSA:{s:[0,2],a:[1]},AAA:{s:[],a:[0,1,2]}}[k]; }
    function draw(){
      const k=K[cur], pr=parts(k), [v,txt]=info[k], sc=k==="AAA"?+body.querySelector("[data-scale]").value:1;
      let g=""; const base=k==="HL"?right0:tri0;
      const one=(pts,lb,ssa)=>{ let h=`<polygon points="${pts.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" ")}" class="ch-tri"/>`;
        pr.s.forEach(i=>{ const p=pts[i], q=pts[(i+1)%3]; h+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" class="ch-hi"/>`; });
        pr.a.forEach(i=>{ const p=pts[i], q=pts[(i+1)%3], r=pts[(i+2)%3], a1=Math.atan2(-(q[1]-p[1]),q[0]-p[0]), a2=Math.atan2(-(r[1]-p[1]),r[0]-p[0]); let lo=Math.min(a1,a2), hi=Math.max(a1,a2); if(hi-lo>Math.PI){ const t=lo; lo=hi; hi=t+2*Math.PI; }
          const R=16, s=[p[0]+R*Math.cos(lo),p[1]-R*Math.sin(lo)], e=[p[0]+R*Math.cos(hi),p[1]-R*Math.sin(hi)]; h+=`<path d="M ${s[0].toFixed(1)},${s[1].toFixed(1)} A ${R} ${R} 0 0 0 ${e[0].toFixed(1)},${e[1].toFixed(1)}" class="ch-hia" fill="none"/>`; });
        if(pr.r){ const p=pts[1]; h+=`<polyline points="${p[0]-10},${p[1]} ${p[0]-10},${p[1]-10} ${p[0]},${p[1]-10}" class="ch-aux"/>`; }
        h+=lb.map((t,i)=>`<text x="${pts[i][0]+(i===0?-12:i===1?4:-4)}" y="${pts[i][1]+(i===2?-6:14)}" class="ch-lbl">${t}</text>`).join(""); return h; };
      if(k==="SSA"){ // B at left, ray along base; A above; two places for C
        const Bv=[30,185], Av=[120,85], L=118, dy=185-85, dx=Math.sqrt(L*L-dy*dy), C1=[120+dx,185], C2=[120-dx,185];
        g+=`<line x1="30" y1="185" x2="300" y2="185" class="ch-aux"/><line x1="${Av[0]}" y1="${Av[1]}" x2="${(alt?C1:C2)[0].toFixed(1)}" y2="185" class="ch-aux"/>`;
        const Cn=alt?C2:C1;
        g+=`<polygon points="${Bv} ${Av} ${Cn}" class="ch-tri"/><line x1="${Av[0]}" y1="${Av[1]}" x2="${Cn[0]}" y2="${Cn[1]}" class="ch-hi"/><line x1="${Bv[0]}" y1="${Bv[1]}" x2="${Av[0]}" y2="${Av[1]}" class="ch-hi"/>`;
        g+=`<path d="M ${Bv[0]+20},185 A 20 20 0 0 0 ${(Bv[0]+20*Math.cos(Math.atan2(100,90))).toFixed(1)},${(185-20*Math.sin(Math.atan2(100,90))).toFixed(1)}" class="ch-hia" fill="none"/>`;
        g+=`<circle cx="${C1[0].toFixed(1)}" cy="185" r="4" class="${alt?"ch-ghost":"ch-dot"}"/><circle cx="${C2[0].toFixed(1)}" cy="185" r="4" class="${alt?"ch-dot":"ch-ghost"}"/>`;
        g+=`<text x="16" y="200" class="ch-lbl">B</text><text x="116" y="76" class="ch-lbl">A</text><text x="${C1[0]-4}" y="202" class="ch-lbl">C₁</text><text x="${C2[0]-4}" y="202" class="ch-lbl">C₂</text>`;
      } else { g+=one(shape(base,24,1),["A","B","C"])+one(shape(base,178,sc),["D","E","F"]); }
      body.querySelector("[data-g]").innerHTML=`<svg viewBox="0 0 340 215" class="ch-svg ch-geo" role="img" aria-label="${k}: the given parts are highlighted">${g}</svg>`;
      body.querySelector("[data-kk]").style.display=k==="AAA"?"":"none"; body.querySelector("[data-kv]").textContent=sc.toFixed(2)+"×";
      body.querySelector("[data-swing]").style.display=k==="SSA"?"":"none";
      body.querySelector("[data-r]").innerHTML=`<span class="${v==="yes"?"ok":v==="no"?"bad":"k2"}">${v==="yes"?"Proves congruence":v==="no"?"Does not prove congruence":"Similar only"}</span><p>${txt}</p>`;
    }
    body.querySelector("[data-scale]").oninput=draw;
    el.addEventListener("click",ev=>{ const t=ev.target.closest("[data-k],[data-swing]"); if(!t) return;
      if(t.hasAttribute("data-swing")) alt=!alt; else { cur=+t.dataset.k; alt=false; body.querySelectorAll("[data-k]").forEach(b=>b.setAttribute("aria-selected",+b.dataset.k===cur)); } draw(); });
    draw();
  },
  similar(el,l){
    const body=el.querySelector(".ch-lab-body"); let mode=0;
    body.innerHTML=`<div class="ch-seg" role="group" aria-label="Setup">${["Nested","Bowtie"].map((t,i)=>`<button type="button" data-mode="${i}" aria-pressed="${i?"false":"true"}">${t}</button>`).join("")}</div>
      <div class="ch-slgrid"><div class="ch-sliders" data-sl></div><div data-g></div></div><div class="ch-read" data-r aria-live="polite"></div>`;
    const vals=[[4,8,5],[6,9,8]];
    const labs=[["AD (top piece)","DB (lower piece)","DE (short base)"],["AX","XD","AB"]];
    function sliders(){ body.querySelector("[data-sl]").innerHTML=labs[mode].map((t,i)=>`<label>${t} <b>${vals[mode][i]}</b><input type="range" min="1" max="12" step="1" value="${vals[mode][i]}" data-i="${i}"></label>`).join("");
      body.querySelectorAll("[data-i]").forEach(r=>r.oninput=()=>{ vals[mode][+r.dataset.i]=+r.value; r.previousElementSibling.textContent=r.value; draw(); }); }
    const f=n=>+n.toFixed(2), gcd=(a,b)=>b?gcd(b,a%b):a;
    function draw(){
      const [p,q,s]=vals[mode]; let g, txt;
      if(mode===0){ const AB=p+q, k=p/AB, BC=s/k, wrong=s*q/p, A=[160,20], B=[40,195], C=[280,195], D=[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k], E=[A[0]+(C[0]-A[0])*k,D[1]];
        g=`<polygon points="${A} ${B} ${C}" class="ch-tri"/><line x1="${D[0]}" y1="${D[1]}" x2="${E[0]}" y2="${E[1]}" class="ch-hi"/><line x1="${B[0]}" y1="${B[1]}" x2="${C[0]}" y2="${C[1]}" class="ch-hi2"/>
          <text x="155" y="14" class="ch-lbl">A</text><text x="26" y="208" class="ch-lbl">B</text><text x="284" y="208" class="ch-lbl">C</text><text x="${D[0]-16}" y="${D[1]+4}" class="ch-lbl">D</text><text x="${E[0]+6}" y="${E[1]+4}" class="ch-lbl">E</text>
          <text x="${(A[0]+D[0])/2-22}" y="${(A[1]+D[1])/2}" class="ch-lbl k0">${p}</text><text x="${(D[0]+B[0])/2-20}" y="${(D[1]+B[1])/2}" class="ch-lbl k1">${q}</text><text x="155" y="${D[1]-5}" class="ch-lbl k0">${s}</text><text x="140" y="190" class="ch-lbl k2">BC = ${f(BC)}</text>`;
        const g1=gcd(p,AB); txt=`<span class="k0">Scale k = AD/AB = ${p}/${AB}${g1>1?` = ${p/g1}/${AB/g1}`:""}</span><span class="k2">BC = ${s} ÷ k = ${f(BC)}</span><span>Area ratio = ${p/g1}² : ${AB/g1}² = ${(p/g1)**2} : ${(AB/g1)**2}</span>
          <p class="ch-warn"><b>Trap:</b> using the piece DB instead of the whole side gives ${p}/${q} = ${s}/BC, so BC = ${f(wrong)}. That's wrong: the big triangle's side is AB = ${p} + ${q} = ${AB}.</p>`; }
      else { const r=q/p, CD=s*r, al=0.65, X0=[0,0], A0=[-p*Math.cos(al),p*Math.sin(al)], B0=[A0[0]+s,A0[1]], C0=[-(B0[0])*r,-(B0[1])*r], D0=[-A0[0]*r,-A0[1]*r];
        const P0=[A0,B0,C0,D0,X0], mnx=Math.min(...P0.map(z=>z[0])), mxx=Math.max(...P0.map(z=>z[0])), mny=Math.min(...P0.map(z=>z[1])), mxy=Math.max(...P0.map(z=>z[1]));
        const sc=Math.min(250/(mxx-mnx||1),165/(mxy-mny||1)), T=z=>[+(35+(z[0]-mnx)*sc).toFixed(1),+(195-(z[1]-mny)*sc).toFixed(1)];
        const [A,Bx,Cc,Dd,X]=P0.map(T);
        g=`<line x1="${A[0]}" y1="${A[1]}" x2="${Dd[0]}" y2="${Dd[1]}" class="ch-tri"/><line x1="${Bx[0]}" y1="${Bx[1]}" x2="${Cc[0]}" y2="${Cc[1]}" class="ch-tri"/><line x1="${A[0]}" y1="${A[1]}" x2="${Bx[0]}" y2="${Bx[1]}" class="ch-hi"/><line x1="${Cc[0]}" y1="${Cc[1]}" x2="${Dd[0]}" y2="${Dd[1]}" class="ch-hi2"/>
          <text x="${A[0]-14}" y="${A[1]-4}" class="ch-lbl">A</text><text x="${Bx[0]+4}" y="${Bx[1]-4}" class="ch-lbl">B</text><text x="${Cc[0]-14}" y="${Cc[1]+14}" class="ch-lbl">C</text><text x="${Dd[0]+4}" y="${Dd[1]+14}" class="ch-lbl">D</text><text x="${X[0]+8}" y="${X[1]+4}" class="ch-lbl">X</text>`;
        txt=`<span class="k0">AX = ${p}, XD = ${q}, AB = ${s}</span><span class="k2">CD = AB × XD/AX = ${s} × ${q}/${p} = ${f(CD)}</span><p>The segments AD and BC cross at X, so the angles at X are vertical angles, and AB ∥ CD makes the alternate angles match. Triangle ABX ∼ triangle DCX. Watch the order: A matches D, because both sit at the ends of the same straight segment through X.</p>`; }
      body.querySelector("[data-g]").innerHTML=`<svg viewBox="0 0 320 215" class="ch-svg ch-geo" role="img" aria-label="${mode?"Bowtie":"Nested"} similar triangles">${g}</svg>`;
      body.querySelector("[data-r]").innerHTML=txt;
    }
    el.addEventListener("click",ev=>{ const t=ev.target.closest("[data-mode]"); if(!t) return; mode=+t.dataset.mode; body.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.mode===mode)); sliders(); draw(); });
    sliders(); draw();
  }
};
/* ---------- helpers for the generic labs ---------- */
const H={
  /* tidy number: up to d decimals, real minus sign */
  fmt(n,d){ if(typeof n!=="number") return n; if(!isFinite(n)) return n>0?"∞":n<0?"−∞":"undefined"; const s=String(+n.toFixed(d===undefined?2:d)); return s.replace(/^-/,"−"); },
  /* fraction text for a decimal (denominators up to 60) */
  fr(n){ if(!isFinite(n)) return "undefined"; for(let q=1;q<=60;q++){ const p=Math.round(n*q); if(Math.abs(p/q-n)<1e-9){ const s=p<0?"−":""; return q===1?s+Math.abs(p):`${s}${Math.abs(p)}/${q}`; } } return H.fmt(n); },
  /* signed term for building expressions: sg(3) = "+ 3", sg(-3) = "− 3" */
  sg(n,v){ v=v||""; const a=Math.abs(n); return (n<0?"− ":"+ ")+(v&&a===1?"":H.fmt(a))+v; },
  /* leading term: tm(1,"x") = "x", tm(-2,"x") = "−2x" */
  tm(n,v){ v=v||""; return (n<0?"−":"")+(v&&Math.abs(n)===1?"":H.fmt(Math.abs(n)))+v; },
  pt(x,y){ return `(${H.fmt(x)}, ${H.fmt(y)})`; },
  sind(d){ return Math.sin(d*Math.PI/180); }, cosd(d){ return Math.cos(d*Math.PI/180); }, tand(d){ return Math.tan(d*Math.PI/180); },
  gcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ [a,b]=[b,a%b]; } return a; },
  ok(c,t,f){ return `<span class="${c?"ch-yes":"ch-no"}">${c?t:f}</span>`; },
  /* svg bits for figures: line, text, circle, polygon, arc of an angle */
  L(x1,y1,x2,y2,c){ return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c||"ch-tri"}"/>`; },
  T(x,y,s,c,a){ return `<text x="${x}" y="${y}" class="ch-lbl ${c||""}"${a?` text-anchor="${a}"`:""}>${s}</text>`; },
  O(x,y,r,c){ return `<circle cx="${x}" cy="${y}" r="${r}" class="${c||"ch-tri"}"/>`; },
  G(pts,c){ return `<polygon points="${pts.map(p=>p.map(v=>(+v).toFixed(1)).join(",")).join(" ")}" class="${c||"ch-tri"}"/>`; },
  R(x,y,w,h,c){ return `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c||"ch-tri"}"/>`; },
  A(cx,cy,r,a1,a2,c){ const P=a=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)], s=P(a1), e=P(a2), big=((a2-a1)%360+360)%360>180?1:0; return `<path d="M ${s[0].toFixed(1)},${s[1].toFixed(1)} A ${r} ${r} 0 ${big} 0 ${e[0].toFixed(1)},${e[1].toFixed(1)}" class="${c||"ch-a1"}" fill="none"/>`; },
  S(cx,cy,r,a1,a2,c){ const P=a=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)], s=P(a1), e=P(a2), big=((a2-a1)%360+360)%360>180?1:0; return `<path d="M ${cx},${cy} L ${s[0].toFixed(1)},${s[1].toFixed(1)} A ${r} ${r} 0 ${big} 0 ${e[0].toFixed(1)},${e[1].toFixed(1)} Z" class="${c||"ch-fillA"}"/>`; }
};
function ev(body){ const f=new Function("V","H","with(Math){with(H){with(V){"+body+"}}}"); return V=>f(V,H); }
function tpl(t){ const f=new Function("V","H","with(Math){with(H){with(V){return `"+t+"`;}}}"); return V=>f(V,H); }
function evx(e){ const f=new Function("x","V","H","with(Math){with(H){with(V){return ("+e+");}}}"); return (x,V)=>f(x,V,H); }
/* graph for explore labs: fns [{f:"expr in x", c:0-3, dash, from, to, shade:"above"|"below"}], pts "expr giving [[x,y,label]]", segs "[[x1,y1,x2,y2,c]]", vl "[x,...]" */
function gplot(o,V,alt){
  const W=320,Hh=260,p=24, rng=k=>typeof o[k]==="string"?evx(o[k])(0,V):o[k], xr=rng("x"), yr=rng("y");
  const X=x=>p+(x-xr[0])/(xr[1]-xr[0])*(W-2*p), Y=y=>Hh-p-(y-yr[0])/(yr[1]-yr[0])*(Hh-2*p);
  const sx=o.sx||niceStep(xr[1]-xr[0]), sy=o.sy||niceStep(yr[1]-yr[0]); let g="";
  for(let x=Math.ceil(xr[0]/sx)*sx;x<=xr[1]+1e-9;x+=sx) g+=`<line x1="${X(x)}" x2="${X(x)}" y1="${p}" y2="${Hh-p}" class="gl"/>`+(Math.abs(x)>1e-9?`<text x="${X(x)}" y="${Math.min(Hh-p,Math.max(p,Y(0)))+13}" class="gt" text-anchor="middle">${H.fmt(x)}</text>`:"");
  for(let y=Math.ceil(yr[0]/sy)*sy;y<=yr[1]+1e-9;y+=sy) g+=`<line y1="${Y(y)}" y2="${Y(y)}" x1="${p}" x2="${W-p}" class="gl"/>`+(Math.abs(y)>1e-9?`<text x="${Math.min(W-p,Math.max(p+18,X(0)))-4}" y="${Y(y)+4}" class="gt" text-anchor="end">${H.fmt(y)}</text>`:"");
  if(yr[0]<=0&&yr[1]>=0) g+=`<line x1="${p}" x2="${W-p}" y1="${Y(0)}" y2="${Y(0)}" class="ax"/>`;
  if(xr[0]<=0&&xr[1]>=0) g+=`<line y1="${p}" y2="${Hh-p}" x1="${X(0)}" x2="${X(0)}" class="ax"/>`;
  const id="c"+Math.random().toString(36).slice(2,7);
  (o.fns||[]).forEach((fn,i)=>{ if(fn.when&&!evx(fn.when)(0,V)) return; const f=evx(fn.f), a=fn.from!==undefined?Math.max(xr[0],evx(String(fn.from))(0,V)):xr[0], b=fn.to!==undefined?Math.min(xr[1],evx(String(fn.to))(0,V)):xr[1];
    let d="", pen=false, pts=[]; for(let k=0;k<=240;k++){ const x=a+(b-a)*k/240, y=f(x,V); if(!isFinite(y)||Math.abs(y)>1e6){ pen=false; continue; } const yy=Math.max(-1e4,Math.min(1e4,Y(y))); d+=(pen?"L":"M")+X(x).toFixed(1)+","+yy.toFixed(1)+" "; pen=true; pts.push([X(x),yy]); }
    if(fn.shade&&pts.length){ const edge=fn.shade==="above"?p:Hh-p; g+=`<path d="M${pts[0][0]},${edge} ${pts.map(q=>"L"+q[0].toFixed(1)+","+q[1].toFixed(1)).join(" ")} L${pts[pts.length-1][0]},${edge} Z" class="sh${fn.c||0}" clip-path="url(#${id})"/>`; }
    g+=`<path d="${d}" class="fn f${fn.c||0}${fn.dash?" dash":""}" fill="none" clip-path="url(#${id})"/>`; });
  if(o.vl) evx(o.vl)(0,V).forEach(v=>{ const x=Array.isArray(v)?v[0]:v; if(x>=xr[0]&&x<=xr[1]) g+=`<line x1="${X(x)}" x2="${X(x)}" y1="${p}" y2="${Hh-p}" class="fn f${Array.isArray(v)?v[1]:1}${Array.isArray(v)&&v[2]?" dash":""}"/>`; });
  if(o.segs) evx(o.segs)(0,V).forEach(s=>{ g+=`<line x1="${X(s[0])}" y1="${Y(s[1])}" x2="${X(s[2])}" y2="${Y(s[3])}" class="${s[4]||"fn f1 dash"}" clip-path="url(#${id})"/>`; });
  if(o.pts) evx(o.pts)(0,V).forEach(q=>{ if(q[0]<xr[0]||q[0]>xr[1]||q[1]<yr[0]||q[1]>yr[1]) return; g+=`<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="${q[3]==="open"?5:5}" class="poi${q[3]?" "+q[3]:""}"/>`+(q[2]?`<text x="${X(q[0])+8}" y="${Y(q[1])-8}" class="gt gtl">${q[2]}</text>`:""); });
  return `<svg viewBox="0 0 ${W} ${Hh}" class="ch-svg" role="img" aria-label="${esc(o.alt||alt||"Graph")}"><defs><clipPath id="${id}"><rect x="${p}" y="${p}" width="${W-2*p}" height="${Hh-2*p}"/></clipPath></defs>${g}</svg>`;
}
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

app.querySelectorAll(".ch-lab").forEach(el=>{ const s=C.sections.find(x=>x.id===el.dataset.sec), l=labsOf(s)[+el.dataset.li||0]; LABS[l.type](el,l); });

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
  else qEl.querySelector("form").onsubmit=e=>{ e.preventDefault(); const inp=qEl.querySelector("input"), v=inp.value.trim().replace(/−/g,"-").replace(/[,\s]/g,"");
    if(!v) return; const val=v.includes("/")?v.split("/").reduce((a,b)=>+a/+b):+v, ok=Math.abs(val-q.num)<1e-9;
    inp.disabled=true; qEl.querySelector("form button").disabled=true;
    fb.innerHTML=`<div class="ls-fb ${ok?"ok":"bad"}"><b>${ok?"✓ Right.":"✗ The answer is "+q.num+"."}</b> ${q.exp}</div>`; record(ok); };
  bar();
}
quiz.querySelector("[data-qprev]").onclick=()=>{ if(cur>0){ cur--; drawQ(); } };
quiz.querySelector("[data-qnext]").onclick=()=>{ if(cur<Q.length-1) cur++; else{ cur=0; for(const k in got) delete got[k]; state.got={}; save(state); } drawQ(); };
drawQ();
})();
