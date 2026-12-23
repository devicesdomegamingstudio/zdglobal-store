# ZD Global — Store README (for the owner)

A static, animated e-commerce site. No backend needed — orders go via **WhatsApp**.

## Pages
- `index.html` — animated dark hero, moving marquee, bestsellers
- `products.html` — catalog with category filter
- `product.html?id=...` — 360° viewer + retail/wholesale toggle
- `cart.html` — cart → "Confirm order on WhatsApp"
- `wholesale.html` — bulk pricing
- `reseller.html` — affiliate program + your referral link
- `request.html` — custom item request (WhatsApp)
- `about.html` — shipping, sizes, FAQ

## Edit your store
1. **Products:** open `js/data.js`. Each product has `price` (retail) and `wholesale` (bulk). Add new items by copying a block. For **Caps / Jewelry / Makeup**, just add products with `group:"Caps"` etc.
2. **Real images:** replace the emoji (`image:"👕"`) with `image:"assets/tshirt1.jpg"` and put files in `/assets`. Update `frames:[...]` (array of 360° photo URLs) and `video:"assets/clip.mp4"` for model clips.
3. **WhatsApp number:** in `js/data.js` set `whatsapp:"92300XXXXXXX"` (digits only, with country code).
4. **Brand name:** change `STORE.name` in `js/data.js`; the animated logo is rendered in `js/main.js`.

## Make it live (hosting)
- Easiest: drag the `store/` folder to **Netlify Drop** (free) or **GitHub Pages**.
- Buy a domain (e.g. GoDaddy/Pakistan) and point it.
- All order/payment happens on WhatsApp, so no payment gateway is required to start.

## Notes
- Currency switch is client-side (USD/GBP/EUR/AED/PKR). For live rates, update `STORE.rates`.
- Reseller attribution uses `?ref=CODE` saved in the browser — for real tracking you'd add a simple backend/Google Sheet.

## Current promotion — BIG SALE (2026-12-23)
Homepage and every page header carry a BIG SALE strip: **UP TO 60% OFF** — Pakistan Only hoodies & sweatshirt at **Rs 1,499** (compare-at Rs 3,200). Sale items are **🇵🇰 Pakistan only**, delivered anywhere in Pakistan for **Rs 280**. The cart, checkout and WhatsApp order message switch to Pakistan delivery automatically for all-Pakistan-only carts. Countdown on the homepage runs to **2027-01-06 23:59 PKT** (edit `end` in `js/home.js`). Compare-at strikethrough renders automatically when a product has `oldPrice` (see the `pk-hoodie-*` / `la-dolce-vita-*` entries in `js/data.js`).
