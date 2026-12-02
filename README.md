# Kridha Sringar (कृधा श्रृंगार): website

Handmade poshak and shringar for Laddu Gopal ji, Radha Rani, Shri Krishna, Mata Rani, Ram ji and every deity in your mandir.
Instagram: [@kridhasringar1107](https://www.instagram.com/kridhasringar1107)

<p>
<img src="docs/screenshots/00-gate.png" width="49%">
<img src="docs/screenshots/01-hero.png" width="49%">
<img src="docs/screenshots/02-moods.png" width="49%">
<img src="docs/screenshots/03-darshan.png" width="49%">
<img src="docs/screenshots/04-pick.png" width="49%">
<img src="docs/screenshots/05b-rail-hover.png" width="49%">
<img src="docs/screenshots/06-detail.png" width="49%">
<img src="docs/screenshots/mobile-gate.png" width="24%">
<img src="docs/screenshots/mobile-hero.png" width="24%">
<img src="docs/screenshots/mobile-rail.png" width="24%">
<img src="docs/screenshots/08-reels.png" width="49%">
<img src="docs/screenshots/09-utsav.png" width="49%">
<img src="docs/screenshots/10-custom.png" width="49%">
<img src="docs/screenshots/11-saptahik.png" width="49%">
<img src="docs/screenshots/13-promise.png" width="49%">
</p>


## Run it

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
python scripts/prepare-assets.py "e:/ks/noolam-saree-showcase-main/refrence"   # rebuild images + audio
```

Stack: Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Zustand (bag, wishlist and preferences saved to localStorage).

## Sections

| § | Section | File |
|---|---|---|
| – | Welcome screen: Enter with / without sound (curtains part to reveal the darshan) | `src/components/layout/EntryGate.tsx` |
| 4.1 | Hero: the Radha Krishna darshan, glass navbar with mute button, kumkum ticker | `src/components/sections/HeroClient.tsx` |
| 4.2 | Six Moods: shikhara arches with kalash and bell | `sections/SixMoods.tsx` |
| 4.3 | Shringar Darshan: 8 looks and "In this shringar" bundle | `sections/ShringarDarshan.tsx` |
| 4.4 | Pick a Poshak: tilting card fan | `sections/PickPoshak.tsx` |
| 4.5–4.6 | Jhula Rail and Rail Detail: brass rail, ghantis, size guide, WhatsApp | `sections/JhulaRail.tsx` |
| 4.8 | Leela Reels: Instagram reels on a 3D arc | `sections/LeelaReels.tsx` |
| 4.9 | Utsav Collection: auto-centres the next festival | `sections/Utsav.tsx`, `data/utsav.ts` |
| 4.10 | Custom Poshak Studio: live SVG builder, PNG and WhatsApp | `sections/CustomStudio.tsx` |
| 4.11 | Saptahik Shringar: 7-day wheel | `sections/Saptahik.tsx` |
| 4.13 | Kridha Promise and bhakts' wall | `sections/Promise.tsx` |
| 4.14 | Footer | `sections/Footer.tsx` |
| Global | Bag drawer and WhatsApp checkout, wishlist, toasts, floating WhatsApp, gold cursor, background bhajan | `layout/Global.tsx`, `layout/Navbar.tsx` |

All text is in `src/data/i18n.ts` (EN / हिंदी). All products, looks, reels and festivals are in `src/data/`.

## Images and sound

All images are the client's real photos, prepared for speed by `scripts/prepare-assets.py` (WebP, poshak cut out of each set photo, text removed). The background bhajan plays only after the visitor taps **Enter with sound** on the welcome screen, and the speaker button at the top mutes or unmutes it at any time. Leela Reels play the client's real **Instagram reels** (links in `src/data/content.ts`).

- [IMAGES-TODO.md](IMAGES-TODO.md): which photo goes where, re-running the script, and how the admin adds a new poshak
- [CLIENT-CHECKLIST.md](CLIENT-CHECKLIST.md): everything the client must confirm (phone, email, prices, sizes, dates, reels, reviews)

Process: [HOW-WE-MADE.md](HOW-WE-MADE.md) · Prompts: [PROMPTS.md](PROMPTS.md)
