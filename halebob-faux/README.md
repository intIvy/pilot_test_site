# Hale Bob — Faux Storefront (Ask Ella widget test site)

A minimal Next.js App Router clone of halebob.no's architecture for testing the
Ask Ella widget. Content on product pages renders **client-side** (with a
`Laster...` loading state) so your widget's `MutationObserver` mount path is
actually exercised, just like production.

## Pages
- `/` — home with Shop dropdown
- `/product/kjoler-Aoife-65AT610A-Pink-PNK` — dress
- `/product/skjort-Ambrosia-63EP420A-White-WHT` — skirt
- `/product/jeans-Blake-ODEN510B-Black-BLK` — jeans (numeric sizing)

## Widget hook points
- Anchor: `#ask-ella-anchor` (between size selector and "Legg i handlekurven")
- SKU/slug: `data-product-sku` / `data-product-slug` on `.pdp`
- Size selector: `#size-selector`, buttons `.size-btn`
- Size chart: "Størrelsesdiagram" button → modal `.modal table`
- Accordions: `.accordion-item` (Egenskaper / Materialer / Mål / Vaskeanvisninger)

Drop your real widget into `public/widget.js` (replaces the placeholder), or
point the `<script>` in `app/layout.js` at your Cloudflare Pages URL.

## Run locally
```
npm install
npm run dev
```

## Deploy: GitHub → Vercel
```
git init
git add .
git commit -m "Faux Hale Bob test site"
git branch -M main
git remote add origin https://github.com/<you>/halebob-faux.git
git push -u origin main
```
Then on vercel.com: **Add New → Project → Import** the repo. Framework is
auto-detected as Next.js; no env vars needed. Click **Deploy**.
