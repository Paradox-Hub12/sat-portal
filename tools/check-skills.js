// Checks that every question in tests/*.json and tests/mini/*.json maps to one of the 30 lessons, and that the
// lesson sits in the same area as the question's domain. Run: node tools/check-skills.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "assets/sat.js"), "utf8");
const start = src.indexOf("const SECTION_NAME="), end = src.indexOf("const lessonHref=");
if (start < 0 || end < 0) { console.error("Could not find the skill table in assets/sat.js"); process.exit(1); }
const ctx = {}; vm.createContext(ctx);
vm.runInContext(src.slice(start, end) + ";this.SKILLS=SKILLS;this.SKILL_AREA=SKILL_AREA;this.skillSlug=skillSlug;", ctx);
const AREA = {"Information and Ideas":"info","Craft and Structure":"craft","Standard English Conventions":"conv","Expression of Ideas":"expr",
  "Algebra":"alg","Advanced Math":"adv","Problem-Solving and Data Analysis":"psda","Geometry and Trigonometry":"geo"};
let bad = 0, n = 0; const used = {};
const files = ["tests", "tests/mini"].flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith(".json")).map(f => path.join(d, f)));
for (const f of files) {
  const t = JSON.parse(fs.readFileSync(path.join(root, f), "utf8"));
  for (const m of t.modules) for (const q of m.questions) {
    n++; const slug = ctx.skillSlug(q);
    if (!slug) { bad++; console.log(`${f} ${q.id}: no lesson for skill "${q.skill}"`); continue; }
    if (ctx.SKILL_AREA[slug] !== AREA[q.domain]) { bad++; console.log(`${f} ${q.id}: "${q.skill}" maps to ${slug}, which is not in ${q.domain}`); }
    used[slug] = (used[slug] || 0) + 1;
  }
}
const unused = Object.keys(ctx.SKILL_AREA).filter(s => !used[s]);
console.log(`${n} questions checked, ${bad} problems. Lessons with no test questions: ${unused.length ? unused.join(", ") : "none"}`);
process.exit(bad ? 1 : 0);
