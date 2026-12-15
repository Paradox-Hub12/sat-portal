// Checks every practice test in tests/*.json and every mini mock test in tests/mini/*.json. Run: node tools/check-tests.js
// - module sizes (27 Reading and Writing, 22 Math; mini tests 12 and 10) and timing (32/35 minutes; mini 14/16)
// - mini tests: one Reading and Writing module, then one Math module, with every one of the 8 domains present
// - each multiple-choice question has choices A-D and a key among them
// - the explanation names the right letter first ("Choice X is ...") and names choices only as "Choice X",
//   so the site can relabel letters when it shuffles answers
// - grid-in answers fit the SAT limit: 5 characters, or 6 with a minus sign
// - notes (not failures): Reading and Writing passages (with any table) outside 25 to 150 words
// It also prints the easy / medium / hard mix of every path through each test.
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..", "tests");
let problems = 0, notes = 0;
const bad = (f, id, msg) => { problems++; console.log(`PROBLEM ${f} ${id}: ${msg}`); };
const note = (f, id, msg) => { notes++; if (process.argv.includes("--all")) console.log(`note ${f} ${id}: ${msg}`); };
const words = s => (s.replace(/<[^>]+>/g, " ").match(/[A-Za-z0-9’']+/g) || []).length;
const files = [...fs.readdirSync(dir).filter(f => f.endsWith(".json")).sort(),
  ...fs.readdirSync(path.join(dir, "mini")).filter(f => f.endsWith(".json")).sort((x, y) => x.localeCompare(y, undefined, { numeric: true })).map(f => "mini/" + f)];
const DOMAINS = ["Craft and Structure", "Information and Ideas", "Standard English Conventions", "Expression of Ideas",
  "Algebra", "Advanced Math", "Problem-Solving and Data Analysis", "Geometry and Trigonometry"];
for (const f of files) {
  const t = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  if (t.mini) {
    if (t.modules.map(m => m.section).join() !== "rw,math") bad(f, "modules", "a mini test needs one rw module, then one math module");
    const doms = new Set(t.modules.flatMap(m => m.questions.map(q => q.domain)));
    DOMAINS.filter(d => !doms.has(d)).forEach(d => bad(f, "domains", `no ${d} question`));
    const ids = t.modules.flatMap(m => m.questions.map(q => q.id));
    if (new Set(ids).size !== ids.length) bad(f, "ids", "question ids are not unique");
  }
  const mix = {};
  for (const m of t.modules) {
    const want = t.mini ? (m.section === "rw" ? 12 : 10) : (m.section === "rw" ? 27 : 22), mins = t.mini ? (m.section === "rw" ? 14 : 16) : (m.section === "rw" ? 32 : 35);
    const name = `${m.section}${m.module}${m.tier ? " " + m.tier : ""}`;
    if (m.questions.length !== want) bad(f, name, `has ${m.questions.length} questions, expected ${want}`);
    if (m.minutes !== mins) bad(f, name, `is ${m.minutes} minutes, expected ${mins}`);
    const d = { easy: 0, medium: 0, hard: 0 };
    for (const q of m.questions) {
      d[q.difficulty] = (d[q.difficulty] || 0) + 1;
      if (q.type === "mc") {
        const ks = Object.keys(q.choices || {});
        if (ks.join("") !== "ABCD") bad(f, q.id, `choices are ${ks.join("")}`);
        if (!ks.includes(q.answer)) bad(f, q.id, `answer ${q.answer} is not a choice`);
        const m1 = /^Choice ([A-D]) is/.exec(q.explanation);
        if (!m1 || m1[1] !== q.answer) bad(f, q.id, "explanation does not start with the correct choice");
        if (/(^|[.;:] )[A-D] (is|gives|uses|omits|reverses|assumes|results|has|copies|adds|confuses|ignores)\b/.test(q.explanation))
          bad(f, q.id, "explanation names a choice by a bare letter");
      } else {
        const a = q.answer[0];   // the main key must fit the answer box; extra accepted forms may be longer
        if (a.length > (a.startsWith("-") ? 6 : 5)) bad(f, q.id, `grid-in answer "${a}" is too long`);
      }
      if (m.section === "rw") {
        const n = words(q.passage || "") + (q.table ? q.table.rows.flat().join(" ").split(/\s+/).length : 0);
        if (n < 25 || n > 150) note(f, q.id, `passage has ${n} words (the real test uses 25 to 150)`);
      }
    }
    mix[name] = d;
  }
  const fmt = d => `${d.easy}E/${d.medium}M/${d.hard}H`;
  if (t.adaptive) {
    const paths = [];
    for (const r of ["easier", "harder"]) for (const k of ["easier", "harder"]) {
      const parts = [mix["rw1 routing"], mix["rw2 " + r], mix["math1 routing"], mix["math2 " + k]];
      const s = parts.reduce((a, d) => ({ easy: a.easy + d.easy, medium: a.medium + d.medium, hard: a.hard + d.hard }), { easy: 0, medium: 0, hard: 0 });
      paths.push(`R&W ${r}/Math ${k} ${fmt(s)}`);
    }
    console.log(`${f}: ${paths.join(" · ")}`);
  } else console.log(`${f}: ${Object.entries(mix).map(([k, d]) => `${k} ${fmt(d)}`).join(" · ")}`);
}
console.log((problems ? `${problems} problems` : "No problems found") + (notes ? `; ${notes} notes (run with --all to list them)` : ""));
process.exit(problems ? 1 : 0);
