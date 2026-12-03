# Kridha Sringar (कृधा श्रृंगार): website

Handmade poshak and shringar for Laddu Gopal ji, Radha Rani, Shri Krishna, Mata Rani, Ram ji and every deity in your mandir.

**Live site:** https://kirath25.github.io/kridhasringar/
Instagram: [@kridhasringar1107](https://www.instagram.com/kridhasringar1107)

## Run it

```bash
npm install
npm run dev      # http://localhost:3000 (phones on the same Wi-Fi: http://<your-PC-IP>:3000)
npm run build    # static site in out/
python scripts/prepare-assets.py "<folder with the client's photos and bg-sound.aac>"   # rebuild images + audio
```

Stack: Next.js 15 (static export) · TypeScript · Tailwind CSS v4 · Framer Motion · Zustand (bag, wishlist and preferences saved to localStorage).

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).
Repo **Settings → Pages → Source** must be **GitHub Actions**.

## Sections

| Section | File |
|---|---|
| Welcome screen: Enter with / without sound | `src/components/layout/EntryGate.tsx` |
| Hero: the Radha Krishna darshan, navbar with mute button, ticker | `src/components/sections/HeroClient.tsx` |
| Six Moods | `sections/SixMoods.tsx` |
| Shringar Darshan: looks and "In this shringar" bundle | `sections/ShringarDarshan.tsx` |
| Pick a Poshak: tilting card fan | `sections/PickPoshak.tsx` |
| Jhula Rail and detail: size guide, WhatsApp | `sections/JhulaRail.tsx` |
| Leela Reels: Instagram reels | `sections/LeelaReels.tsx` |
| Utsav Collection | `sections/Utsav.tsx`, `data/utsav.ts` |
| Custom Poshak Studio | `sections/CustomStudio.tsx` |
| Saptahik Shringar: 7-day wheel | `sections/Saptahik.tsx` |
| Kridha Promise | `sections/Promise.tsx` |
| Footer | `sections/Footer.tsx` |
| Bag + WhatsApp checkout, wishlist, toasts, floating WhatsApp, background bhajan | `layout/Global.tsx`, `layout/Navbar.tsx` |

All text is in `src/data/i18n.ts` (EN / हिंदी). Products, looks, reels and festivals are in `src/data/`. Contact details (WhatsApp, email, city) are in `src/data/site.ts`.

- [IMAGES-TODO.md](IMAGES-TODO.md): which photo goes where, and how to add a new poshak
- [CLIENT-CHECKLIST.md](CLIENT-CHECKLIST.md): what the client still has to confirm
