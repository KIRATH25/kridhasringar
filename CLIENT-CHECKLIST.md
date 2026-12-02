# Client checklist: Kridha Sringar

Everything below is a placeholder until Kridha Sringar confirms it. **Nothing here has been invented on the live site.** Empty contact fields are simply hidden.

## Contact and business (`src/data/site.ts`)
- [ ] **WhatsApp number** (`whatsappNumber`, e.g. `919876543210`). Until it is set, every WhatsApp button opens WhatsApp and lets the buyer choose the chat.
- [ ] **Email** (`email`): shown in the footer once set.
- [ ] **City / address** (`city`): shown in the footer once set; also add it to the JSON-LD in `src/app/page.tsx`.
- [ ] **Final domain** (`url`, currently `https://kridhasringar.in`): used for OpenGraph, JSON-LD and shared links.
- [ ] **Original logo file**: the SVG in `src/components/ui/Logo.tsx` is recreated from the business card.

## Products and prices (`src/data/products.ts`, `src/data/content.ts`, `src/data/utsav.ts`)
- [ ] **All prices are demo prices** for the 12 poshak and each piece of a set (poshak, pagdi, patka, mala). Sets are priced 10 % below their pieces. The site shows a "Demo prices" note.
- [ ] Discounts on Utsav cards (−8 % to −12 %).
- [ ] **Names, fabric and work** of the 12 poshak: written from the photos (e.g. "Gulabi Gota Shringar Set", "Prem Gulab Poshak"). Correct anything that is not right.

## Sizes (`src/components/sections/JhulaRail.tsx` → `SizeGuide`)
- [ ] **Size chart** for Laddu Gopal ji No. 0–6 (seated height, base width). The current table is indicative only and is marked as such on the site.
- [ ] Which products come in which sizes (`sizes` per product).

## Festivals (`src/data/utsav.ts`)
- [ ] **Verify festival dates every year.** The table holds approximate 2027–2028 dates.
- [ ] Order lead time (`ORDER_LEAD_DAYS`, currently 15 days) used for "Order by … for delivery".

## Promise and reviews
- [ ] Confirm the four promise tiles: Handmade with Bhakti · Gentle on Thakur ji · Custom Sizes · Ships Across India.
- [ ] **Real customer reviews/screenshots, with permission**, for the bhakts' wall (`src/components/sections/Promise.tsx`, cards marked `data-todo`). Never invent testimonials.

## Checkout
- [ ] Razorpay: set `flags.razorpayCheckout` to `true` once an account exists, then wire the payment call in `src/components/layout/Global.tsx`.

## Images and reels
- [ ] **Instagram links for the 5 Leela Reels** (`src/data/content.ts` → `reels` → `instagram`): Yamuna Teal Jhulan · Mor Pankh Shringar · Phool Bangla Jhula · Gulabi Jhulan · Laal Chunri Darshan.
- [ ] New poshak photos: see "Admin: add a new poshak" in `IMAGES-TODO.md`.
- [ ] Background bhajan: confirm the client has the right to use this recording on the website.
