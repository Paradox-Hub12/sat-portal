#!/usr/bin/env node
// Builds every page of the site from src/shell.html + assets/sat.js, with the page's
// content already in the HTML (so search engines and slow phones see it without waiting
// for the script), its own title, description, share preview and structured data.
// Lesson pages (lessons/<slug>.html) are built the same way from their data in src/lessons/<slug>.js,
// drawn by assets/lesson.js. Also writes sitemap.xml.
//
// Run from the repo root:  node tools/build-pages.js
// Needs Playwright (Chromium) to pre-render the pages.

const fs = require("fs");
const path = require("path");
const http = require("http");
const crypto = require("crypto");
const { chromium } = require("playwright");
const { SITE, BRAND, PAGES, LESSONS, CHAPTERS, CHEATSHEETS, CHECKPOINTS } = require("./pages.js");
const { testPages } = require("./test-pages.js");

const ROOT = path.resolve(__dirname, "..");
const SHARE_IMAGE = "/assets/og/sat-share.png";
const SHARE_ALT = "SAT by My Rough Page: free lessons and full-length practice tests";

const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };
const hash = (f) => crypto.createHash("sha1").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 10);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
const fileFor = (p) => p.file || (p.path === "/" ? "index.html" : p.path.replace(/^\//, "") + "index.html");

// Each page's "last changed" date, for the sitemap and for dateModified. tools/page-dates.json keeps a
// fingerprint of each page's words; the date moves to today only when the words change, so Google can
// trust our dates. Lessons, chapters, cheat sheets and checkpoints shuffle their answers when drawn, so
// their fingerprint is their data file, not the drawn page.
const TODAY = new Date().toISOString().slice(0, 10);
const DATES_FILE = "tools/page-dates.json";
const DATES = fs.existsSync(path.join(ROOT, DATES_FILE)) ? JSON.parse(read(DATES_FILE)) : {};
function pageDate(p, main) {
  const data = p.lesson || p.chapter || p.sheet || p.checkpoint;
  const words = [p.title, p.description, data ? JSON.stringify(data) : main].join("\n");
  const h = crypto.createHash("sha1").update(words).digest("hex").slice(0, 12);
  const old = DATES[p.path];
  if (old && (!old.h || old.h === h)) { old.h = h; return old.d; }
  DATES[p.path] = { d: TODAY, h };
  return TODAY;
}

// Sets light/dark and the accent color before the page paints, so there is no flash.
// Keep the colors in step with ACC in assets/sat.js.
const THEME_BOOT = `(function(){try{var r=document.documentElement,L=localStorage,m=L.getItem("sat-mode"),k=L.getItem("sat-skin"),a=L.getItem("sat-accent"),f=function(n){var l=document.createElement("link");l.rel="stylesheet";l.id="font-"+n;l.href="/assets/fonts/"+n+".css";document.head.appendChild(l)};if(m==="dark"||m==="light")r.setAttribute("data-theme",m);if(k==="pastel"||k==="arena"){r.setAttribute("data-skin",k);f(k)}if(L.getItem("sat-size")==="large")r.setAttribute("data-size","large");if(L.getItem("sat-read")==="easy"){r.setAttribute("data-read","easy");f("easy")}var A={blue:["#1d4ed8","#e7eefd","#8fb0ff","#1b2742"],teal:["#0f766e","#dcf3f0","#5eead4","#13302f"],violet:["#6d28d9","#efe8fd","#b9a4fb","#272044"],green:["#15803d","#e2f4e7","#6ee79a","#15301f"],rose:["#be123c","#fde7ec","#fb8aa0","#391a24"],orange:["#c2410c","#fdeadf","#fda36b","#3a2416"],lime:["#4d7c0f","#ecf6d6","#b8f23a","#25321a"]},c=A[a]||A[{pastel:"violet",arena:"lime"}[k]];if(!c)return;var d=m==="dark"||(m!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches),s=r.style;s.setProperty("--course-accent",d?c[2]:c[0]);s.setProperty("--course-accent-text",d?c[2]:c[0]);s.setProperty("--course-tint",d?c[3]:c[1]);s.setProperty("--course-on-accent",d?"#0b1020":"#ffffff")}catch(e){}})();`;

function breadcrumbs(crumbs) {
  if (!crumbs || !crumbs.length) return null;
  const items = [["SAT", "/"], ...crumbs];
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + url })),
  };
}

