# IMAGE PROMPTS — KRIDHA SRINGAR

> **Update:** the built website now needs only **1 hero image + 1 photo per poshak** (12 now, 16 later), each reused across all sections, and the reels are the client's real Instagram reels. The exact current list, with ready prompts, is in `IMAGES-MANIFEST.md` and at `/image-guide`. The longer list below is kept as a reference for extra lifestyle shots.

**Every image on the website is an AI-generated, photorealistic, high-quality still image.** Nothing on the site is a video, and none of the client's original screenshots are placed on the site. Those screenshots are design references only.

Use **image models only** (Nano Banana / Gemini image, Imagen, Midjourney, Firefly or similar). Do **not** use video models (Veo, Flow video, Sora, Runway). Where a **Ref** is given, attach that photo from `reference/screenshots/` as a reference image so the real Kridha design (colours, gota, pearls, stone work, silhouette) is kept.

---

## Lines to add to every prompt

**Realism line (every prompt):**
`photorealistic still photograph, shot on a full-frame camera with a 100mm macro or 85mm lens, tack-sharp focus, true-to-life fabric weave, crisp gota lace, real pearls and stones catching the light, natural depth of field, high dynamic range, 8k detail`

**Product line (every product prompt):**
`ultra-detailed product photography, soft warm studio light, gentle natural shadow, respectful devotional styling`

**Reverence line (every prompt showing a deity):**
`depicted with devotion and respect, serene divine expression, traditional Vrindavan murti style`

**Negative line (every prompt):**
`no video frame, no motion blur, no smeared or soft AI look, no CGI or 3D-render shine, no plastic texture, no cartoon, no illustration, no painting, no warped jewellery, no extra or deformed hands, no garbled text, no watermark, no logo, no Instagram overlay`

**Output rules:** at least 2048 px on the long side (hero 3840 px), high-quality JPG (PNG for transparent cut-outs). Regenerate any image that looks soft, blurry or artificial. Record each file in `IMAGES-MANIFEST.md`.

---

## HERO

**H1: Main hero (21:9, 3840×1646)** → `public/images/hero/hero-image.jpg` · Ref: 08
> Wide landscape photograph of a grand ancient Vrindavan-style temple of carved pink sandstone and white marble, standing in lush green land beside the Yamuna river at golden hour. Kadamba trees, peacocks on the steps, strings of marigold torans, large brass bells, hundreds of glowing diyas along the stairs, a soft haze of incense and warm volumetric sunbeams. Inside the open central sanctum, under a carved jharokha arch, stand beautiful marble murtis of Shri Radha Rani and Shri Krishna, dressed in an ornate royal poshak of ice-blue and navy-blue satin with silver gota lace, floral embroidery, pearl belts and pearl latkans. Krishna ji wears a peacock-feather mukut and holds a bansuri; Radha Rani wears a silver crown and dupatta. Behind them is a large pleated fan-shaped satin backdrop in navy and ice blue. Composition: the deities sit slightly right of centre, with a clear darker area on the left third for a headline. Rich colour, luxury devotional mood. + realism, reverence and negative lines

**H1a: Parallax layer, background:** the same scene with **only the sky, landscape and temple architecture** (empty sanctum), 21:9, still image.
**H1b: Parallax layer, deities:** Radha Krishna in the same poshak and sanctum framing, on a **plain background** for cut-out, still image.
**H1c: Parallax layer, foreground:** hanging marigold garlands and brass bells across the top and sides, plus marigold petals on the floor edge, **plain background** for cut-out, 21:9, still image.

> The hero "comes alive" only through CSS/Framer Motion on these stills (parallax, Ken Burns, petals, diya glow). **No hero video.**

**OG: Social share image (1200×630)** → `public/images/hero/og-image.jpg`: a crop of H1 with clear space for the logo.

---

## CATALOGUE: CLIENT DESIGNS (C1–C11) → `public/images/products/<slug>.jpg` (4:5 front, plus a 4:5 back view `<slug>-back.jpg`)
Clean photorealistic remakes of the client's real pieces, with no hands, phones, cards, Instagram text or cluttered backgrounds.
`[PRODUCT] for Laddu Gopal ji, front view, centred on an ivory seamless backdrop, the exact design of the reference photo.` + realism, product and negative lines (+ reverence line when a deity is shown)

