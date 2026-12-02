# MASTER PROMPT — KRIDHA SRINGAR (कृधा श्रृंगार) WEBSITE

> Paste everything below this line into Antigravity (Claude). The `reference/` folder from the zip must already be extracted in the project root.

---

You are building a premium, award-level e-commerce showcase website for a real client: **KRIDHA SRINGAR (कृधा श्रृंगार)**, a handmade devotional-fashion store famous on Instagram (**@kridhasringar1107**) for **poshak (dresses) and shringar for Laddu Gopal ji, Radha Rani ji, Shri Krishna ji, Mata Rani, Ram ji and all Hindu deities**.

The layout, interaction ideas and section structure come from an existing project, **"NOOLAM — Kanchipuram Silk Saree Website"** (repo: github.com/alagappan567/noolam-saree-showcase). **This is NOT a saree store.** Keep NOOLAM's structure, quality bar and interaction ideas, but rebuild every section for a Radha-Krishna poshak and shringar store. Then go further than NOOLAM: this should feel like the best devotional brand website on the internet.

## ⚠️ Image rule (applies to the whole site)

**Every image on the website is an AI-generated, photorealistic, high-quality still image.** That covers every poshak, every shringar piece, every deity look, every mood, reel, utsav and lifestyle shot, and the hero.

- **Still images only, no video.** Do not use or generate `.mp4`, `.webm`, GIFs or AI video (Veo, Flow video, Sora, Runway and similar). Any motion on the site (Ken Burns zoom, parallax, slideshow cross-fades, petals, reel-style auto-advance) is CSS/Framer Motion animation applied to still images.
- **Realistic, not "AI-video-like".** Every image must look like a real studio or lifestyle photograph: sharp focus, true fabric weave, crisp gota, real pearls and stones, natural light and depth of field. No motion blur, no smeared video-frame look, no plastic CGI or 3D-render shine, no cartoon or painterly style, no warped jewellery, no extra or melted hands, no garbled text.
- **High resolution:** at least 2048 px on the long side (hero 3840 px), saved as high-quality JPG/PNG and served through `next/image` as AVIF/WebP.
- **The client's photos in `reference/screenshots/` are references only.** Use them to copy the real Kridha designs (colours, gota, pearls, silhouettes) into the generated images. **Never place the original screenshots on the site.**
- All prompts are in `reference/IMAGE-PROMPTS.md`, each with an exact output path.

## 0. Read the reference folder first (mandatory)

Before writing any code, open and study every file in `reference/`:

| Path | What it is | How to use it |
|---|---|---|
| `reference/screenshots/01–11*.jpg` | The client's **real products**, AI-enhanced from Instagram. File names describe each piece. | **Design reference only, never shown on the site.** They are the truth for colours, embroidery, gota, pearls, stone work and silhouettes. Attach them as reference images when generating the AI product photos. |
| `reference/style-reference/01-hero.png … 10-bridal.png` | Screenshots of every NOOLAM section | Layout and interaction blueprint. Match this level of polish, spacing and motion, section by section. |
| `reference/brand/logo-and-card-reference.jpg` | The client's business card | Logo style: Devanagari calligraphy **"कृधा श्रृंगार"** inside a thin circle, with a **bansuri (flute)** across it, a **mor pankh (peacock feather)** on top and a **nath (nose ring)** curl. English wordmark "Kridha Sringar" in an elegant italic serif. |
| `reference/IMAGE-PROMPTS.md` | Prompts for **every** image on the site (all AI-generated stills) | Use with your image-generation tool (see §7). |

Look at each screenshot visually. Do not guess what the products look like.

## 1. Tech stack and project rules

