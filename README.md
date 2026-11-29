# robot-commissioning-ebook — official page for the field guide

Static landing page for *자동화로봇 시운전·티칭 현장 생존 가이드* (Korean) and
*Field Guide to Industrial Robot Commissioning and Teaching* (English).
Published with GitHub Pages from the `main` branch, repository root.

- Korean (default): `/` → `index.html`
- English: `/en/` → `en/index.html`

No build step, no dependencies, no third-party scripts or fonts.

## Filling in the purchase links

All three purchase links live in one file: `assets/config.js`.

```js
window.EBOOK_CONFIG = {
  kmongUrl: "",          // Korean edition on Kmong
  gumroadUrl: "",        // Gumroad profile / product
  gumroadSampleUrl: ""   // $0 sample PDF on Gumroad
};
```

While a value is an empty string the matching buttons show “곧 공개 · Coming soon”
(“Coming soon” on the English page) and scroll to the pricing section. Fill the URL,
commit and push — the buttons become live links on both pages. Nothing else needs editing.

## Editing the sample quiz

Each question is an `<article class="q" data-answer="b">` block in `index.html` / `en/index.html`.
`data-answer` holds the key of the correct option (`a`, `b`, `c`). The explanation inside
`<div class="feedback">` is shown after the reader answers, and each explanation ends with
the book section it comes from.

## Files

```
index.html                 Korean page
en/index.html              English page
assets/style.css           both pages
assets/app.js              language switch, purchase links, quiz
assets/config.js           purchase links (the only file to edit for go-live)
assets/img/                cover, preview figures, OG images, favicon
robots.txt, sitemap.xml    search engine files
```
