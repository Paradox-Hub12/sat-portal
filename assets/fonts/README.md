# Fonts

Self-hosted copies of Google Fonts (all under the SIL Open Font License 1.1), so pages don't wait on a
second website before they can show text.

- `core.css`: Kalam, Lexend, Plus Jakarta Sans, Source Serif 4, JetBrains Mono. `tools/build-pages.js` puts
  these rules inline in every page's head; Lexend and Plus Jakarta Sans (latin) are preloaded.
- `pastel.css`, `arena.css`, `easy.css`: fonts for the Pastel and Arena looks and the easier-reading font,
  loaded only when someone picks them.

Each file covers one script (latin, latin-ext, greek...) by `unicode-range`, so a browser downloads only what a page uses.
