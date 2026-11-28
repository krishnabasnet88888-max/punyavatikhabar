# पुण्यवती खबर — static site

## Deploy
Cloudflare Pages: build command none, output directory `/`. Drag-and-drop or connect the repo.

## Publish a story
1. Write in the source language (Nepali for local, English for world).
2. Copy `ne/panauti/heritage-plan-advances.html` to the new slug.
3. Create the twin file in the other language folder with the same slug.
4. Update in BOTH files: title, description, canonical, hreflang, og tags, JSON-LD, body.
5. Add both URLs to `sitemap.xml` and the relevant news sitemap with hreflang pairs.
6. Purge cache.

## Rules
- Slugs identical across languages. Never publish one side alone.
- Every story: key-points list, one named source, author byline, dateModified on update.
- Images 1200×675 minimum, alt text in the story's own language.
- Corrections: edit in place, add a note, bump dateModified.

## Replace before launch
- [ ] domain in canonical/hreflang/sitemaps/robots/llms.txt
- [ ] Facebook + TikTok URLs in `assets/js/parts.js`
- [ ] email in contact.html, advertise rates, masthead names, registration numbers
- [ ] `logo-512.png` and `og-default.jpg` (real files)
- [ ] newsletter endpoint in `assets/js/site.js`
- [ ] GA4 + Search Console