function headTags(p, extraLd = []) {
  const url = SITE + p.path;
  const tags = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}">`,
  ];
  if (p.noindex) tags.push(`<meta name="robots" content="noindex">`);
  else tags.push(`<link rel="canonical" href="${url}">`);
  if (!p.noindex) tags.push(
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${BRAND}">`,
    `<meta property="og:title" content="${esc(p.title.replace(/ \| My Rough Page$/, ""))}">`,
    `<meta property="og:description" content="${esc(p.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SITE}${SHARE_IMAGE}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(SHARE_ALT)}">`,
    `<meta property="og:locale" content="en_US">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  );
  const data = [breadcrumbs(p.crumbs), ...extraLd].filter(Boolean);
  if (!p.noindex) data.forEach((d) => tags.push(ld(d)));
  return tags.join("\n");
}

function siteLd() {
  return [
    { "@context": "https://schema.org", "@type": "WebSite", name: "SAT · My Rough Page", url: SITE + "/", inLanguage: "en",
      description: "Free digital SAT prep: lessons, practice questions and full-length practice tests.",
      publisher: { "@type": "Organization", name: BRAND, url: "https://myroughpage.com/" } },
    { "@context": "https://schema.org", "@type": "Organization", name: BRAND, url: "https://myroughpage.com/",
      logo: SITE + "/assets/brand/apple-touch-icon.png", email: "support@myroughpage.com" },
  ];
}

function faqLd(faq) {
  return {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.more ? f.a + " " + f.more : f.a } })),
  };
}

// The 30 skills by area, read from assets/sat.js so there is one list.
function readSkills() {
  const m = read("assets/sat.js").match(/const SKILLS=(\{[\s\S]*?\n\});/);
  if (!m) throw new Error("SKILLS not found in assets/sat.js");
  return Function(`return ${m[1]}`)();
}

// One page per lesson, added to PAGES. The lesson's words live in src/lessons/<slug>.js,
// its title and description in LESSONS (tools/pages.js).
function lessonPages() {
  const SKILLS = readSkills(), order = ["craft", "info", "conv", "expr", "alg", "adv", "psda", "geo"];
  const all = order.flatMap((id) => SKILLS[id].map((s) => ({ id, slug: s[0], name: s[1] })));
  // LESSONS_PARTIAL=1 builds only the lessons that have a data file (for drafts; never for a release).
  const have = (l) => fs.existsSync(path.join(ROOT, "src/lessons", l.slug + ".js"));
  return LESSONS.filter((l) => have(l) || !process.env.LESSONS_PARTIAL).map((l) => {
    const i = all.findIndex((s) => s.slug === l.slug);
    if (i < 0) throw new Error(`${l.slug} is not a skill in assets/sat.js`);
    const sk = all[i], areaPage = PAGES.find((p) => p.page === "topic-" + sk.id);
    const data = require(path.join(ROOT, "src/lessons", l.slug + ".js"));
    const nx = all[i + 1] && ["craft", "info", "conv", "expr"].includes(all[i + 1].id) === ["craft", "info", "conv", "expr"].includes(sk.id) ? all[i + 1] : null;
    const ch = CHAPTERS.map((c) => [c.slug, require(path.join(ROOT, "src/chapters", c.slug + ".js"))]).find(([, d]) => d.lesson === l.slug);
    const lesson = { ...data, slug: l.slug, name: sk.name, chapter: ch ? [ch[0], ch[1].h1] : null,
      area: { name: areaPage.area, path: areaPage.path, skills: SKILLS[sk.id].map((s) => [s[0], s[1]]) },
      next: data.next === null ? null : nx ? [nx.slug, nx.name] : null };
    const url = `/lessons/${l.slug}.html`;
    return { path: url, file: url.slice(1), page: "lesson", nav: "study", title: l.title, description: l.description,
      crumbs: [["Study", "/study/"], [areaPage.area, areaPage.path], [sk.name, url]], lesson };
  });
}

// One page per chapter at /study/chapters/<slug>/, drawn by assets/chapter.js from src/chapters/<slug>.js.
function chapterPages() {
  const m = read("assets/sat.js").match(/const CHAPTERS_READY=(\[[^\]]*\]);/);
  const ready = m ? JSON.parse(m[1]) : [];
  const want = CHAPTERS.map((c) => c.slug);
  if (ready.slice().sort().join() !== want.slice().sort().join()) throw new Error(`CHAPTERS_READY in assets/sat.js (${ready}) must match CHAPTERS in tools/pages.js (${want})`);
  return CHAPTERS.map((c) => {
    const areaPage = PAGES.find((p) => p.page === "topic-" + c.area);
    if (!areaPage) throw new Error(`${c.slug}: unknown area ${c.area}`);
    const data = require(path.join(ROOT, "src/chapters", c.slug + ".js"));
    const url = `/study/chapters/${c.slug}/`;
    const chapter = { ...data, slug: c.slug, area: { name: areaPage.area, path: areaPage.path } };
    return { path: url, page: "chapter", nav: "study", title: c.title, description: c.description,
      crumbs: [["Study", "/study/"], [areaPage.area, areaPage.path], [data.h1, url]], chapter };
  });
}

// One page per cheat sheet at /study/cheat-sheets/<slug>/, drawn by assets/cheatsheet.js.
function sheetPages() {
  return CHEATSHEETS.map((c) => {
    const data = require(path.join(ROOT, "src/cheatsheets", c.slug + ".js"));
    const url = `/study/cheat-sheets/${c.slug}/`;
    return { path: url, page: "cheatsheet", nav: "study", title: c.title, description: c.description,
      crumbs: [["Study", "/study/"], [c.name, url]], sheet: { ...data, slug: c.slug } };
  });
}

// One checkpoint quiz per area at /study/checkpoints/<area slug>/, drawn by assets/checkpoint.js.
function checkpointPages() {
  const m = read("assets/sat.js").match(/const CHECKPOINTS_READY=(\[[^\]]*\]);/);
  const ready = m ? JSON.parse(m[1]) : [];
  const want = CHECKPOINTS.map((c) => c.area);
  if (ready.slice().sort().join() !== want.slice().sort().join()) throw new Error(`CHECKPOINTS_READY in assets/sat.js (${ready}) must match CHECKPOINTS in tools/pages.js (${want})`);
  const chData = CHAPTERS.map((c) => [c.slug, require(path.join(ROOT, "src/chapters", c.slug + ".js"))]);
  return CHECKPOINTS.map((c, i) => {
    const areaPage = PAGES.find((p) => p.page === "topic-" + c.area);
    const data = require(path.join(ROOT, "src/checkpoints", c.area + ".js"));
    const url = areaPage.path.replace("/study/", "/study/checkpoints/");
    const skills = data.skills.map(([slug, name]) => { const ch = chData.find(([, d]) => d.lesson === slug); return [slug, name, ch ? ch[0] : null]; });
    for (const q of data.items) if (!skills.some((s) => s[0] === q.skill)) throw new Error(`checkpoint ${c.area}: unknown skill ${q.skill}`);
    const nx = CHECKPOINTS[i + 1] && CHECKPOINTS[i + 1].sec === c.sec ? PAGES.find((p) => p.page === "topic-" + CHECKPOINTS[i + 1].area) : null;
    const checkpoint = { ...data, skills, area: { id: c.area, name: areaPage.area, path: areaPage.path },
      next: nx ? [nx.area, nx.path.replace("/study/", "/study/checkpoints/")] : null };
    return { path: url, page: "checkpoint", nav: "study", title: c.title, description: c.description,
      crumbs: [["Study", "/study/"], [areaPage.area, areaPage.path], ["Checkpoint", url]], checkpoint };
  });
}

function sheetLd(p) {
  return { "@context": "https://schema.org", "@type": "LearningResource", name: p.sheet.h1, description: p.description,
    url: SITE + p.path, inLanguage: "en-US", isAccessibleForFree: true, learningResourceType: "Reference sheet",
    educationalLevel: "High school", provider: { "@type": "Organization", name: BRAND, url: "https://myroughpage.com/" } };
}

function quizLd(p) {
  return { "@context": "https://schema.org", "@type": "Quiz", name: p.checkpoint.h1, description: p.description,
    url: SITE + p.path, inLanguage: "en-US", isAccessibleForFree: true, educationalLevel: "High school",
    about: { "@type": "Thing", name: "SAT " + p.checkpoint.area.name },
    provider: { "@type": "Organization", name: BRAND, url: "https://myroughpage.com/" } };
}

function chapterLd(p) {
  return { "@context": "https://schema.org", "@type": "LearningResource", name: p.chapter.h1, description: p.description,
    url: SITE + p.path, inLanguage: "en-US", isAccessibleForFree: true, learningResourceType: "Interactive textbook chapter",
    educationalLevel: "High school", timeRequired: `PT${p.chapter.minutes}M`, teaches: p.chapter.h1,
    about: { "@type": "Thing", name: "SAT " + p.chapter.area.name },
    provider: { "@type": "Organization", name: BRAND, url: "https://myroughpage.com/" } };
}

function lessonLd(p) {
  return { "@context": "https://schema.org", "@type": "LearningResource", name: p.lesson.h1, description: p.description,
    url: SITE + p.path, inLanguage: "en-US", isAccessibleForFree: true, learningResourceType: "Interactive lesson",
    educationalLevel: "High school", teaches: p.lesson.name,
    about: { "@type": "Thing", name: "SAT " + p.lesson.area.name },
    provider: { "@type": "Organization", name: BRAND, url: "https://myroughpage.com/" } };
}

function renderPage(shell, p, main, extraLd) {
  let html = shell
    .replace("{{HEAD}}", () => headTags(p, extraLd))
    .replace("{{THEME_BOOT}}", () => THEME_BOOT)
    .replace("{{FONTS}}", () => read("assets/fonts/core.css").trim())
    .replace("{{V_CSS}}", hash("assets/sat.css"))
    .replace("{{V_JS}}", hash("assets/sat.js"))
    .replace("{{V_ACCT}}", hash("assets/account/account.js"))
    .replace("{{PAGE}}", p.page)
    .replace("{{MAIN}}", () => main);
  if (p.nav) html = html.replace(`data-r="${p.nav}">`, `data-r="${p.nav}" class="on" aria-current="page">`);
  if (p.lesson) {
    const data = JSON.stringify(p.lesson).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, (c) => (c === "\u2028" ? "\\u2028" : "\\u2029"));
    html = html.replace("</head>", () => `<link rel="stylesheet" href="/assets/lesson.css?v=${hash("assets/lesson.css")}">\n</head>`)
      .replace('<script src="/assets/sat.js', () => `<script>window.LESSON=${data};</script>\n<script src="/assets/lesson.js?v=${hash("assets/lesson.js")}" defer></script>\n<script src="/assets/sat.js`);
  }
  if (p.chapter) {
    const data = JSON.stringify(p.chapter).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, (c) => (c === "\u2028" ? "\\u2028" : "\\u2029"));
    html = html.replace("</head>", () => `<link rel="stylesheet" href="/assets/lesson.css?v=${hash("assets/lesson.css")}">\n<link rel="stylesheet" href="/assets/chapter.css?v=${hash("assets/chapter.css")}">\n</head>`)
      .replace('<script src="/assets/sat.js', () => `<script>window.CHAPTER=${data};</script>\n<script src="/assets/chapter.js?v=${hash("assets/chapter.js")}" defer></script>\n<script src="/assets/sat.js`);
  }
  if (p.sheet) {
    const data = JSON.stringify(p.sheet).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, (c) => (c === "\u2028" ? "\\u2028" : "\\u2029"));
    html = html.replace("</head>", () => `<link rel="stylesheet" href="/assets/lesson.css?v=${hash("assets/lesson.css")}">\n<link rel="stylesheet" href="/assets/cheatsheet.css?v=${hash("assets/cheatsheet.css")}">\n</head>`)
      .replace('<script src="/assets/sat.js', () => `<script>window.SHEET=${data};</script>\n<script src="/assets/cheatsheet.js?v=${hash("assets/cheatsheet.js")}" defer></script>\n<script src="/assets/sat.js`);
  }
  if (p.checkpoint) {
    const data = JSON.stringify(p.checkpoint).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, (c) => (c === "\u2028" ? "\\u2028" : "\\u2029"));
    html = html.replace("</head>", () => `<link rel="stylesheet" href="/assets/lesson.css?v=${hash("assets/lesson.css")}">\n<link rel="stylesheet" href="/assets/chapter.css?v=${hash("assets/chapter.css")}">\n<link rel="stylesheet" href="/assets/checkpoint.css?v=${hash("assets/checkpoint.css")}">\n</head>`)
      .replace('<script src="/assets/sat.js', () => `<script>window.CHECKPOINT=${data};</script>\n<script src="/assets/checkpoint.js?v=${hash("assets/checkpoint.js")}" defer></script>\n<script src="/assets/sat.js`);
  }
  if (p.strategy) html = html.replace('<script src="/assets/sat.js', () => `<script src="/assets/strategies.js?v=${hash("assets/strategies.js")}" defer></script>\n<script src="/assets/sat.js`);
  return html;
}

