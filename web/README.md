# Naa-Wuni Vela website

The shop and story site for Naa-Wuni Vela, built with Next.js 16, TypeScript, Tailwind CSS 4 and Motion.
It is a static export: `npm run build` writes plain HTML, CSS and JS to `out/`, which any static host can serve.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

## Pages

Home (landing and top products), Products, one page per product (`/products/pure-shea-butter/`, `/products/whipped-shea-butter/`), About (tabs: story, team, impact, supporters), Contact (with questions and answers), Order, Privacy, and a 404 page. The build also writes `sitemap.xml`, `robots.txt` and `manifest.webmanifest`.

## Moving to your own domain

The address is one setting. Links, the sitemap, `robots.txt`, search-engine data and sharing cards all follow it.

1. At your domain registrar, point the domain at GitHub Pages: for `www`, a CNAME record to `jacobtser.github.io`; for the bare domain, A records to GitHub Pages' addresses (see GitHub's "Managing a custom domain" page).
2. In the repository: Settings > Secrets and variables > Actions > Variables, add `CUSTOM_DOMAIN` with the domain, for example `www.example.com`.
3. Settings > Pages > Custom domain: enter the same domain, save, and tick "Enforce HTTPS" once GitHub offers it.
4. Run the "Deploy site to GitHub Pages" workflow (or push to `main`).
5. Add the domain to the chat backend's allowed sites: set `NAAWUNI_CHAT_ORIGINS=https://www.example.com` on the AWS and Render backends, then redeploy them. Until then the chat gives its built-in answers.
6. In Google Search Console, add the new domain and submit `https://www.example.com/sitemap.xml`.

For a local build at a domain root: `SITE_URL=https://www.example.com npm run build`. Under a sub-path: `BASE_PATH=/naa-wunivela SITE_URL=https://jacobtser.github.io/naa-wunivela npm run build`.

## Where things live

- Content (products, prices, team, reviews, questions, contact details): `src/lib/data.ts`.
- Site name and address: `src/lib/site.ts`. Page titles, sharing cards and search-engine data: `src/lib/seo.tsx`.
- Orders and contact messages post to the same Formspree form as before, then orders hand off to WhatsApp (`src/lib/orders.ts`).
- The chat calls the Nikola AI backend (`src/lib/assistant.ts`) and falls back to built-in answers.
- The bag is kept in the browser under `nwv_cart_v1` (`src/lib/cart.ts`).
- Old links such as `order.html?product=shea-butter-250g` still work (`public/order.html`).
