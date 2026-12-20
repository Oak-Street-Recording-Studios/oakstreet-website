# Notes for Claude

- Owner: Dan (Oak Street Recording Studios). Changes are requested in plain language; make them on a branch and open a PR so Netlify builds a preview. Never push straight to `main`.
- Content lives in Astro content collections (`src/content.config.ts`). Prefer editing Markdown/JSON content over page code.
- New photos go in `src/assets/images/<section>/` as JPEG, max 2400px on the long side. Always write real alt text.
- New page: add `src/pages/<name>.astro` using `layouts/Base.astro`, then add it to `nav` in `src/data/site.ts` if it should be a menu tab.
- Music: add an entry to `src/content/music.json` with `id`, `title`, `artist`, `url` (Spotify, YouTube, SoundCloud, or a Bandcamp EmbeddedPlayer link). When the first entry is added, also add `{ label: 'Music', href: '/music' }` to the menu.
- Merch checkout is Stripe Payment Links: set `stripeLink` in the product file. Empty means the page shows an "Email to order" button. Use `soldOut` for sizes that run out.
- When renaming or removing a page, add a 301 in `public/_redirects`.
- Copy written for the site should sound human and avoid em dashes.
- Run `npm run build` before opening a PR; it must pass.
