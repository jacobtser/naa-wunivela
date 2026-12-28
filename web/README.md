# Naa-Wuni Vela website (Next.js)

The shop and story site for Naa-Wuni Vela, built with Next.js 16, TypeScript, Tailwind CSS 4 and Motion.
It is a static export: `npm run build` writes plain HTML, CSS and JS to `out/`, which any static host can serve.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

- Content (products, prices, team, reviews, contact details) lives in `src/lib/data.ts`.
- Orders and contact messages post to the same Formspree form as before, then orders hand off to WhatsApp (`src/lib/orders.ts`).
- The bag is kept in the browser under `nwv_cart_v1` (`src/lib/cart.ts`).
- Old links such as `order.html?product=shea-butter-250g` still work (`public/order.html`).
- To host under a sub-path (GitHub Pages project site), build with `BASE_PATH=/naa-wunivela`.