- **C1 Peeli Phool Bangla Jhula Set:** yellow silk-flower canopy jhula, red velvet seat, hanging pearl strings. Ref 01
- **C2 Yamuna Teal Pearl Poshak:** teal satin round poshak, pearl rosettes, silver lace, with the golden-bell jhula. Ref 02
- **C3 Mor Pankh Banarasi Poshak + Pagdi:** kesariya-and-green banarasi, peacock-feather pagdi, gold lace. Ref 03
- **C4 Gota Rani Pink Poshak + White Net Pagdi:** rani-pink gota leheriya, mint layer, pink tassel. Ref 04
- **C5 Kumkum Chakra Poshak:** magenta-and-mehendi-green 16-segment chakra, stone work, pearl mor-mukut pagdi. Ref 05 (leave out the business card)
- **C6 Haldi Mor Brocade Chakra Poshak:** mustard and peacock-teal brocade, pearl clusters, kundan. Ref 06
- **C7 Raas Jamuni Kamal Poshak:** purple velvet lotus petals, pearl latkans. Ref 07
- **C8 Yugal Jodi Royal Ice-Blue Poshak Set:** Radha Krishna murtis in ice-blue and navy satin, floral embroidery, pearl belt, pleated fan backdrop. Ref 08 (no "POV" text)
- **C9 Mata Rani Laal Chunri Shringar:** red-and-green chunri set, pearl-flower mala, pleated backdrop, bright even light. Ref 09
- **C10 Ram Naam Patka:** rani-pink satin, white beaded "राम राम", gold fringe, flat lay. Ref 10 (the Devanagari beads must be spelled correctly; regenerate if not)
- **C11 Maharani Birthday Lehenga:** sky-blue sequin net, pearl latkans, tulle frill. Ref 11 (no "Birthday dress" text)

---

## SIX MOODS (M1–M6) → `public/images/moods/mood-0X.jpg` (portrait 9:16, subject centred for the arch crop)
`Laddu Gopal ji / deity in a beautiful home mandir, styled for the mood [MOOD], wearing [DESIGN], soft warm cinematic light, shallow depth of field.` + realism, reverence and negative lines

- **M1 Phool Bangla:** a yellow flower-canopy jhula with red velvet, marigold and jasmine strings. Ref 01
- **M2 Yamuna Teal:** a teal pearl poshak on a golden-bell jhula, soft morning light. Ref 02
- **M3 Mor Pankh Royal:** a kesariya banarasi poshak with a peacock pagdi, peacock feathers in a brass vase. Ref 03
- **M4 Gota Leheriya:** a rani-pink gota poshak, pink roses, lace and gota spools. Ref 04
- **M5 Mata Rani Chunri:** Mata Rani in a red chunri shringar, kalash, diyas, red hibiscus. Ref 09
- **M6 Radha Rani Lehenga:** Radha Rani in a sky-blue sequin lehenga, white flowers, soft pastel light. Ref 11

---

## SHRINGAR DARSHAN LOOKS (L1–L8) → `public/images/looks/look-0X.png` (4:5, cut-out on ivory)
Each prompt: `Laddu Gopal ji brass murti seated on a small red velvet singhasan, full shringar: [LOOK], front view, centred, plain ivory seamless background, soft floor shadow.` + realism, product, reverence and negative lines

- **L1 Mor Pankh Banarasi:** kesariya-and-green banarasi poshak, peacock-feather pagdi with a pearl brooch, green bead mala, gold kundal, bansuri. Ref 03
- **L2 Yamuna Teal Pearl:** teal satin round poshak with pearl rosettes, silver lace, peacock-feather mukut with blue stones, pearl mala. Ref 02
- **L3 Gota Rani:** rani-pink gota poshak on a mint layer, white net pagdi with a jewelled flower brooch, pink silk tassel, pearl mala. Ref 04
- **L4 Kumkum Chakra:** magenta-and-mehendi-green 16-segment chakra poshak with stone motifs, pearl-studded peacock pagdi. Ref 05
- **L5 Haldi Mor Brocade:** mustard and peacock-teal brocade chakra poshak, pearl clusters, kundan, gold lace. Ref 06
- **L6 Raas Jamuni Kamal:** purple velvet lotus-petal poshak, pearl latkans, gold cord lace, matching velvet mukut. Ref 07
- **L7 Pitambar Banke Bihari:** bright yellow satin poshak with gold gota, yellow pagdi with mor pankh, tulsi mala.
- **L8 Sardi Seva:** hand-knit marigold-and-ivory woollen poshak, matching knitted topi with a pom-pom, tiny shawl.

