// One page per full-length practice test, at /practice-tests/non-adaptive/test-<n>/ and
// /practice-tests/adaptive/test-<n>/. Built straight from the test's JSON file and the list in
// assets/sat.js (FULL_TESTS), so a new test gets its page on the next build with nothing else to do.
// The page says what is in the test (modules, timing, difficulty mix, areas and skills, with lesson links)
// and its Start button opens the test on the list page (?start=<id>), which already knows how to begin it.

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

function fromSatJs(name, re) {
  const m = read("assets/sat.js").match(re);
  if (!m) throw new Error(`${name} not found in assets/sat.js`);
  return Function(`return ${m[1]}`)();
}

const SECTION_NAME = { rw: "Reading and Writing", math: "Math" };
const AREAS = {
  rw: [["Craft and Structure", "/study/craft-and-structure/"], ["Information and Ideas", "/study/information-and-ideas/"],
    ["Standard English Conventions", "/study/standard-english-conventions/"], ["Expression of Ideas", "/study/expression-of-ideas/"]],
  math: [["Algebra", "/study/algebra/"], ["Advanced Math", "/study/advanced-math/"],
    ["Problem-Solving and Data Analysis", "/study/problem-solving-and-data-analysis/"], ["Geometry and Trigonometry", "/study/geometry-and-trigonometry/"]],
};
const LEVELS = ["Standard", "Tougher", "Hard"];

const testNum = (t) => t.name.match(/\d+$/)[0];
const testLevel = (t) => (!t.note ? 0 : /little tougher|Tougher harder/.test(t.note) ? 1 : 2);
const listPath = (t) => (t.adaptive ? "/practice-tests/adaptive/" : "/practice-tests/non-adaptive/");
const testPath = (t) => `${listPath(t)}test-${testNum(t)}/`;

function plural(n, w) { return `${n} ${w}${n === 1 ? "" : "s"}`; }
function mix(qs) {
  const c = { easy: 0, medium: 0, hard: 0 };
  qs.forEach((q) => { c[q.difficulty] = (c[q.difficulty] || 0) + 1; });
  return ["easy", "medium", "hard"].filter((k) => c[k]).map((k) => `${c[k]} ${k}`).join(", ");
}
function levelTag(l) {
  return `<span class="tlevel lv${l}"><span class="dots" aria-hidden="true">${[0, 1, 2].map((i) => `<i${i <= l ? ' class="on"' : ""}></i>`).join("")}</span>${LEVELS[l]}<span class="sr"> difficulty</span></span>`;
}