// A full-length practice test page.
function testLd(p) {
  return { "@context": "https://schema.org", "@type": "LearningResource", name: p.testInfo.name, description: p.description,
    url: SITE + p.path, inLanguage: "en-US", isAccessibleForFree: true, learningResourceType: "Practice test",
    educationalLevel: "High school", timeRequired: `PT${Math.floor(p.testInfo.minutes / 60)}H${p.testInfo.minutes % 60}M`,
    assesses: p.testInfo.assesses, about: { "@type": "Thing", name: "SAT" },
    provider: { "@type": "Organization", name: BRAND, url: "https://myroughpage.com/" } };
}

// Strategy guides are articles written for this site.
function articleLd(p) {
  return { "@context": "https://schema.org", "@type": "Article", headline: p.article.headline, description: p.description,
    url: SITE + p.path, mainEntityOfPage: SITE + p.path, inLanguage: "en-US", isAccessibleForFree: true,
    datePublished: "2026-12-04", dateModified: p.updated || TODAY, image: SITE + SHARE_IMAGE,
    author: { "@type": "Organization", name: BRAND, url: "https://myroughpage.com/" },
    publisher: { "@type": "Organization", name: BRAND, url: "https://myroughpage.com/" } };
}

function serve() {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon" };
  const server = http.createServer((req, res) => {
    let u = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (u.endsWith("/")) u += "index.html";
    const f = path.join(ROOT, u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

function sitemap() {
  const pages = PAGES.filter((p) => !p.noindex);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${p.updated || TODAY}</lastmod></url>`).join("\n")}\n</urlset>\n`;
}

(async () => {
  const shell = read("src/shell.html");
  PAGES.push(...testPages(), ...lessonPages(), ...chapterPages(), ...sheetPages(), ...checkpointPages());
  const extraFor = (p) => (p.path === "/" ? siteLd() : p.lesson ? [lessonLd(p)] : p.chapter ? [chapterLd(p)] : p.sheet ? [sheetLd(p)] : p.checkpoint ? [quizLd(p)] : p.article ? [articleLd(p)] : p.testInfo ? [testLd(p)] : []);
  // 1. Write every page with an empty main, so the script can render it.
  for (const p of PAGES) write(fileFor(p), renderPage(shell, p, "", extraFor(p)));

  // 2. Render each page in a browser and keep what the script put in <main>.
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const errors = [];
  for (const p of PAGES) {
    let main = p.html || "", faq = null;
    if (p.prerender !== false) {
      const page = await ctx.newPage();
      page.on("pageerror", (e) => errors.push(`${p.path}: ${e.message}`));
      await page.goto(base + (p.file ? "/" + p.file : p.path), { waitUntil: "load" });
      await page.waitForFunction(() => document.querySelector("#app").children.length > 0);
      main = await page.evaluate(() => {
        document.querySelectorAll("#app .rise").forEach((el) => el.classList.remove("in", "done"));
        return document.querySelector("#app").innerHTML;
      });
      if (p.faq) faq = faqLd(await page.evaluate(() => FAQ));
      await page.close();
    }
    p.updated = pageDate(p, main);
    const extra = faq ? [faq] : extraFor(p);
    write(fileFor(p), renderPage(shell, p, main, extra));
    console.log(`built ${fileFor(p)}`);
  }
  await browser.close();
  server.close();

  // 3. Sitemap.
  write("sitemap.xml", sitemap());
  for (const k of Object.keys(DATES)) if (!PAGES.some((p) => p.path === k)) delete DATES[k];
  write(DATES_FILE, JSON.stringify(Object.fromEntries(Object.entries(DATES).sort()), null, 1) + "\n");
  console.log("wrote sitemap.xml");
  if (errors.length) { console.error("Script errors while rendering:\n" + errors.join("\n")); process.exit(1); }
})();