**T: Piece thumbnails** → `public/images/looks/pieces/<look>-<piece>.jpg` (1:1, ivory background, macro product shot): pagdi, mor-pankh mukut, bansuri, pearl mala, kundal, kardhani, payal and patka, each in the colours of its look. + realism, product and negative lines

---

## PICK A POSHAK CUT-OUTS (P1–P8) → `public/images/products/cutout-*.png` (transparent PNG, 3:4)
`A single handmade Laddu Gopal round poshak laid flat and slightly tilted, as if floating, [DESIGN], on a plain seamless background for clean cut-out.` + realism, product and negative lines. Remove the background from the generated image and save it as a transparent PNG.

- **P1 Makhan Mishri:** ivory and cream satin with pearl and gold gota work
- **P2 Mor Mukut:** peacock-teal satin with mor-pankh print panels and gold lace
- **P3 Kesariya:** saffron velvet with zardozi and gold scallop lace
- **P4 Raas Jamuni:** purple velvet lotus petals, pearl latkans. Ref 07
- **P5 Gota Rani:** rani-pink gota leheriya layered on mint. Ref 04
- **P6 Haldi Mor:** mustard and teal brocade chakra. Ref 06
- **P7 Yamuna Neel:** royal-blue satin with silver gota and pearl rosettes
- **P8 Kumkum Chakra:** magenta and mehendi-green chakra with stone motifs. Ref 05

**Rail hangers:** every rail product (all 24), each **hanging from a small maroon velvet hanger with a gold hook**, front view, plain background, cut out to transparent PNG (`rail-<slug>.png`). Also make a matching back view for the Front/Back toggle (`rail-<slug>-back.png`). + realism, product and negative lines

---

## DARSHAN FILM STILLS (F1–F6) → `public/images/reels/film-0X-16x9.jpg` and `film-0X-9x16.jpg`
The "film" is a slideshow of these stills, animated with Ken Burns and cross-fades in code. Generate each in **both 16:9 and 9:16**, with the subject safely centred so both crops work.
`Cinematic photograph, [SCENE], warm golden light, rich colour, film-like grading but perfectly sharp.` + realism and negative lines (+ reverence line when a deity is shown)

- **F1:** sandhya aarti in a home mandir, a brass diya plate glowing in front of Laddu Gopal ji in a royal poshak. Ref 03
- **F2:** close-up of hands hand-stitching silver gota lace onto teal satin, threads and pearls on a wooden table
- **F3:** Radha Krishna murtis in ice-blue royal poshak under a carved arch, petals in the air (frozen sharp, not blurred). Ref 08
- **F4:** a finished chakra poshak spread on a velvet singhasan beside marigolds and a brass bell. Ref 05
- **F5:** Mata Rani in a red chunri shringar lit by rows of diyas. Ref 09
- **F6:** a Kridha gift box opened to show a folded poshak with gold ribbon and rose petals

---

## LEELA REELS (R1–R5, 3 stills each) → `public/images/reels/reel-0X-a.jpg`, `-b.jpg`, `-c.jpg` (9:16, 1440×2560)
Each "reel" is an Instagram-story-style sequence of **three still images** (a = wide, b = medium, c = macro detail), animated in code. Clean images with no baked-in text.
`Vertical 9:16 photograph, [REEL] — [FRAMING], natural home-mandir setting, warm light.` + realism and negative lines (+ reverence line)

- **R1 Maharani's Birthday Lehenga** (Ref 11): a wide shot of Radha Rani in a sky-blue sequin net lehenga among pastel balloons and white flowers · medium on the lehenga and pearl latkans · macro of the sequins and tulle frill
- **R2 Ram Naam Patka** (Ref 10): the patka on Ram ji with saffron flags · medium on the beaded राम राम · macro of the pearls and gold fringe
- **R3 Mata Rani Ka Shringar** (Ref 09): a wide view of Mata Rani's darbar with diyas · medium of the chunri and pearl-flower mala · macro of the gota and pearls
- **R4 Tu Mera Ho Gaya** (Ref 08): a wide shot of the Yugal Jodi in ice-blue royal poshak before the pleated fan backdrop · medium of the faces and crowns · macro of the floral embroidery and pearl belt
- **R5 Phool Bangla Jhula** (Ref 01): a wide shot of the yellow flower-canopy jhula · medium of Laddu Gopal ji on red velvet · macro of the silk flowers and pearl strings

**Reel covers:** use frame `a` of each reel as its card cover.

---