- **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion**, with **Lenis** for smooth scrolling. Use **Zustand** for the bag and wishlist, saved to localStorage.
- Build **one section at a time** in this order: §4.1 → §4.14. After each section, run the dev server, take a screenshot, compare it with the matching `reference/style-reference` image and fix spacing, colour and motion before moving on. This is how NOOLAM was made, and it is why it looks good.
- All product data lives in `src/data/products.ts` (typed). Sections read from it, with nothing hard-coded inside components.
- Images go in `public/images/{hero,products,looks,moods,reels,utsav,lifestyle}/`. All of them are AI-generated photorealistic stills (see the image rule above); there is no `public/videos/` folder and no `<video>` element anywhere. Use `next/image` with proper `sizes`, AVIF/WebP and blur placeholders.
- Fully responsive. Every desktop carousel gets a thoughtful mobile version (swipe, snap, bottom sheets), not just a shrunken one. Most of the client's buyers come from Instagram on their phones, so **mobile is the primary experience.**
- Lighthouse targets: Performance ≥ 90, Accessibility ≥ 95. Honour `prefers-reduced-motion` (turn off tilts, petals and parallax). All interactive elements keyboard-accessible, with visible focus rings in gold.
- No lorem ipsum anywhere. Write real, warm, devotional copy (see §3).

## 2. Brand system (the "house style" — keep it identical across every section)

**Feeling:** a royal Vrindavan temple at sandhya aarti. Devotion, warmth, handmade care and luxury, never kitsch.

**Palette ("Peacock & Kumkum"):**
- `--kumkum` `#7A1530` (primary deep maroon: buttons, ticker)
- `--kumkum-dark` `#4A0A1C`
- `--temple-gold` `#C9952B` / `--gold-light` `#E8C377`
- `--peacock` `#0E5E6F` (mor pankh teal, the secondary accent)
- `--yamuna` `#1F3A93` (royal blue, from the Radha-Krishna ice-blue poshak)
- `--marigold` `#F2A007`
- `--ivory` `#FFFBF2` (light section background; NOOLAM used pure white, ours is a whisper-warm ivory)
- `--ink` `#1A1212` (text)
- Headline gradient A: kumkum → gold. Gradient B: peacock → gold. Use them on the second half of headlines, exactly like NOOLAM's "Six Moods. **Timeless Drapes**".

