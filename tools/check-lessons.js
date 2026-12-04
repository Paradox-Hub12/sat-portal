#!/usr/bin/env node
// Checks every lesson in src/lessons/ before a build: required parts, answers in range,
// one explanation per choice, no repeated choices, typed answers that parse, 10-question drills,
// wording rules (US English, no quality claims), and explanations that never name a choice by its
// position, since the page moves every choice on each visit. Run from the repo root:
//   node tools/check-lessons.js
const fs = require("fs");
const path = require("path");
const { LESSONS } = require("./pages.js");
const ROOT = path.resolve(__dirname, "..");
let problems = 0;
const bad = (slug, msg) => { problems++; console.log(`✗ ${slug}: ${msg}`); };

const num = (s) => { s = String(s).trim().replace(/[−–]/g, "-").replace(/,/g, ""); if (/^-?\d*\.?\d+\/-?\d*\.?\d+$/.test(s)) { const [a, b] = s.split("/"); return Number(a) / Number(b); } return /^-?\d*\.?\d+$/.test(s) ? Number(s) : NaN; };
const strip = (h) => String(h).replace(/<\/?[a-z][^>]*>/gi, "").trim();
// Choices move on every visit, so an explanation must name a choice by what it says, never where it sits.
const POSITION = /\b(first|second|third|fourth|last|final|top|bottom) (choice|option|answer)s?\b/i;
const explanations = (o, out = []) => {
  if (Array.isArray(o)) o.forEach((x) => explanations(x, out));
  else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) {
    if (["why", "exp", "okWhy", "wrongWhy"].includes(k)) [].concat(v).forEach((t) => t && out.push(strip(t)));
    else explanations(v, out);
  }
  return out;
};
const BANNED = /\b(expert|verified|best-in-class|official|realistic|guaranteed?|maths|colour|favourite|centre|practise|analyse|organise|behaviour|metre|litre)\b/i;

function mc(slug, where, q, needWhy) {
  if (!q || !Array.isArray(q.choices)) return bad(slug, `${where}: no choices`);
  if (q.choices.length < 2 || q.choices.length > 4) bad(slug, `${where}: ${q.choices.length} choices`);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) bad(slug, `${where}: answer ${q.answer} out of range`);
  const seen = new Set(q.choices.map(strip)); if (seen.size !== q.choices.length) bad(slug, `${where}: repeated choice`);
  if (needWhy && (!Array.isArray(q.why) || q.why.length !== q.choices.length || q.why.some((w) => !w))) bad(slug, `${where}: needs one explanation per choice`);
}

