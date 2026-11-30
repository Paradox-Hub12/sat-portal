#!/usr/bin/env node
// Builds every page of the site from src/shell.html + assets/sat.js, with the page's
// content already in the HTML (so search engines and slow phones see it without waiting
// for the script), its own title, description, share preview and structured data.
// Also adds head tags to the lesson pages and writes sitemap.xml.
//
// Run from the repo root:  node tools/build-pages.js
// Needs Playwright (Chromium) to pre-render the pages.

const fs = require("fs");
const path = require("path");
const http = require("http");
const crypto = require("crypto");
const { chromium } = require("playwright");
const { SITE, BRAND, PAGES, LESSONS } = require("./pages.js");

const ROOT = path.resolve(__dirname, "..");
const SHARE_IMAGE = "/assets/og/sat-share.png";
const SHARE_ALT = "SAT by My Rough Page: free lessons and full-length practice tests";

const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };
const hash = (f) => crypto.createHash("sha1").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 10);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
const fileFor = (p) => p.file || (p.path === "/" ? "index.html" : p.path.replace(/^\//, "") + "index.html");

// Sets light/dark and the accent color before the page paints, so there is no flash.
// Keep the colors in step with ACC in assets/sat.js.
const THEME_BOOT = `(function(){try{var r=document.documentElement,m=localStorage.getItem("sat-mode"),a=localStorage.getItem("sat-accent");if(m==="dark"||m==="light")r.setAttribute("data-theme",m);var A={blue:["#1d4ed8","#e7eefd","#8fb0ff","#1b2742"],teal:["#0f766e","#dcf3f0","#5eead4","#13302f"],violet:["#6d28d9","#efe8fd","#b9a4fb","#272044"],green:["#15803d","#e2f4e7","#6ee79a","#15301f"],rose:["#be123c","#fde7ec","#fb8aa0","#391a24"],orange:["#c2410c","#fdeadf","#fda36b","#3a2416"]},c=A[a];if(!c)return;var d=m==="dark"||(m!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches),s=r.style;s.setProperty("--course-accent",d?c[2]:c[0]);s.setProperty("--course-accent-text",d?c[2]:c[0]);s.setProperty("--course-tint",d?c[3]:c[1]);s.setProperty("--course-on-accent",d?"#0b1020":"#ffffff")}catch(e){}})();`;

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
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

function renderPage(shell, p, main, extraLd) {
  let html = shell
    .replace("{{HEAD}}", () => headTags(p, extraLd))
    .replace("{{THEME_BOOT}}", () => THEME_BOOT)
    .replace("{{V_CSS}}", hash("assets/sat.css"))
    .replace("{{V_JS}}", hash("assets/sat.js"))
    .replace("{{PAGE}}", p.page)
    .replace("{{MAIN}}", () => main);
  if (p.nav) html = html.replace(`data-r="${p.nav}">`, `data-r="${p.nav}" class="on" aria-current="page">`);
  return html;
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

// Fixes old links in lesson pages (../index.html#study) to the real addresses.
const LEGACY = { home: "/", intro: "/sat-guide/", study: "/study/", test: "/practice-tests/", results: "/practice-tests/results/", calculator: "/calculator/", formulas: "/calculator/" };
function fixLessonLinks(html, topicPaths) {
  return html.replace(/(?:\.\.\/)?index\.html#([a-z-]+)/g, (m, h) => {
    if (LEGACY[h]) return LEGACY[h];
    if (h.startsWith("topic-") && topicPaths[h]) return topicPaths[h];
    return m;
  });
}

function buildLesson(l, topicPaths) {
  let html = read(l.file);
  const p = { ...l, path: "/" + l.file };
  const block = `<!-- seo:start (added by tools/build-pages.js) -->\n${headTags(p)}\n<!-- seo:end -->`;
  if (html.includes("<!-- seo:start")) html = html.replace(/<!-- seo:start[\s\S]*?<!-- seo:end -->/, () => block);
  else html = html.replace(/<title>[^<]*<\/title>/, () => block);
  html = fixLessonLinks(html, topicPaths);
  write(l.file, html);
}

function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [...PAGES.filter((p) => !p.noindex).map((p) => p.path), ...LESSONS.map((l) => "/" + l.file)];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`;
}

(async () => {
  const shell = read("src/shell.html");
  // 1. Write every page with an empty main, so the script can render it.
  for (const p of PAGES) write(fileFor(p), renderPage(shell, p, "", p.path === "/" ? siteLd() : []));

  // 2. Render each page in a browser and keep what the script put in <main>.
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const errors = [];
  for (const p of PAGES) {
    let main = "", extra = p.path === "/" ? siteLd() : [];
    if (p.prerender !== false) {
      const page = await ctx.newPage();
      page.on("pageerror", (e) => errors.push(`${p.path}: ${e.message}`));
      await page.goto(base + (p.file ? "/" + p.file : p.path), { waitUntil: "load" });
      await page.waitForFunction(() => document.querySelector("#app").children.length > 0);
      main = await page.evaluate(() => {
        document.querySelectorAll("#app .rise").forEach((el) => el.classList.remove("in", "done"));
        return document.querySelector("#app").innerHTML;
      });
      if (p.faq) extra = [faqLd(await page.evaluate(() => FAQ))];
      await page.close();
    }
    write(fileFor(p), renderPage(shell, p, main, extra));
    console.log(`built ${fileFor(p)}`);
  }
  await browser.close();
  server.close();

  // 3. Lessons and sitemap.
  const topicPaths = Object.fromEntries(PAGES.filter((p) => p.page.startsWith("topic-")).map((p) => [p.page, p.path]));
  for (const l of LESSONS) { buildLesson(l, topicPaths); console.log(`updated ${l.file}`); }
  write("sitemap.xml", sitemap());
  console.log("wrote sitemap.xml");
  if (errors.length) { console.error("Script errors while rendering:\n" + errors.join("\n")); process.exit(1); }
})();