## UTSAV COLLECTION (U1–U8) → `public/images/utsav/utsav-*.jpg` (3:4, arch-friendly, lifestyle in a home mandir)
`Laddu Gopal ji murti in a beautifully decorated home mandir, wearing [POSHAK], festival decor: [DECOR], warm natural light, shallow depth of field.` + realism, reverence and negative lines

- **U1 Janmashtami Royal:** saffron velvet zardozi poshak with mor mukut · makhan matki, jhula, midnight diyas, marigold
- **U2 Radhashtami Rani:** Radha Rani in a rani-pink bandhani lehenga and chunri · lotus flowers, pink rose petals
- **U3 Jhulan Utsav Hariyali:** green-and-yellow leheriya poshak · flower-decked jhula, green leaves, monsoon light
- **U4 Sharad Purnima Chandni:** white and silver tissue poshak, crescent-moon mukut · moonlight, kheer bowl, white flowers
- **U5 Navratri Mata Rani:** Mata Rani in a red-and-green chunri shringar · red chunri, kalash, jowar sprouts, diyas. Ref 09
- **U6 Diwali Annakut Gold:** gold tissue poshak with diya borders · rangoli, diyas, annakut sweets
- **U7 Holi Phaag:** white satin poshak with gulal-colour sequins · soft gulal powder in pastel bowls, pichkari
- **U8 Ram Navami Pitambar:** yellow pitambar with dhanush-baan embroidery and the Ram Naam patka · saffron flags, tulsi. Ref 10

---

## SARDI SEVA (S1–S3) → `public/images/products/sardi-*.jpg`
+ realism and negative lines (+ reverence line for S1)
- **S1:** Laddu Gopal ji in a hand-knit marigold-and-ivory woollen poshak with a knitted topi and tiny shawl, beside a small brass angithi glowing warm, cosy winter mandir.
- **S2:** Maroon velvet Kashmiri-style poshak with faux-fur trim and gold tilla embroidery, flat lay on a pashmina shawl.
- **S3:** Wide banner (21:7): a winter mandir at dawn, soft mist, diya glow, woollen poshak sets folded on a brass thali, space for text on the left. (Any snowfall on the site is a code particle layer, not part of the image.)

---

## NEW CATALOGUE PRODUCTS (N) → `public/images/products/<slug>.jpg` (4:5 front, ivory background, plus `<slug>-back.jpg`)
`[PRODUCT] for Laddu Gopal ji, front view on an ivory seamless background.` + realism, product and negative lines
- Holi Phaag White Poshak · Sharad Purnima Chandni Poshak · Jhulan Hariyali Leheriya Poshak · Janmashtami Kesariya Royal Velvet · Pitambar Banke Bihari Poshak · Makhan Chor Daily Cotton Set of 3 (pastel prints, folded) · Shayan Seva Night Poshak (soft muslin, tiny moon and stars print) · Pichwai Kamal Print Poshak (cream, hand-painted pink lotus and cows, pichwai art style) · Diwali Annakut Gold Tissue Poshak · Radha Rani Bandhani Lehenga + Chunri · Ram Navami Pitambar with dhanush-baan embroidery · Radhe Radhe Pearl Patka (white beaded "राधे राधे" on rani pink, gold fringe; Ref 10) · Shringar Accessory Set (mukut, bansuri, kundal, kardhani, payal, mala arranged on velvet) · Mor Pankh Raas Leela Poshak · Sardi Hand-knit Woollen Poshak + Topi + Shawl · Sardi Velvet Kashmiri Poshak

---

## LIFESTYLE STILLS (LS1–LS10) → `public/images/lifestyle/ls-XX.jpg` (portrait 3:4)
Used in the Darshan Film side columns and the Bhakts' wall fallback. All generated; no client screenshots.
+ realism and negative lines (+ reverence line where a deity is shown)
- **LS1:** hands stitching gota onto satin
- **LS2:** a tray of pearls, stones and lace spools
- **LS3:** a devotee's hands placing a mukut on Laddu Gopal ji
- **LS4:** a poshak hanging on a brass jhula in window light
- **LS5:** folded poshak sets tied with gold ribbon in a Kridha gift box
- **LS6:** marigold and rose petals on a velvet singhasan
- **LS7:** Laddu Gopal ji in a teal pearl poshak on a golden-bell jhula (Ref 02)
- **LS8:** a rani-pink gota poshak and white net pagdi on a carved wooden stand (Ref 04)
- **LS9:** a purple velvet lotus poshak beside lotus flowers in a brass urli (Ref 07)
- **LS10:** a mustard-teal brocade chakra poshak with pearl clusters, flat lay on silk (Ref 06)