function testPages() {
  const FULL_TESTS = fromSatJs("FULL_TESTS", /const FULL_TESTS = (\[[\s\S]*?\n\]);/);
  const SKILLS = fromSatJs("SKILLS", /const SKILLS=(\{[\s\S]*?\n\});/);
  const RULES = fromSatJs("SKILL_RULES", /const SKILL_RULES=(\[[\s\S]*?\n\]);/);
  const skillName = Object.fromEntries(Object.values(SKILLS).flat().map((s) => [s[0], s[1]]));
  const skillOrder = Object.values(SKILLS).flat().map((s) => s[0]);
  const slugOf = (q) => {
    const s = String(q.skill || "").toLowerCase().trim();
    if (s === "command of evidence") return q.table || q.figure ? "command-of-evidence-quantitative" : "command-of-evidence-textual";
    const hit = RULES.find((r) => r[0].test(s));
    return hit ? hit[1] : null;
  };

  return FULL_TESTS.map((t, i) => {
    const data = JSON.parse(read(t.file.replace(/^\//, "")));
    const n = testNum(t), lvl = testLevel(t), kind = t.adaptive ? "adaptive" : "non-adaptive";
    const same = FULL_TESTS.filter((x) => !!x.adaptive === !!t.adaptive), at = same.indexOf(t);
    const prev = same[at - 1], next = same[at + 1];
    const mods = data.modules;
    // The modules one student sees: for an adaptive test, Module 1 and the harder Module 2.
    const path1 = mods.filter((m) => !m.tier || m.tier === "routing" || m.tier === "harder");
    const total = path1.reduce((s, m) => s + m.questions.length, 0);
    const minutes = path1.reduce((s, m) => s + m.minutes, 0);
    const time = `${Math.floor(minutes / 60)} h ${minutes % 60} min`;

    const modRow = (m) => {
      const name = `${SECTION_NAME[m.section]}, Module ${m.module}${m.tier === "easier" ? " (easier)" : m.tier === "harder" ? " (harder)" : ""}`;
      return `<tr><th scope="row">${name}</th><td>${m.questions.length}</td><td>${m.minutes} min</td><td>${mix(m.questions)}</td></tr>`;
    };
    const rows = [];
    mods.forEach((m, k) => {
      rows.push(modRow(m));
      if (m.section === "rw" && (!mods[k + 1] || mods[k + 1].section === "math")) rows.push(`<tr><th scope="row">Break</th><td>–</td><td>10 min</td><td>Optional</td></tr>`);
    });

    const sectionBlock = (sec) => {
      const qs = path1.filter((m) => m.section === sec).flatMap((m) => m.questions);
      const areaRows = AREAS[sec].map(([a, href]) => {
        const c = qs.filter((q) => q.domain === a).length;
        return `<tr><th scope="row"><a href="${href}">${a}</a></th><td>${c}</td></tr>`;
      }).join("");
      const counts = {};
      qs.forEach((q) => { const s = slugOf(q); if (s) counts[s] = (counts[s] || 0) + 1; });
      const skills = skillOrder.filter((s) => counts[s]).map((s) => `<li><a href="/lessons/${s}.html">${skillName[s]}</a> <span class="note">· ${plural(counts[s], "question")}</span></li>`).join("");
      return `<div class="stack" style="gap:8px"><h3>${SECTION_NAME[sec]}: ${qs.length} questions</h3>
        <div class="dtable"><table><thead><tr><th scope="col">Area</th><th scope="col">Questions</th></tr></thead><tbody>${areaRows}</tbody></table></div>
        <p class="note">Skills tested, with a lesson for each:</p><ul class="hmore tdet-skills">${skills}</ul></div>`;
    };

    const name = t.adaptive ? `Adaptive SAT Practice Test ${n}` : `SAT Practice Test ${n}`;
    const start = `${listPath(t)}?start=${t.id}`;
    const pathNote = t.adaptive ? " (Module 1 and the harder Module 2)" : "";
    const main = `<div class="stack">
    <div class="crumbs"><a href="/practice-tests/">Practice tests</a> / <a href="${listPath(t)}">${t.adaptive ? "Adaptive" : "Non-adaptive"} tests</a> / Test ${n}</div>
    <div class="stack" style="gap:10px"><span class="eyebrow">Full-length ${kind} practice test</span><h1>${name}</h1>
    <p class="lead">${t.blurb}</p>${levelTag(lvl)}</div>
    <div class="row"><a class="btn pencil" href="${start}">Start Test ${n}</a><a class="btn ghost" href="${listPath(t)}">All ${kind} tests</a></div>
    <p class="note">Free, with no sign-up. Timed like the real digital SAT, with the built-in calculator and formula sheet. Your progress is saved in this browser.</p>
    <div class="facts4"><div><b>${total}</b><span>questions</span></div><div><b>${time}</b><span>plus an optional 10-minute break</span></div><div><b>400–1600</b><span>estimated score at the end</span></div><div><b>Free</b><span>every answer explained</span></div></div>
    <section class="prose stack" style="gap:10px" aria-labelledby="layout"><h2 id="layout">How the test is laid out</h2>
      <p>${t.adaptive
        ? "Like the real SAT, each section has two modules. How you do in Module 1 decides whether you get the easier or the harder Module 2. Only the harder Module 2 leads to the top scores."
        : "Each section has two modules taken in order. Every student gets the same questions, so you can compare scores with friends or retake it later to see your progress."}</p>
      <div class="dtable tdet-mods"><table><caption>Modules, time and difficulty mix</caption><thead><tr><th scope="col">Module</th><th scope="col">Questions</th><th scope="col">Time</th><th scope="col">Difficulty</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>
    </section>
    <section class="prose stack" style="gap:14px" aria-labelledby="inside"><h2 id="inside">What's on it</h2>
      <p class="note">Question counts for one full test${pathNote}.</p>
      <div class="tdet-cols">${sectionBlock("rw")}${sectionBlock("math")}</div>
    </section>
    <section class="panel nb stack" style="gap:10px" aria-labelledby="before"><h2 id="before" class="h3">Before you start</h2>
      <ul class="hmore">
        <li>Plan your time with the <a href="/strategies/pacing/">pacing guide</a>: about 71 seconds per Reading and Writing question and 95 per Math question.</li>
        <li>Learn the shortcuts in the <a href="/strategies/desmos/">Desmos calculator guide</a>.</li>
        ${t.adaptive ? `<li>See <a href="/strategies/adaptive-sat/">how the adaptive SAT works</a> and why Module 1 matters most.</li>` : ""}
        <li>Short on time? Try a <a href="/mock-tests/">30-minute mini test</a> instead.</li>
        <li>After the test, your score report links every missed skill to its lesson, and your <a href="/study/plan/">study plan</a> updates.</li>
      </ul>
    </section>
    ${data.note ? `<p class="note">${data.note}</p>` : ""}
    <nav class="row" aria-label="Other ${kind} tests">${prev ? `<a class="btn ghost sm" href="${testPath(prev)}">← Test ${testNum(prev)}</a>` : ""}${next ? `<a class="btn ghost sm" href="${testPath(next)}">Test ${testNum(next)} →</a>` : ""}</nav>
  </div>`;

    const levelWord = ["", " Tougher level.", " Hard level."][lvl];
    const description = `Free full-length ${t.adaptive ? "adaptive " : ""}SAT practice test ${n}: ${total} questions in ${time}, with an estimated score and every answer explained.${levelWord}`;
    const title = t.adaptive ? `Free Adaptive SAT Practice Test ${n}, Full-Length | My Rough Page` : `Free SAT Practice Test ${n}: Full-Length, Timed | My Rough Page`;
    const assesses = skillOrder.filter((s) => path1.some((m) => m.questions.some((q) => slugOf(q) === s))).map((s) => skillName[s]);
    return {
      path: testPath(t), page: "test-detail", nav: "test", prerender: false, html: main, title, description,
      crumbs: [["Practice tests", "/practice-tests/"], [t.adaptive ? "Adaptive tests" : "Non-adaptive tests", listPath(t)], [`Test ${n}`, testPath(t)]],
      testInfo: { name, minutes, assesses },
    };
  });
}

module.exports = { testPages };
