# Images and sound: how they work

All images on the site are the client's real photos from `e:\ks\noolam-saree-showcase-main\refrence`, prepared for speed by `scripts/prepare-assets.py`. That script converts them to WebP, removes text and badges, cuts each poshak out of its set photo, and covers the small corner marks.

| Where | File(s) | From |
|---|---|---|
| Welcome screen (curtained stage) | `public/images/hero/stage.webp` | hero-parallax.png |
| Hero darshan | `public/images/hero/hero.webp` (+ `og.jpg` for link previews) | hero-1.png |
| Six Moods + Leela Reels covers | `public/images/moods/*.webp` | mood-1…5.png, jhulla.png, hero-1.png (Radha Rani crop) |
| 12 poshak, every section | `public/images/poshak/NN-name.webp` (full set) and `NN-name-poshak.webp` (poshak only, on the rail) | real-dress1…12.png |
| Shringar piece thumbnails | `public/images/poshak/pieces/NN-kind.webp` | cut from the set photos |
| Background bhajan | `public/audio/bhajan.m4a` (5.4 MB, streams; was 21 MB) | bg-sound.aac |

Total: about 12 MB on disk. A phone downloads only about 0.6 MB on first load, because images load as you scroll, in the size the screen needs. The bhajan loads only if the visitor taps "Enter with sound".

## Re-run after changing the reference photos

```bash
python scripts/prepare-assets.py "e:/ks/noolam-saree-showcase-main/refrence"
npm run build
```

## Admin: add a new poshak

1. Save its photo with a **transparent background** in `public/images/poshak/`, e.g. `13-kesariya-poshak.webp` (PNG works too).
2. Add one entry at the end of `src/data/products.ts` (copy an existing one: id, slug, name, Hindi name, category, fabric, work, colour, story and the price of each piece).
3. Run `python scripts/prepare-assets.py --manifest-only` (records the image size), then `npm run build`.

The new poshak then appears on the Jhula Rail, in the filters, the bag, the Google product data and any section you list it in.

## Reels

Leela Reels play the client's real Instagram reels. Paste each link (e.g. `https://www.instagram.com/reel/AbC123xyz/`) in `src/data/content.ts` → `reels` → `instagram: ""`. While a link is empty, tapping the reel opens the @kridhasringar1107 profile.
