# Oak Street Recording Studios website

The website for [Oak Street Recording Studios](https://www.oakstreet.music) in Patchogue, NY. It's built with [Astro](https://astro.build) and hosted on Netlify. Every change goes through a pull request, and Netlify posts a preview link on each one so you can check it before it goes live. Merging to `main` publishes the site.

## Where things live

| To change... | Edit this |
|---|---|
| Top menu tabs, email, address, social links, contact form choices | `src/data/site.ts` |
| A gear page (text and photos) | `src/content/gear/<name>.md` |
| A studio room | `src/content/rooms/<name>.md` |
| Merch (price, sizes, sold out sizes, Stripe link) | `src/content/products/<name>.md` |
| Testimonials on the homepage | `src/content/testimonials/<name>.md` |
| Music players on the "Recorded at Oak Street" page | `src/content/music.json` |
| Homepage, About, Location, Contact | `src/pages/*.astro` |
| Photos | `src/assets/images/<section>/` |
| Old Squarespace links that redirect | `public/_redirects` |
| Colors and fonts | `src/styles/global.css` |

Photos can be added at full camera size. The build resizes and compresses them automatically.

## Working on it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```
