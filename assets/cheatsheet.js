/* SAT cheat sheet pages (/study/cheat-sheets/<slug>/). Draws window.SHEET into <main id="app">.
   tools/build-pages.js prerenders the result, so the full text is in the HTML for search engines.
   Styles: assets/cheatsheet.css (cs-). Uses .ls-math from assets/lesson.css. */
(function(){
"use strict";
const S=window.SHEET, app=document.getElementById("app");
if(!S||!app||document.body.dataset.page!=="cheatsheet") return;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const card=it=>`<div class="cs-item"><b>${it[0]}</b><p>${it[1]}</p></div>`;
const table=t=>`<table class="cs-table"><thead><tr><th scope="col">What the second idea does</th><th scope="col">Words that signal it</th></tr></thead><tbody>${t.map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</tbody></table>`;
const sec=(s,i)=>`<section class="cs-sec" id="${s.id}" aria-labelledby="${s.id}-h">
  <div class="cs-sec-top"><span class="cs-num">${String(i+1).padStart(2,"0")}</span><h2 id="${s.id}-h">${s.title}</h2>${s.area?`<a class="cs-area" href="${s.area[1]}">${s.area[0]} lessons →</a>`:""}</div>
  ${s.table?table(s.table):""}
  <div class="cs-grid">${s.items.map(card).join("")}</div></section>`;
app.innerHTML=`<div class="stack cs">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/study/">Study</a> › Cheat sheets › ${esc(S.h1)}</nav>
  <header class="cs-head stack" style="gap:10px">
    <span class="eyebrow">${S.eyebrow}</span>
    <h1>${S.h1}</h1>
    <p class="lead">${S.intro}</p>
    <div class="row cs-acts"><button class="btn" type="button" data-print>Print this sheet</button><a class="btn ghost" href="${S.other[1]}">${S.other[0]} →</a></div>
  </header>
  <aside class="inshort" aria-label="In short"><b>In short</b><ul>${S.inShort.map(x=>`<li>${x}</li>`).join("")}</ul></aside>
  <nav class="cs-toc" aria-label="On this sheet">${S.sections.map((s,i)=>`<a href="#${s.id}"><i>${i+1}</i>${s.title}</a>`).join("")}</nav>
  ${S.sections.map(sec).join("")}
  <footer class="cs-foot"><p>Want the full explanation? <a href="/study/chapters/">Read the chapters</a>, take a <a href="/study/">quick lesson</a>, or test yourself with a <a href="/practice-tests/">practice test</a>.</p></footer>
</div>`;
const pb=app.querySelector("[data-print]"); if(pb) pb.onclick=()=>window.print();
})();
