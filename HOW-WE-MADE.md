# How we made it

1. **Brief and references.** The structure, quality bar and interactions come from the NOOLAM saree showcase. Every section was rebuilt for a Radha-Krishna poshak and shringar store (`reference/style-reference/`).
2. **Client designs as references only.** The 11 Instagram photos in `reference/screenshots/` define the real Kridha work: colours, gota, pearls, chakra silhouettes. They are used as references for image generation and are never placed on the site.
3. **House style.** "Peacock & Kumkum" palette, Inter Tight headlines with a kumkum→gold gradient on the second half, Cormorant italic accents, Tiro Devanagari Hindi and Rozha One for Hindi, and gota-scallop dividers between sections.
4. **Reverence first.** Respectful names (Laddu Gopal ji, Thakur ji, Radha Rani…), poshak/vastra/shringar wording, sound off by default, and no deity imagery in playful places. Until the generated photos arrive, deities are never hand-drawn: placeholders show the poshak, mukut and bansuri on a singhasan.
5. **Artwork engine.** One SVG renderer (`src/components/art/PoshakArt.tsx`) draws chakra, kamal, frill, lehenga, patka, jhula, chunri and yugal silhouettes with fabric textures (satin, velvet, brocade, net, cotton, woollen, tissue) and work layers (gota, pearl, stone, zari, sequin). It powers every placeholder and the live Custom Poshak Studio.
6. **Image pipeline.** `Photo` swaps in an AI-generated still as soon as the file exists, read at build time by `src/lib/assets.ts`. `scripts/check-images.mjs` keeps `IMAGES-MANIFEST.md` up to date. There is no video anywhere: all motion (parallax, Ken Burns, cross-fades, reel stories, petals, snow) is CSS or Framer Motion on still images.
7. **Section by section.** Each section was built, run, screenshotted in headless Chrome at desktop (1600 px) and mobile (390 px) widths, compared with the NOOLAM reference, and refined: chakra segment layering, nav pill stacking, mobile viewport overflow, rail detail position and headline wrapping.
8. **Commerce without a backend.** The bag, wishlist and preferences persist in localStorage. Checkout composes a WhatsApp order message. Razorpay sits behind a flag.

**Tools:** Claude Code, Next.js, Tailwind CSS, Framer Motion, Lenis, Zustand, headless Chrome for visual checks, and image models (Gemini / Imagen / Midjourney) for the stills.
