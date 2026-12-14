// Checks the score estimate of every test in tests/*.json, using the scoring code in assets/sat.js.
// Run: node tools/check-scoring.js            (summary + problems)
//      node tools/check-scoring.js --table    (also a score table for every test and path)
//      node tools/check-scoring.js --sim      (also simulates 2,000 students per test: accuracy and routing)
// See docs/sat-test-playbook.md, "Score estimate".
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "assets/sat.js"), "utf8");
const a = src.indexOf("/* ---- scoring ---- */"), b = src.indexOf("// END SCORING");
const r = src.match(/const ROUTE_AT\s*=\s*([\d.]+)/);
if (a < 0 || b < 0 || !r) { console.error("Could not find the scoring code or ROUTE_AT in assets/sat.js"); process.exit(1); }
const S = {}; vm.createContext(S);
vm.runInContext(src.slice(a, b) + ";this.SCORE=SCORE;this.sectionScore=sectionScore;this.scItem=scItem;this.scP=scP;this.scShare=scShare;this.scTable=scTable;", S);
const ROUTE_AT = +r[1], args = process.argv.slice(2), TABLE = args.includes("--table"), SIM = args.includes("--sim");

const items = m => m.questions.map(q => ({ diff: q.difficulty, tier: m.tier || "routing", mc: q.type !== "spr" }));
const bOf = it => S.scItem(it.diff, it.tier, it.mc).b;
// right answers on the k easiest questions (the most likely pattern for that raw score)
const easiest = (its, k) => { const o = its.map((it, i) => [bOf(it), i]).sort((x, y) => x[0] - y[0]); const rt = its.map(() => false); o.slice(0, k).forEach(([, i]) => rt[i] = true); return rt; };
// typical score for a raw score k on these questions: the skill whose expected raw score is k
function typical(sec, its, k) {
  if (k <= 0) return 200; if (k >= its.length) return 800;
  let lo = -4, hi = 4;
  for (let n = 0; n < 40; n++) { const m = (lo + hi) / 2, e = its.reduce((s, it) => s + S.scP(S.scItem(it.diff, it.tier, it.mc), m), 0); e < k ? lo = m : hi = m; }
  return Math.round(S.scTable(sec, S.scShare(lo)) / 10) * 10;
}
let rnd = 7; const R = () => (rnd = (rnd * 48271) % 2147483647) / 2147483647;

let problems = 0; const warn = (t, msg) => { problems++; console.log(`  PROBLEM ${t}: ${msg}`); };
const files = fs.readdirSync(path.join(root, "tests")).filter(f => f.endsWith(".json")).sort((x, y) => x.localeCompare(y, undefined, { numeric: true }));
console.log(`Scoring check (routing at ${Math.round(ROUTE_AT * 100)}% of Module 1)\n`);
for (const f of files) {
  const t = JSON.parse(fs.readFileSync(path.join(root, "tests", f), "utf8")), id = f.replace(".json", "");
  const line = [];
  for (const sec of ["rw", "math"]) {
    const mods = t.modules.filter(m => m.section === sec), m1 = mods.find(m => m.module === 1);
    const paths = t.adaptive ? ["easier", "harder"].map(tier => [tier, mods.find(m => m.module === 2 && m.tier === tier)]) : [["", mods.find(m => m.module === 2)]];
    const i1 = items(m1), n1 = i1.length, need = Math.ceil(ROUTE_AT * n1 - 1e-9);
    for (const [tier, m2] of paths) {
      if (!m2) { warn(id, `${sec} has no ${tier || "second"} Module 2`); continue; }
      const its = [...i1, ...items(m2)], n = its.length, name = `${sec} ${tier || "path"}`;
      // every score must rise (or stay) as raw score rises
      let prev = 0, mono = true; const tab = [];
      for (let k = 0; k <= n; k++) { const s = typical(sec, its, k); if (s < prev) mono = false; prev = s; tab.push(s); }
      if (!mono) warn(id, `${name}: score goes down as more answers are right`);
      if (tier === "easier") {
        // best possible on the easier path: one short of the cutoff in Module 1, then every Module 2 question right
        const top = S.sectionScore(sec, its, [...easiest(i1, need - 1), ...items(m2).map(() => true)]);
        line.push(`${sec} easier top ${top}`);
        if (top > 680) warn(id, `${name}: top score ${top} is too high for the easier path (aim 560-660)`);
        if (top < 520) warn(id, `${name}: top score ${top} is too low for the easier path (aim 560-660)`);
      }
      if (tier === "harder") {
        // weakest possible on the harder path: exactly the cutoff in Module 1, nothing right in Module 2
        const low = S.sectionScore(sec, its, [...easiest(i1, need), ...items(m2).map(() => false)]);
        line.push(`${sec} harder low ${low}`);
        if (low > 520) warn(id, `${name}: lowest score ${low} is too high for the harder path`);
      }
      const half = tab[Math.round(n / 2)];
      line.push(`${sec}${tier ? " " + tier : ""} 50%=${half}`);
      if (TABLE) console.log(`  ${id} ${name}: ` + [0.25, 0.4, 0.5, 0.6, 0.75, 0.9].map(p => `${Math.round(p * 100)}% ${tab[Math.round(p * n)]}`).join(" · "));
    }
    if (SIM) {
      // simulated students at every skill level: how close is the estimate to their true score, and where are they routed
      let se = 0, w = 0, toHard = 0, N = 0;
      for (let th = -3; th <= 3.0001; th += 0.25) {
        const truth = S.scTable(sec, S.scShare(th)), wt = Math.exp(-th * th / 2);
        for (let k = 0; k < 40; k++) {
          const ans = its => its.map(it => R() < S.scP(S.scItem(it.diff, it.tier, it.mc), th));
          const r1 = ans(i1); let m2 = mods.find(m => m.module === 2 && !m.tier);
          if (t.adaptive) { const hard = r1.filter(Boolean).length >= need; m2 = mods.find(m => m.module === 2 && m.tier === (hard ? "harder" : "easier")); toHard += wt * hard; }
          const i2 = items(m2), est = S.sectionScore(sec, [...i1, ...i2], [...r1, ...ans(i2)]);
          se += wt * (est - truth) ** 2; w += wt; N += wt;
        }
      }
      line.push(`${sec} sim error ±${Math.round(Math.sqrt(se / w))}` + (t.adaptive ? `, ${Math.round(100 * toHard / N)}% to harder` : ""));
    }
  }
  console.log(`${id}: ${line.join(" | ")}`);
}
console.log(`\n${files.length} tests checked, ${problems} problems.`);
process.exit(problems ? 1 : 0);