for (const l of LESSONS) {
  const f = path.join(ROOT, "src/lessons", l.slug + ".js");
  if (!fs.existsSync(f)) { bad(l.slug, "no data file"); continue; }
  let d; try { d = require(f); } catch (e) { bad(l.slug, "does not load: " + e.message); continue; }
  const s = l.slug;
  for (const k of ["h1", "intro", "hook", "basics", "glossary", "practice", "worked", "yourTurn", "checks", "drill", "takeaway"]) if (!d[k]) bad(s, `missing ${k}`);
  if (!d.drill) continue;
  mc(s, "warm-up", d.hook, true);
  if (d.basics.length < 3) bad(s, "fewer than 3 basics cards");
  d.basics.forEach((c, i) => { if (!c.title || !c.html) bad(s, `basics ${i + 1}: title or text missing`); if (c.check) mc(s, `basics ${i + 1} check`, c.check, true); });
  if (d.basics.filter((c) => c.check).length < 2) bad(s, "basics need at least 2 checks");
  if (d.glossary.length < 4) bad(s, "glossary shorter than 4");
  const P = d.practice;
  if (!["sort", "tap", "balance", "explore"].includes(P.type)) bad(s, "practice type " + P.type);
  if (P.type === "sort") { const ks = new Set(P.buckets.map((b) => b.k)); P.items.forEach(([t, k, w]) => { if (!ks.has(k)) bad(s, `sort item ${t} has unknown group ${k}`); if (!w) bad(s, `sort item ${t} has no explanation`); }); if (new Set(P.items.map((x) => x[0])).size !== P.items.length) bad(s, "repeated sort item"); }
  if (P.type === "tap") P.rounds.forEach((r, i) => { if (!r.segments.some((x) => x.ok)) bad(s, `tap round ${i + 1} has no right part`); if (!r.segments.some((x) => !x.ok)) bad(s, `tap round ${i + 1} has no wrong part`); r.segments.forEach((x) => { if (!x.why) bad(s, `tap round ${i + 1}: "${strip(x.t).slice(0, 30)}" has no explanation`); }); });
  const bal = (B, w) => B.stages.forEach((st, i) => { const ok = st.moves.filter((m) => m[1]); if (ok.length !== 1) bad(s, `${w} stage ${i + 1}: ${ok.length} right moves`); st.moves.forEach((m) => { if (!m[4]) bad(s, `${w} stage ${i + 1}: move without feedback`); }); });
  if (P.type === "balance") bal(P, "practice");
  if (P.type === "explore" && !P.scene) bad(s, "explore without scene");
  const W = d.worked; if (!W.steps || W.steps.length < 3) bad(s, "worked example needs 3+ steps");
  if (W.choices) { mc(s, "worked example", W, false); if (!W.steps.some((x) => x[2] === "reveal")) bad(s, "worked example never reveals the answer"); }
  d.yourTurn.forEach((y, i) => {
    const w = `your turn ${i + 1}`;
    if (y.type === "fill") y.rows.forEach((r, j) => { if ([].concat(r.answer).some((a) => isNaN(num(a)))) bad(s, `${w} row ${j + 1}: answer not a number`); if (!r.hint || !r.ok) bad(s, `${w} row ${j + 1}: hint or ok text missing`); });
    else if (y.type === "twostep") { if (!(y.answer >= 0 && y.answer < y.options.length)) bad(s, `${w}: step-1 answer out of range`); mc(s, w, y.q, true); }
    else if (y.type === "mc") mc(s, w, y.q, true);
    else if (y.type === "balance") bal(y, w);
    else if (y.type === "explore") { if (!y.scene) bad(s, `${w}: no scene`); }
    else bad(s, `${w}: unknown type ${y.type}`);
  });
  if (d.checks.length !== 3) bad(s, `${d.checks.length} quick checks (want 3)`);
  d.checks.forEach((q, i) => mc(s, `check ${i + 1}`, q, true));
  if (d.drill.length !== 10) bad(s, `drill has ${d.drill.length} questions`);
  const lv = { Easy: 0, Medium: 0, Hard: 0 };
  d.drill.forEach((q, i) => {
    const w = `drill ${i + 1}`; if (!q.skill || !q.exp || !q.stem) bad(s, `${w}: skill, stem or explanation missing`);
    if (!(q.lvl in lv)) bad(s, `${w}: level ${q.lvl}`); else lv[q.lvl]++;
    if (q.choices) mc(s, w, q, false);
    else if ([].concat(q.answer).some((a) => isNaN(num(a)))) bad(s, `${w}: typed answer ${q.answer} is not a number`);
  });
  if (!lv.Easy || !lv.Medium || lv.Hard < 2) bad(s, `drill levels ${JSON.stringify(lv)}`);
  explanations(d).forEach((t) => { const p = t.match(POSITION); if (p) bad(s, `explanation names a choice by position ("${p[0]}"): ${t.slice(0, 60)}`); });
  const all = JSON.stringify(d), m = all.match(BANNED); if (m) bad(s, `wording: "${m[0]}"`);
  if (/<[a-z]+[^>]*$/i.test(all.replace(/\\"/g, ""))) bad(s, "unclosed tag");
}
console.log(problems ? `\n${problems} problem(s).` : `All ${LESSONS.length} lessons pass.`);
process.exit(problems ? 1 : 0);
