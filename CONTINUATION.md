# NORTHLOOM store — continuation notes

This archive contains the current store files as of 7 December 2026. Extract it and use the files as the starting point for future work.

## Owner's direction
- A colorful, attention-grabbing, animated clothing store based in the UAE, aimed at customers internationally, including Africa, America and Europe.
- The owner will provide actual product photographs later and wants AI model imagery and 360-degree product views. Accurate 360-degree views require appropriate images from multiple angles; the current site does not generate these automatically.
- WhatsApp: +92 300 611 4899 and +971 54 758 0781. Both numbers are for WhatsApp, not calling. These are configured in `js/data.js`.
- Owner wants hover-to-zoom on every product photo; product detail images support hover zoom and a touch-accessible zoom button. Keep this for future products.
- Owner requested removal of all sample products. Keep only products supplied by the owner; organize precise named categories when their product catalog is complete.
- The T-Shirts shop filter must include both T-Shirts and Polo Shirts, regardless of brand; use a single T-Shirts filter rather than a separate Polo Shirts filter.
- Future categories shown as coming soon: makeup, jewelry, electronics, gadgets, shoes and skincare. Clothing remains the main focus.
- The owner wants the site publicly live; this archive is a static website, not a deployed site. The prior Arena preview is temporary. Hosting, domain and payment/order arrangements still need to be verified and configured.

## Files and limitations
- `index.html`, `css/home.css`, `js/home.js`: colorful animated homepage.
- `js/data.js`: store settings and product data. Product prices, ratings and claims need the owner's verification before launch. Existing AI-generated editorial images are illustrative, not necessarily the owner's merchandise.
- `js/main.js`: shared header, footer and cart functionality. Orders use WhatsApp; there is no integrated payment processor.
- Real 360-degree frames and product videos are not yet available for all products. Existing product content and other pages should be reviewed for accuracy before accepting orders.
- Contact email, shipping terms, returns, and other commercial details need confirmation.
- Preview locally with `python3 -m http.server 8000` in this directory.

A pull request was previously opened at https://github.com/devicesdomegamingstudio/northloom-store/pull/1. Later local changes in this archive may not be included in that pull request.

- Owner supplied clothing categories and canopy covers, listed in `SHOP_CATEGORIES` in `js/data.js`. Homepage has a moving category strip and shop has a category sidebar (horizontal on mobile). Empty categories say Coming Soon; assign products to matching `shopCategories` only when details are confirmed.

## BIG SALE propagation — 2026-12-23 (second pass, on current remote)
Work was redone on top of the current remote branch (the local snapshot was stale — the remote already had the Pakistan Only section, Next trousers, Pepco baby, Digital Designs, GTM analytics and SEO). Added:
- Compare-at pricing on all 11 Pakistan Only items (Rs 3,200 → Rs 1,499): `oldPrice` in data.js; strikethrough on grid (mPKR-aware) and PDP with a SAVE Rs 1,701 pill (`.compare-at`, `.save-pill` in style.css).
- Five new Pakistan Only products listed 2026-12-23 (not previously on the store): Atlanta 98 Ivory, plain dusty Mauve, Nothing To Declare black, Rhinestone Heather Grey, and the pink LA DOLCE VITA crewneck sweatshirt. AI male+female model imagery included; real garment photos in galleries; rs 1,499 each.
- Homepage BIG SALE banner (`.sale-blast` in index.html + home.css): marquee, spinning “UP TO 60% OFF” badge, pulsing BIG SALE headline, giant outlined ZD GLOBAL, SVG spinning countdown ring (ends 2027-01-06 23:59 PKT; `js/home.js`).
- Site-wide: animated sale strip injected into the shared header (js/main.js) + footer callout (`foot-sale`); products.html sale explainer; wholesale excludes sale items; about.html delivery + retail/wholesale notes; announcement bar now BIG SALE.
- Old /tmp arena-coding-uploads flat-lays were traced back into assets/img/{atlanta-hoodie,mauve-hoodie,nothing-to-declare-hoodie,rhinestone-hoodie,la-dolce-vita-sweatshirt}/.