**Type:**
- Headlines: **"Inter Tight"**, weight 800, tight tracking (NOOLAM's bold look).
- Elegant accents (labels, product names, quotes): **"Cormorant Garamond"**, italic.
- Devanagari: **"Tiro Devanagari Hindi"** for Hindi accents, and **"Rozha One"** for big decorative Hindi words.
- Eyebrow labels: small spaced capitals with a 24px gold line in front, e.g. `—— THE KRIDHA ARCHIVE`.

**Buttons:** pill-shaped. Primary is kumkum with white text and a white circle holding an ↗ arrow. Secondary is ivory with ink text. Both get a soft gold glow on hover and a 1px gold inner ring.

**Motifs (use with restraint):** mor pankh, bansuri, lotus (kamal), temple shikhara arches, brass bells (ghanti), marigold, gota-lace scallop borders as section dividers (SVG), and a faint pichwai-style lotus pattern at 3–4% opacity on ivory sections.

**Reverence rules (important for this audience):**
- Always refer to the deities respectfully: "Laddu Gopal ji", "Thakur ji", "Radha Rani", "Shri Krishna", "Mata Rani", "Ram ji". Never call them "dolls", "mannequins" or "models". Use **poshak / vastra / shringar**, not "costume".
- Never place deity images in playful or careless spots: no cursor trails, no 404 jokes, nothing near a "remove"/trash icon, no deity in the footer below links.
- Sound (flute or bells) is always **off by default**, with a small toggle.

## 3. Voice and copy

Warm, devotional, poetic but short. Mostly English, with Hindi phrases woven in naturally (Radhe Radhe, Thakur ji, seva, utsav, shringar). Examples:
- "Every thread, an offering."
- "Sewn with bhakti, stitched by hand."
- "Thakur ji deserves the softest satin and the brightest gota."
- "Har din ek naya shringar."

Add a small **EN / हिंदी** toggle in the navbar that switches the headlines and labels (put strings in `src/data/i18n.ts`). If time is short, build it with English first, but keep the structure ready for Hindi.

## 4. Sections (build in this order)

### 4.1 Hero: "Radha Krishna in the landscape temple" (replaces the saree showroom)
- A full-bleed, photorealistic AI-generated hero still (`public/images/hero/hero-image.jpg`, prompt H1 in IMAGE-PROMPTS.md): **Radha Rani and Shri Krishna in a grand Vrindavan-style sandstone and marble temple set in a lush landscape at golden hour**, Yamuna in the distance, kadamba trees, peacocks, marigold torans, brass bells and rows of diyas. **Both are dressed in Kridha-style royal poshak** (ice-blue and navy satin, silver gota, pearl latkans, a pleated fan backdrop, mor-pankh mukut for Krishna ji and a silver crown for Radha Rani), inspired by `screenshots/08-radha-krishna-ice-blue-royal-poshak-pov.jpg`.
- **Make it alive.** Build it as 3 parallax layers that move gently with the mouse and scroll: (1) sky and temple, (2) the deities in the sanctum, (3) foreground marigold garlands and hanging bells. Generate the layers separately (prompts H1a–H1c), or fake depth by masking one image. Add slow-falling marigold and rose petals (a light canvas/CSS particle layer, max ~25 petals), a warm flicker on the diya glow (a CSS glow overlay, not video), and a 1.5% Ken Burns zoom. **No hero video:** all of the "alive" feeling comes from animating the still layers.
- **Glass pill navbar** (like NOOLAM: frosted dark glass, gold 1px border): SVG logo at left (recreate from the brand reference: circle + कृधा श्रृंगार + flute + peacock feather). Links: **Home · Shringar Darshan · Pick a Poshak · The Jhula Rail · Leela Reels · Utsav · Custom Poshak**. Right side: EN/हिंदी toggle, wishlist heart, bag with count badge, and a kumkum CTA **"Order on WhatsApp"** with an arrow circle. The active link gets a gold pill.
- Eyebrow chip: `● HANDMADE POSHAK · PURE GOTA · FOR ALL DEITIES`
- Headline (huge, bold, white, soft shadow): **"Every Thread, an Offering."** Small Devanagari line above it in gold: **"राधे राधे"**.
- Sub-line: "Kridha Sringar hand-sews royal poshak and shringar for Laddu Gopal ji, Radha Rani and every deity in your mandir, in velvet, satin, banarasi and gota, finished with pearls and love."
- Buttons: **"Dress Your Thakur Ji"** (kumkum) → Shringar Darshan; **"Browse the Jhula Rail"** (ivory) → The Rail.
- Small stat row (glass chips): "Handmade" · "Sizes 0–6 & custom" · "Ships across India". Keep these factual; the client confirms them.
- **Kumkum ticker strip** at the bottom, scrolling gold labels with ivory descriptions, separated by ◆: `SHRINGAR DARSHAN Full looks, mukut to payal ◆ PURE GOTA Hand-laid lace on every border ◆ THE JHULA RAIL Every poshak on one rail ◆ UTSAV Janmashtami, Radhashtami, Navratri ◆ CUSTOM POSHAK Your colours, your Thakur ji's size ◆ SARDI COLLECTION Woollens for winter seva`.

### 4.2 Six Moods: "The Kridha Archive"
- Ivory background. Eyebrow `THE KRIDHA ARCHIVE`. Headline **"Six Moods. Endless Bhakti."** with the second half in gradient A.
- Six photos inside **golden temple-shikhara arch windows** (SVG clip-path with a small kalash finial on top; NOOLAM used gopuram arches, ours are North-Indian Vrindavan shikhara/jharokha arches with a scalloped edge).
- Moods and images (AI-generated mood stills M1–M6, each based on the client design in brackets): **Phool Bangla** (M1, ref 01) · **Yamuna Teal** (M2, ref 02) · **Mor Pankh Royal** (M3, ref 03) · **Gota Leheriya** (M4, ref 04) · **Mata Rani Chunri** (M5, ref 09) · **Radha Rani Lehenga** (M6, ref 11).
- Right-aligned line: "Har din ek naya shringar. Six moods for Thakur ji, from quiet mornings to grand utsav nights."
- Hover: the arch lifts 8px, the gold border glows, and a tiny bell above the finial swings once.

### 4.3 Shringar Darshan (replaces "Try the Look")
- Headline **"Shringar Darshan."** with "Darshan" in gradient A. Sub: "Eight complete shringars, styled from mukut to payal. Tap a look to see every piece."
- Drag/scroll carousel of **8 full Laddu Gopal ji looks** on an ivory stage with a soft floor shadow. The centre look is sharp; side looks blur and fade (same as NOOLAM). Use photorealistic AI-generated studio images modelled on the client's real poshak (prompts L1–L8), with Thakur ji seated on a small velvet singhasan. The piece thumbnails in the panel are AI-generated too (prompt T).
- Right panel **"In this shringar"** lists every piece with a thumbnail, name, demo price, heart and + button: **Poshak · Pagdi/Mukut · Bansuri · Mala · Kundal · Kardhani · Payal · Patka**.
- Bundle row: "Offer the complete shringar · Bundle all 8 pieces · save 10%", with the crossed-out total, the new total and a kumkum **"Add full shringar to bag"** button.
- Counter: `3 of 8 · Mor Pankh Banarasi` with ← → arrows and a "Scroll or drag" hint.

### 4.4 Pick a Poshak (replaces "Pick a Silk")
- Headline **"Pick a Poshak."** Right hint: "Tilt a card, press it, touch the gota. Hit ⊕ to drop a poshak into your bag."
- A fanned arc of tall cards, each a bold solid colour, with a **huge condensed title behind** the product: **MAKHAN MISHRI** (ivory/cream) · **MOR MUKUT** (peacock teal) · **KESARIYA** (saffron) · **RAAS JAMUNI** (purple, ref 07) · **GOTA RANI** (rani pink, ref 04) · **HALDI MOR** (mustard, ref 06) · **YAMUNA NEEL** (royal blue) · **KUMKUM CHAKRA** (magenta, ref 05).
- The poshak floats in front of the title with a soft shadow. Use the AI-generated transparent cut-outs (prompts P1–P8), not background-removed client photos. Demo price at bottom-left, heart at top-right, a round black ⊕ at bottom-right.
- Interactions: 3D tilt toward the cursor (max 10°), press-down on click, the cards sit on a gentle curve, and a hover sheen sweeps across the zari like light on real gota.

### 4.5 The Jhula Rail (replaces "The Rack")
- Eyebrow `THE COLLECTION`. Headline **"Every poshak, on the jhula rail."** with "on the jhula rail" in gradient A.
- Instead of a chrome rod, draw a **polished brass jhula rail** across the section: SVG with a brass gradient, a small peacock finial on each end and tiny ghantis hanging every ~200px that sway when the mouse passes.
- Each round poshak hangs from a **small velvet hanger** with a gold hook, floating like the real ones in the screenshots (round chakra skirts look beautiful hanging). Use the AI-generated hanger images `rail-*.png` and `rail-*-back.png` (see IMAGE-PROMPTS.md).
- Filter chips with counts: **All pieces · Laddu Gopal Poshak · Radha Rani Lehenga · Pagdi & Mukut · Patka & Dupatta · Mata Rani Chunri · Sardi Woollens · Jhula & Singhasan**.
- Hover brings a hanger forward and shows its name and price under the rail in spaced capitals (`KRIDHA · HALDI MOR BROCADE · ₹1,450`). Filtering slides hangers on and off the rail with spring physics.
- Captions: `EXPLORE THE COLLECTION · 24 PIECES` (left), `HANDMADE BY KRIDHA SRINGAR · DEMO PRICES` (right).

### 4.6 Rail Detail (product quick-view)
- Clicking a hanger lifts it off the rail and swings it to the centre, larger (a slight pendulum settle), and blurs the rest of the rail.
- Name in spaced capitals, price, and a **Front / Back** toggle.
- **Size chips No. 0 · 1 · 2 · 3 · 4 · 5 · 6 · Custom** (Laddu Gopal ji sizes). Add a **"Size guide"** link that opens a sheet explaining how to measure Thakur ji (seated height, base width), with a size table marked `TODO: confirm sizes with client`.
- Buttons: "Select a size" (disabled until one is picked) → "Add to bag", a heart, and a green **"Ask on WhatsApp"** link that opens `wa.me/<CLIENT_NUMBER>?text=` prefilled with the product name, size and link.
- ← → moves to the next hanger. "Close ×" at top-right. Esc closes. Works for every category.

### 4.7 Darshan Film (replaces "The Muse Film")
- Eyebrow `THE DARSHAN FILM`. Headline **"Feel the bhakti."** with "bhakti" in gradient A.
- A centred "film" inside a thin gold frame with corner brackets. **It is not a video.** It is a cinematic slideshow of AI-generated photorealistic stills (prompts F1–F6, each in 16:9 and 9:16): slow Ken Burns pans and zooms, soft cross-fades every ~5 s, a chapter caption per still, and a few drifting petals. The frame switches between 16:9 (desktop) and 9:16 (mobile) and loads the matching crop. Add a "Sound off" pill that toggles an optional ambient flute/bell audio track (off by default).
- On both sides, vertical columns of AI-generated lifestyle stills (prompts LS1–LS10) scroll in opposite directions and fade into ivory at the top and bottom.
- Below: kumkum button **"Shop the Collection"**.

### 4.8 Leela Reels (replaces "The Muse Reels")
- Eyebrow `FROM OUR INSTAGRAM`. Headline **"Leela, in motion."** with "in motion" in gradient B.
- Vertical 9:16 reel-style cards on a **3D curved arc**; the centre card is largest and faces forward. **Each "reel" is a short story of 3 AI-generated photorealistic stills** (prompts R1a–R5c), not a video. Each card shows a reel number, story length (e.g. "3 frames"), fabric, title and occasion:
  1. "Maharani's Birthday Lehenga": sky-blue sequin net (R1, ref 11)
  2. "Ram Naam Patka": beaded राम राम on rani pink (R2, ref 10)
  3. "Mata Rani Ka Shringar": red chunri and pearl-flower mala (R3, ref 09)
  4. "Tu Mera Ho Gaya": Yugal Jodi in ice-blue royal poshak (R4, ref 08)
  5. "Phool Bangla Jhula": yellow flower canopy and red velvet (R5, ref 01)
- The centre card has a play button and a gold progress bar that auto-advances through its 3 stills (Instagram-story style, ~4 s each, with a slow Ken Burns on each still). Controls at top-right: previous, pause, next. Tapping the centre card opens the story fullscreen, with an optional "View on Instagram" link. Add a **"Follow @kridhasringar1107"** pill linking to https://www.instagram.com/kridhasringar1107.
- Generated reel stills are clean, with no baked-in text. Any caption ("POV", "Birthday dress") is added as live HTML text over the image.

### 4.9 The Utsav Collection (replaces "The Bridal Collection")
- Eyebrow `FOR EVERY UTSAV THAKUR JI CELEBRATES`. Headline **"The Utsav Collection"** with "Collection" in gradient A.
- Tall **arch-topped cards on a curved carousel**: the centre card upright with a gold border, side cards tilting away and fading. Small discount tags (e.g. "−10%") on some.
- Utsav cards (prompts U1–U8): **Janmashtami Royal** · **Radhashtami Rani** · **Jhulan Utsav Hariyali** · **Sharad Purnima Chandni** · **Navratri Mata Rani** · **Diwali Annakut Gold** · **Holi Phaag** · **Ram Navami Pitambar**.
- Below the centre card: name (Cormorant italic, large), fabric and work line (e.g. "Velvet · Zardozi and mor-pankh mukut"), and the price in gold. Prev/next arrows, "Add to bag" and a heart.
- **Smart touch:** auto-centre the next upcoming festival based on today's date (keep a festival date table in `src/data/utsav.ts`, marked `TODO: verify dates each year`). Show a small countdown chip: "Janmashtami in 42 days. Order by 10 Aug for delivery."

### 4.10 NEW: Custom Poshak Studio (the signature feature, beyond NOOLAM)
Eyebrow `MADE FOR YOUR THAKUR JI`. Headline **"Design a poshak. We'll sew it."**
- A **live SVG poshak builder**: an SVG of the round "chakra" poshak seen in screenshots 05 and 06, built from alternating radial segments, a gota-lace scalloped outer border, a pearl ring at the neck and stone motifs on each segment. The user picks:
  - **Deity:** Laddu Gopal ji · Radha Rani · Mata Rani · Ram ji
  - **Silhouette:** Round Chakra (12 or 16 segments) · Kamal Petal (like 07) · Layered Frill (like 04) · Lehenga (like 11)
  - **Colour 1 / Colour 2** (curated swatches: kumkum, rani pink, haldi, kesariya, peacock teal, yamuna blue, jamuni, hariyali green, chandni white)
  - **Fabric:** satin · velvet · banarasi brocade · net · cotton · woollen (each swaps an SVG texture pattern)
  - **Work:** gota · pearl · stone · zari · sequin (toggle motif layers)
  - **Name embroidery:** optional Devanagari text such as "राधे राधे", "राम राम" or "जय श्री कृष्ण", rendered in beaded-pearl style on the patka (inspired by 10)
  - **Size:** No. 0–6 or custom inches
- The preview updates instantly with smooth colour morphs, and the poshak slowly rotates or sways.
- CTA: **"Send this design on WhatsApp"** builds a message with every choice plus a downloadable PNG of the preview (render the SVG to canvas), then opens `wa.me`. Secondary: "Save to wishlist".

### 4.11 NEW: Saptahik Shringar ("What will Thakur ji wear today?")
- A circular **7-day wheel** (like a rangoli or chakra). Today's day is highlighted automatically, and each day shows a traditional colour with a matching poshak from the catalogue: Monday white/silver, Tuesday red/kesariya, Wednesday green, Thursday yellow/pitambar, Friday pink/white, Saturday blue/navy, Sunday red/pink.
- Add a small note: "Traditions vary by family and sampradaya. Follow your own."
- Clicking a day spins the wheel and shows 3 matching poshaks with ⊕.

### 4.12 NEW: Sardi Seva — Winter collection banner (timely: it is winter now)
- A full-width warm band: "Thakur ji ko thand na lage." Hand-knit woollen poshak, topi and shawl sets (prompts S1–S3). A soft falling-snow particle layer (optional) over warm lamp light. Make it easy to swap this band for summer ("Garmi Seva: soft cotton and muslin") through a flag in `products.ts`.

### 4.13 NEW: The Kridha Promise and the bhakts' wall
- 4 icon tiles (thin gold line icons): **Handmade with Bhakti** · **Gentle on Thakur ji** (soft lining, no rough edges) · **Custom Sizes** · **Ships Across India**. Keep claims factual and `TODO: confirm with client`.
- **Bhakts' wall:** a masonry grid of customer photos and testimonials. **Do not invent testimonials or names.** Build the component with clearly marked placeholder cards (`TODO: replace with real customer reviews/screenshots from Instagram, with permission`) and an Instagram-style feed fallback using the AI-generated lifestyle stills (never invented customer photos).

### 4.14 Footer
- Kumkum-dark background with a faint gold pichwai lotus pattern. A large outlined **"कृधा श्रृंगार"** wordmark across the top, with the gold SVG logo.
- Columns: Shop (categories) · Help (size guide, shipping, care for poshak, custom orders) · Connect (Instagram @kridhasringar1107, WhatsApp, email). Contact details: `TODO: CLIENT_PHONE`, `TODO: CLIENT_EMAIL`, `TODO: CLIENT_CITY`. **Do not make up phone numbers or addresses.**
- A short "Poshak care" note: hand-wash cold or dry-clean, store flat in a cotton cloth, keep pearls and stones away from moisture.
- Bottom line: "Made with bhakti · © Kridha Sringar". A **floating WhatsApp button** stays at bottom-right site-wide (with a pulse ring); on mobile it sits above the bag bar.

## 5. Global UX details that make it "best of all time"
- **Bag drawer** slides in from the right with a gota-lace top edge. Line items show size; a WhatsApp checkout composes the full order message (name, size, quantity, total). Keep a placeholder Razorpay checkout button behind a flag.
- **Wishlist** with heart animations (a small burst of gold sparkles).
- **Section transitions:** an SVG gota-scallop divider between sections; headlines reveal word by word on scroll (Framer Motion, staggered 40ms).
- **Custom cursor (desktop only):** a small gold ring that grows over interactive items. Keep it simple and never deity-shaped.
- **Preloader (under 1.2s):** the logo circle draws itself in gold stroke, the flute slides in, then it fades. Skip it on repeat visits.
- **Micro-sound (opt-in only):** a soft ghanti on add-to-bag, plus a flute ambience toggle in the navbar. Off by default and remembered in localStorage.
- **SEO:** metadata, OpenGraph image (hero), JSON-LD `Store` + `Product` schema, and Hindi + English keywords (Laddu Gopal dress, Radha Krishna poshak, Thakur ji vastra, Janmashtami poshak, Mata Rani chunri).
- **Pages beyond the one-pager (if time allows):** `/shop` (grid with filters), `/product/[slug]`, `/custom`, `/size-guide`.

## 6. Product catalogue (`src/data/products.ts`)
Prices are **demo prices** (show "Demo prices" in small text); the client replaces them. Each product has: `id, slug, name, nameHi, category, deity, fabric, work, colours[], sizes[], price, compareAt?, images{front, back?, cutout?, lifestyle?}, tags[], occasion?, isNew?, story` (a 1–2 line devotional description).

**Based on the client's real work.** Generate a clean photorealistic product image for each with prompts C1–C11, attaching the matching `reference/screenshots` photo as the design reference. The number in brackets is that screenshot.
1. Peeli Phool Bangla Jhula Set: yellow silk-flower canopy jhula, red velvet seat, pearl strings. Category Jhula & Singhasan. ₹1,850 (01)
2. Yamuna Teal Pearl Poshak with golden-bell jhula: teal satin, pearl rosettes, silver lace. ₹1,250 (02)
3. Mor Pankh Banarasi Poshak + pagdi: kesariya-and-green banarasi, peacock-feather pagdi, gold lace. ₹1,650 (03)
4. Gota Rani Pink Poshak + white net pagdi: rani-pink gota leheriya, mint layer, pink tassel. ₹1,100 (04)
5. Kumkum Chakra Poshak: magenta-and-mehendi green 16-segment chakra, stone work, pearl mor-mukut pagdi. ₹1,450 (05)
6. Haldi Mor Brocade Chakra Poshak: mustard and peacock-teal brocade, pearl clusters, kundan. ₹1,450 (06)
7. Raas Jamuni Kamal Poshak: purple velvet lotus petals, pearl latkans. ₹1,200 (07)
8. Yugal Jodi Royal Ice-Blue Poshak Set (large murti): ice-blue and navy satin, floral embroidery, pearl belt, pleated fan backdrop. ₹6,500 (08)
9. Mata Rani Laal Chunri Shringar: red-and-green chunri set, pearl-flower mala, pleated backdrop. ₹3,200 (09)
10. Ram Naam Patka: rani-pink satin, beaded राम राम, gold fringe. ₹450 (10)
11. Maharani Birthday Lehenga: sky-blue sequin net, pearl latkans, tulle frill. ₹1,350 (11)

**Designed additions (generate images with the P/U/S/N prompts):**
12. Sardi Hand-knit Woollen Poshak + topi + shawl (marigold and ivory). ₹950
13. Sardi Velvet Kashmiri Poshak with faux-fur trim (maroon). ₹1,350
14. Holi Phaag White Poshak: white satin with gulal-colour sequin splashes and a mini pichkari. ₹1,150
15. Sharad Purnima Chandni Poshak: white and silver tissue net with a crescent-moon mukut. ₹1,400
16. Jhulan Hariyali Leheriya Poshak: green and yellow leheriya with mini parrot motifs. ₹1,050
17. Janmashtami Kesariya Royal Velvet: saffron velvet, zardozi, mor-pankh mukut, bansuri. ₹2,100
18. Pitambar Banke Bihari Poshak: bright yellow satin with gold gota (classic). ₹890
19. Makhan Chor Daily Cotton Poshak (set of 3, soft cotton for summer seva). ₹699
20. Shayan Seva Night Poshak: soft muslin with a tiny moon and stars print, for night-time seva. ₹550
21. Pichwai Kamal Print Poshak: cream with hand-painted pink lotus and cows in pichwai style. ₹1,750
22. Diwali Annakut Gold Tissue Poshak with diya-motif borders. ₹1,600
23. Radha Rani Bandhani Lehenga + chunri (rani pink and orange bandhani). ₹1,300
24. Ram Navami Pitambar with dhanush-baan embroidery, matching the Ram Naam Patka. ₹1,250
25. Radhe Radhe Pearl Patka (custom name embroidery available). ₹499
26. Shringar accessory set: mor-pankh mukut, bansuri, kundal, kardhani, payal, mala. ₹750
27. Mor Pankh Raas Leela Poshak: peacock-blue satin with feather-print panels. ₹1,500

## 7. Images: how to get them (all AI-generated stills)
1. **Every image on the site is AI-generated.** Do not copy the client photos from `reference/screenshots/` into `public/`. They are design references only.
2. If you have an **image-generation tool** (Nano Banana / Gemini image, Imagen, Midjourney, Firefly or similar, **image models only, no video models**), generate every image in `reference/IMAGE-PROMPTS.md`, attaching the matching client photo as a **reference image** wherever one is listed, so the real Kridha design (gota, pearls, colours, silhouette) is kept. Save to the exact paths listed.
3. **Quality gate for every image:** photorealistic, sharp, at least 2048 px on the long side, true fabric texture, no motion blur or video-frame look, no CGI/cartoon look, no warped hands, jewellery or text, no watermark. Regenerate anything that fails. Crop with `object-position` so the deity or poshak sits well inside arches and cards.
4. If you **cannot** generate images, create tasteful placeholders at those exact paths (a gradient in the product colours plus the name in Cormorant italic) and list in `IMAGES-TODO.md` which files to replace. I will generate them as still images in Gemini and drop them in.
5. Transparent cut-outs (Pick a Poshak, the rail) come from the P and rail prompts. Generate them on a plain background and remove the background from the **generated** image, never from client photos.
6. Keep an `IMAGES-MANIFEST.md` that lists every file in `public/images/`, its prompt ID, its reference screenshot and its resolution.

## 8. Definition of done
- All 14 sections are built, responsive and animated, and match or beat the NOOLAM screenshots in polish.
- No console errors; `npm run build` passes; Lighthouse targets met.
- Every image in `public/images/` is an AI-generated photorealistic still (at least 2048 px, hero 3840 px) listed in `IMAGES-MANIFEST.md`. No original client screenshots are used on the site, and there are no video files or `<video>` elements anywhere in the project.
- Every `TODO:` (client phone, email, city, sizes, prices, testimonials, festival dates) is listed in a final `CLIENT-CHECKLIST.md`.
- A `README.md` with screenshots of each section (like NOOLAM's README), plus `HOW-WE-MADE.md` and `PROMPTS.md` describing the process.

Start by reading `reference/`, then propose the file structure and design tokens in one short message, then build §4.1 (Hero).
