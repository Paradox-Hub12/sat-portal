/* SAT area checkpoints (/study/checkpoints/<area>/). Draws window.CHECKPOINT into <main id="app">.
   A mixed quiz over every skill in one area: one question at a time, explanations after each answer,
   a clock against the suggested time, and a skill-by-skill result with links to lessons and chapters.
   Choices are reshuffled on every visit: no letter above 35% of the set, every letter used at least 15%, no letter 3 times in a row.
   Styles: assets/lesson.css (ls-), assets/chapter.css (ch-) and assets/checkpoint.css (cp-). */
(function(){
"use strict";
const C=window.CHECKPOINT, app=document.getElementById("app");
if(!C||!app||document.body.dataset.page!=="checkpoint") return;
const LET="ABCD", KEY="sat-cp-"+C.area.id;
const load=()=>{ try{ return JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ return {}; } };
const save=o=>{ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} };
const shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function balancedOrders(qs){
  const mc=qs.filter(q=>q.choices), n=mc.length, cap=Math.max(Math.ceil(n/4),Math.floor(n*0.35)), min=Math.floor(n*0.15);
  for(let t=0;t<500;t++){
    const pos=mc.map(()=>Math.floor(Math.random()*4)), cnt=[0,0,0,0]; pos.forEach(p=>cnt[p]++);
    if(cnt.some(c=>c>cap||c<min)) continue;
    if(pos.some((p,i)=>i>1&&p===pos[i-1]&&p===pos[i-2])) continue;
    let k=0; return qs.map(q=>{ if(!q.choices) return null; const p=pos[k++], rest=shuffle(q.choices.map((_,i)=>i).filter(i=>i!==q.answer)); rest.splice(p,0,q.answer); return rest; });
  }
  return qs.map(q=>q.choices?q.choices.map((_,i)=>i):null);
}
const Q=C.items, skillName=Object.fromEntries(C.skills.map(s=>[s[0],s[1]]));
let state=load(), orders, cur, got, pick, t0, tick;

function intro(){
  const best=state.best!=null?`<span class="chip prog">Your best: ${state.best}/${Q.length}</span>`:"";
  return `<nav class="crumbs" aria-label="Breadcrumb"><a href="/study/">Study</a> › <a href="${C.area.path}">${C.area.name}</a> › Checkpoint</nav>
  <header class="ch-head stack" style="gap:10px"><span class="eyebrow">${C.eyebrow}</span><h1>${C.h1}</h1><p class="lead">${C.intro}</p>
  <div class="ch-meta"><span class="chip">${Q.length} questions</span><span class="chip">About ${C.minutes} minutes</span><span class="chip">${C.skills.length} skills</span>${best}</div></header>
  <aside class="inshort" aria-label="How it works"><b>How it works</b><ul><li>Questions mix every skill in ${C.area.name} and get harder as you go.</li><li>You see the explanation after each answer. The clock is a guide, not a limit.</li><li>At the end you get a score for each skill, with links to the lesson and chapter for any skill you missed.</li></ul></aside>
  <div class="cp-skills">${C.skills.map(s=>`<span class="chip">${s[1]}</span>`).join("")}</div>
  <div class="row"><button class="btn" type="button" data-start>${state.best!=null?"Start again":"Start the checkpoint"}</button><a class="btn ghost" href="${C.area.path}">Back to ${C.area.name}</a></div>`;
}
function drawIntro(){ clearInterval(tick); app.innerHTML=`<article class="ch cp stack">${intro()}</article>`; app.querySelector("[data-start]").onclick=start; }
function start(){
  orders=balancedOrders(Q); cur=0; got={}; pick={}; t0=Date.now();
  app.innerHTML=`<article class="ch cp stack"><nav class="crumbs" aria-label="Breadcrumb"><a href="/study/">Study</a> › <a href="${C.area.path}">${C.area.name}</a> › Checkpoint</nav>
  <div class="panel nb ch-quiz cp-quiz"><div class="ch-qbar"><div class="ls-dots" aria-hidden="true"></div><span class="cp-clock" aria-label="Time used"></span><span class="ch-score" aria-live="polite"></span></div><div class="ch-q"></div>
  <div class="row ch-qnav"><button class="btn ghost" type="button" data-qprev>Back</button><button class="btn" type="button" data-qnext>Next question</button></div></div></article>`;
  const quiz=app.querySelector(".cp-quiz");
  quiz.querySelector("[data-qprev]").onclick=()=>{ if(cur>0){ cur--; drawQ(); } };
  quiz.querySelector("[data-qnext]").onclick=()=>{ if(cur<Q.length-1){ cur++; drawQ(); } else finish(); };
  const clock=quiz.querySelector(".cp-clock"), lim=C.minutes*60;
  const t=()=>{ const s=Math.floor((Date.now()-t0)/1000); clock.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")} / ${C.minutes}:00`; clock.classList.toggle("over",s>lim); };
  t(); tick=setInterval(t,1000);
  drawQ(); window.scrollTo(0,0);
}
function bar(){
  const quiz=app.querySelector(".cp-quiz");
  quiz.querySelector(".ls-dots").innerHTML=Q.map((_,i)=>`<span class="${i===cur?"on":got[i]!==undefined?"done":""}"></span>`).join("");
  const n=Object.keys(got).length, r=Object.values(got).filter(Boolean).length;
  quiz.querySelector(".ch-score").textContent=`Question ${cur+1} of ${Q.length}${n?` · ${r} right so far`:""}`;
  quiz.querySelector("[data-qprev]").disabled=cur===0;
  const nx=quiz.querySelector("[data-qnext]"); nx.textContent=cur===Q.length-1?"See my results":"Next question"; nx.disabled=cur===Q.length-1&&n<Q.length;
}
function drawQ(){
  const q=Q[cur], qEl=app.querySelector(".ch-q");
  let html=`<p class="ch-lvl"><span class="ls-tag">${skillName[q.skill]}</span> <span class="ls-tag">${q.lvl}</span></p>${q.passage?`<div class="ls-passage">${q.passage}</div>`:""}<div class="ls-stem">${q.stem}</div>`;
  if(q.choices) html+=`<div class="ls-choices">${orders[cur].map((ci,k)=>`<button type="button" class="ls-choice" data-ci="${ci}"><span class="ls-let">${LET[k]}</span><span class="ls-txt">${q.choices[ci]}</span></button>`).join("")}</div>`;
  else html+=`<form class="ch-num-in"><label>Your answer <input inputmode="decimal" autocomplete="off" aria-label="Your answer"></label><button class="btn" type="submit">Check</button></form>`;
  qEl.innerHTML=html+`<div class="ch-fb" aria-live="polite"></div>`;
  const fb=qEl.querySelector(".ch-fb");
  const done=got[cur]!==undefined;
  if(q.choices){
    const mark=(ci)=>{ const ok=ci===q.answer;
      qEl.querySelectorAll(".ls-choice").forEach(x=>{ x.disabled=true; if(+x.dataset.ci===q.answer) x.classList.add("ok"); });
      if(!ok) qEl.querySelector(`.ls-choice[data-ci="${ci}"]`).classList.add("bad");
      fb.innerHTML=`<div class="ls-fb ${ok?"ok":"bad"}"><b>${ok?"✓ Right.":"✗ Not quite."}</b> ${q.why[ci]}${ok?"":` <br><b>Right answer:</b> ${q.why[q.answer]}`}</div>`; return ok; };
    if(done) mark(pick[cur]);
    else qEl.querySelectorAll(".ls-choice").forEach(b=>b.onclick=()=>{ const ci=+b.dataset.ci; got[cur]=mark(ci); pick[cur]=ci; bar(); });
  } else {
    const form=qEl.querySelector("form"), inp=form.querySelector("input");
    const mark=(v)=>{ const val=v.includes("/")?v.split("/").reduce((a,b)=>+a/+b):+v, ok=Math.abs(val-q.num)<1e-6;
      inp.value=v; inp.disabled=true; form.querySelector("button").disabled=true;
      fb.innerHTML=`<div class="ls-fb ${ok?"ok":"bad"}"><b>${ok?"✓ Right.":"✗ The answer is "+q.num+"."}</b> ${q.exp}</div>`; return ok; };
    if(done) mark(pick[cur]);
    else form.onsubmit=e=>{ e.preventDefault(); const v=inp.value.trim().replace(/−/g,"-"); if(!v) return; got[cur]=mark(v); pick[cur]=v; bar(); };
  }
  bar();
}
function finish(){
  clearInterval(tick);
  const secs=Math.round((Date.now()-t0)/1000), r=Q.filter((_,i)=>got[i]).length;
  state.best=Math.max(state.best||0,r); state.n=Q.length; state.last=r; state.when=Date.now(); save(state);
  const rows=C.skills.map(s=>{ const idx=Q.map((q,i)=>q.skill===s[0]?i:-1).filter(i=>i>=0), ok=idx.filter(i=>got[i]).length, all=ok===idx.length;
    const links=`<a href="/lessons/${s[0]}.html">Lesson</a>${s[2]?` · <a href="/study/chapters/${s[2]}/">Chapter</a>`:""}`;
    return `<div class="cp-row ${all?"ok":"miss"}"><span class="nm">${s[1]}</span><span class="sc">${ok} of ${idx.length}</span><span class="ln">${all?"Solid":links}</span></div>`; }).join("");
  const msg=r>=Q.length-1?"Excellent. This area is in good shape.":r>=Math.ceil(Q.length*0.7)?"Good work. Review the skills marked below.":"Worth another pass. Start with the skills marked below.";
  app.innerHTML=`<article class="ch cp stack"><nav class="crumbs" aria-label="Breadcrumb"><a href="/study/">Study</a> › <a href="${C.area.path}">${C.area.name}</a> › Checkpoint</nav>
  <header class="ch-head stack" style="gap:8px"><span class="eyebrow">${C.eyebrow} · Results</span><h1>${r} of ${Q.length} right</h1><p class="lead">${msg} Time: ${Math.floor(secs/60)} min ${secs%60} s (suggested ${C.minutes} min).</p></header>
  <section class="panel nb cp-res"><h2 class="h3">By skill</h2>${rows}</section>
  <div class="row"><button class="btn" type="button" data-again>Try again (new order)</button><a class="btn ghost" href="${C.area.path}">Back to ${C.area.name}</a>${C.next?`<a class="btn ghost" href="${C.next[1]}">Next: ${C.next[0]} checkpoint →</a>`:""}</div></article>`;
  app.querySelector("[data-again]").onclick=start; window.scrollTo(0,0);
}
drawIntro();
})();
