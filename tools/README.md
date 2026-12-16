# How the SAT site is built

Every page is a real HTML file so search engines can find and rank it.

- `src/shell.html`: the shared page frame (head, header, footer).
- `assets/sat.css`, `assets/sat.js`: shared styles and script for every page (cached by the browser).
- `tools/pages.js`: the list of pages with each page's address, title, description and breadcrumbs.
- `tools/build-pages.js`: builds every page with its content already in the HTML, builds the 30 lesson pages from `src/lessons/`, and writes `sitemap.xml`.

After changing any of these, run from the repo root:

    node tools/build-pages.js

Adding a page: add it to `tools/pages.js` (and a view in `assets/sat.js` if it is a new kind of page), then rebuild.
Lessons: there is one lesson per skill (30 in all). Each lesson's content is a data file in
`src/lessons/<slug>.js`. The build turns it into `lessons/<slug>.html`, and `assets/lesson.js` plus
`assets/lesson.css` draw the steps (warm-up, basics, practice, worked example, your turn, check,
10-question drill, takeaway). Answer positions are reshuffled on every visit so no letter is above 35%
of a set and no letter appears 3 times in a row.

Editing a lesson: change its file in `src/lessons/`, then run

    node tools/check-lessons.js
    node tools/build-pages.js

`check-lessons.js` checks every lesson for missing parts, broken answer keys, drill mix and wording rules.

Checking tests: after adding or changing a test, run

    node tools/check-tests.js

It checks module sizes and times, answer keys, that explanations name choices as "Choice X" (so shuffled answers stay right),
and grid-in answer length, and prints the easy/medium/hard mix of every path. `--all` also lists passages outside 25 to 150 words.

Checking scores: after adding or changing a test, or changing `SCORE` in `assets/sat.js`, run

    node tools/check-scoring.js            # add --table for score tables, --sim for simulated accuracy

It runs the site's own scoring code on every test and path and flags scores that drop as more answers are
right, an easier path that tops out above 680 or below 520, and a harder path whose floor is too high.
How scoring works: `docs/sat-test-playbook.md`, section 3.

Skills in tests: questions in `tests/*.json` name their skill in many ways. `SKILL_RULES` in `assets/sat.js` maps each
label to its lesson, so the score report and study plan can link to it. After adding or changing a test, run

    node tools/check-skills.js
The lesson's title and description live in `LESSONS` in `tools/pages.js`.

SEO checklist for every new page: real address, unique title, a useful description, breadcrumbs,
links to and from related pages, and a sitemap entry (automatic). No thin or keyword-stuffed pages.

Chapters: the long-form companion to a lesson ("read it properly"), at `/study/chapters/<slug>/`. Each chapter's words
are a data file in `src/chapters/<slug>.js`; its title, description and Study area live in `CHAPTERS` in `tools/pages.js`.
`assets/chapter.js` plus `assets/chapter.css` (and the shared question styles in `assets/lesson.css`) draw the page: header,
"In short", key ideas, numbered sections with labs (balance, steps, slider, compare), worked examples, traps, a
self-check whose choices are reshuffled with balanced keys on every visit, and a two-sentence takeaway. Write every
chapter in the site's own words and examples; reference material is for knowledge only.

Strategy guides: `assets/strategies.js` draws the pages under `/strategies/` (pages with `strategy: true` in `tools/pages.js`; `article` adds Article markup).

The link preview image is `assets/og/sat-share.png`, made from `tools/share-image.html` with `node tools/make-share-image.js`.

## Cheat sheets

Two printable one-page sheets at `/study/cheat-sheets/math/` and `/study/cheat-sheets/reading-writing/`.
Words live in `src/cheatsheets/<slug>.js` (sections of `[term, html]` cards, optional `table`); the list and SEO text are `CHEATSHEETS` in `tools/pages.js`.
`assets/cheatsheet.js` draws them and `assets/cheatsheet.css` styles them, including print (3 columns, no header or buttons). Rebuild with `node tools/build-pages.js`.

## Checkpoints

One mixed quiz per area at `/study/checkpoints/<area slug>/` (12 questions, easy to hard, a score per skill at the end).
Questions live in `src/checkpoints/<area id>.js` (`answer` is the index as written; the page reshuffles choices with the 35% / no-3-in-a-row rule).
List and SEO text: `CHECKPOINTS` in `tools/pages.js`; also add the area id to `CHECKPOINTS_READY` in `assets/sat.js` (the build fails if they differ).
`assets/checkpoint.js` draws them, `assets/checkpoint.css` styles them. Best scores are saved in localStorage as `sat-cp-<area id>` and shown on the area page.

Accounts (optional sign-in): `assets/account/account.js` draws the Sign in box and account menu and keeps progress in
step with the person's account (Firebase project myroughpage-12d32, one account for every My Rough Page site). It
loads only after a tap on Sign in, or when the browser is already signed in (`mrp-acct` in localStorage). Which keys
sync and how two copies are merged (lists joined, best scores kept, nothing lost) is in the ACCOUNT section at the
end of `assets/sat.js`. The same `account.js` is in the myroughpage-home repo (its Account page): change both together.
Database rules: `firestore.rules` in myroughpage-home. `assets/account/firebase.js` is the Firebase SDK, bundled with

    npm i firebase esbuild && npx esbuild tools/firebase-entry.js --bundle --format=esm --minify --legal-comments=none --outfile=assets/account/firebase.js

Page dates: `tools/page-dates.json` keeps each page's last-changed date and a fingerprint of its words. The build
moves a date to today only when that page's words change, and uses the dates for `<lastmod>` in the sitemap and
`dateModified` in structured data. Commit the file with the pages. Don't edit dates by hand.

Fonts are self-hosted in `assets/fonts/` (see the README there). Don't add Google Fonts links back.
