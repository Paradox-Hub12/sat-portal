# How the SAT site is built

Every page is a real HTML file so search engines can find and rank it.

- `src/shell.html`: the shared page frame (head, header, footer).
- `assets/sat.css`, `assets/sat.js`: shared styles and script for every page (cached by the browser).
- `tools/pages.js`: the list of pages with each page's address, title, description and breadcrumbs.
- `tools/build-pages.js`: builds every page with its content already in the HTML, adds head tags to the lessons, and writes `sitemap.xml`.

After changing any of these, run from the repo root:

    node tools/build-pages.js

Adding a page: add it to `tools/pages.js` (and a view in `assets/sat.js` if it is a new kind of page), then rebuild.
Adding a lesson: put it in `lessons/`, add it to `LESSONS` in `tools/pages.js` and in `assets/sat.js`, then rebuild.

SEO checklist for every new page: real address, unique title, a useful description, breadcrumbs,
links to and from related pages, and a sitemap entry (automatic). No thin or keyword-stuffed pages.

The link preview image is `assets/og/sat-share.png`, made from `tools/share-image.html` with `node tools/make-share-image.js`.
