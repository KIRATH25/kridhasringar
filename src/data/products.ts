/**
 * Kridha Sringar catalogue: the 12 real poshak photographed by the client.
 * ⚠ All prices are DEMO prices (TODO: client to confirm). The site shows a "Demo prices" note.
 *
 * Images (made by scripts/prepare-assets.py from the client's photos):
 *   /images/poshak/NN-slug.webp          the full set as photographed (poshak + pagdi + patka + mala)
 *   /images/poshak/NN-slug-poshak.webp   the poshak alone (hangs on the Jhula Rail)
 *   /images/poshak/pieces/NN-kind.webp   one piece of the set (Shringar Darshan panel)
 *
 * TO ADD A NEW POSHAK (admin): save a transparent PNG/WebP in public/images/poshak/ and add one entry
 * below with `img: { set: "/images/poshak/your-file.png" }`. The poshak-only image is optional
 * (the set photo is used when it is missing). Next.js optimises the file automatically.
 */
import sizes from "./image-sizes.json";

export type Category = "daily" | "festive" | "shringar-set" | "utsav" | "radha-rani";
export type Size = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "custom";
export type PieceKind = "poshak" | "lehenga" | "pagdi" | "mukut" | "patka" | "mala";

export type Piece = { kind: PieceKind; name: string; price: number; img: string };

export type Product = {
  id: number;
  slug: string;
  name: string;
  nameHi: string;
  category: Category;
  fabric: string;
  work: string;
  /** main colour (UI tints, card backgrounds) */
  accent: string;
  sizes: Size[];
  /** price of what is sold (for a set: 10% less than its pieces bought separately) */
  price: number;
  compareAt?: number;
  img: { set: string; poshak: string };
  /** what is included (sets list every piece; single poshak lists one) */
  pieces: Piece[];
  story: string;
  occasion?: string;
  isNew?: boolean;
};

export const categories: { id: Category | "all"; label: string; labelHi: string }[] = [
  { id: "all", label: "All pieces", labelHi: "सभी" },
  { id: "daily", label: "Daily Seva", labelHi: "दैनिक सेवा" },
  { id: "festive", label: "Festive Poshak", labelHi: "उत्सव पोशाक" },
  { id: "shringar-set", label: "Full Shringar Sets", labelHi: "पूरा श्रृंगार सेट" },
  { id: "utsav", label: "Utsav Special", labelHi: "उत्सव विशेष" },
  { id: "radha-rani", label: "Radha Rani Lehenga", labelHi: "राधा रानी लहंगा" },
];

const ALL: Size[] = ["0", "1", "2", "3", "4", "5", "6", "custom"];
const nn = (id: number) => String(id).padStart(2, "0");
const PIECE_NAME: Record<PieceKind, string> = { poshak: "Poshak", lehenga: "Lehenga set", pagdi: "Pagdi", mukut: "Mukut", patka: "Patka", mala: "Mala" };

type Def = Omit<Product, "img" | "pieces" | "price" | "compareAt"> & {
  /** price of each piece; a set's price is their total less 10% */
  parts: Partial<Record<PieceKind, number>>;
};

const round10 = (n: number) => Math.round(n / 10) * 10;

function P(d: Def): Product {
  const base = `/images/poshak/${nn(d.id)}-${d.slug}`;
  const has = (p: string) => p in sizes;
  const set = `${base}.webp`;
  const poshak = has(`${base}-poshak.webp`) ? `${base}-poshak.webp` : set;
  const kinds = Object.keys(d.parts) as PieceKind[];
  const pieces = kinds.map((kind) => {
    const thumb = `/images/poshak/pieces/${nn(d.id)}-${kind === "lehenga" ? "poshak" : kind}.webp`;
    return { kind, name: `${d.name.replace(/ (Set|Poshak)$/, "")} ${PIECE_NAME[kind]}`, price: d.parts[kind]!, img: has(thumb) ? thumb : poshak };
  });
  const total = pieces.reduce((s, p) => s + p.price, 0);
  const isSet = pieces.length > 1;
  const { parts: _parts, ...rest } = d;
  return { ...rest, img: { set, poshak }, pieces, price: isSet ? round10(total * 0.9) : total, compareAt: isSet ? total : undefined };
}

export const products: Product[] = [
  P({
    id: 1, slug: "haldi-bandhani-poshak", name: "Haldi Bandhani Poshak", nameHi: "हल्दी बांधनी पोशाक",
    category: "daily", fabric: "Jaipuri cotton bandhani", work: "Gota border", accent: "#E8B417", sizes: ALL,
    parts: { poshak: 450 },
    story: "Sunshine-yellow Jaipuri bandhani in soft cotton, bordered with gota. Light and gentle for everyday seva.",
  }),
  P({
    id: 2, slug: "neel-bandhani-poshak", name: "Neel Bandhani Poshak", nameHi: "नील बांधनी पोशाक",
    category: "daily", fabric: "Jaipuri cotton bandhani", work: "Gota border", accent: "#1E3A9A", sizes: ALL,
    parts: { poshak: 450 },
    story: "Royal-blue bandhani, tied and dyed by hand in Jaipur, with a bright gota edge. Thakur ji's favourite neel.",
  }),
  P({
    id: 3, slug: "hariyali-zari-poshak", name: "Hariyali Zari Poshak", nameHi: "हरियाली ज़री पोशाक",
    category: "daily", fabric: "Silk", work: "Zari flowers · sequins · scalloped edge", accent: "#3F6B22", sizes: ALL,
    parts: { poshak: 850 },
    story: "Deep hariyali green, embroidered all over with gold zari flowers and sequins, finished in soft scallops.",
  }),
  P({
    id: 4, slug: "gulabi-gota-shringar-set", name: "Gulabi Gota Shringar Set", nameHi: "गुलाबी गोटा श्रृंगार सेट",
    category: "shringar-set", fabric: "Brocade satin", work: "Silver gota-patti scallops · mirror work", accent: "#E7948A", sizes: ALL,
    parts: { poshak: 1050, pagdi: 180, patka: 150, mala: 120 },
    story: "Blush-pink brocade pleated into a full chakra and framed with silver gota-patti scallops. Pagdi, patka and mala to match.",
  }),
  P({
    id: 5, slug: "jamuni-lehenga-set", name: "Jamuni Radha Rani Lehenga Set", nameHi: "जामुनी राधा रानी लहंगा सेट",
    category: "radha-rani", fabric: "Satin", work: "Stone work · gota border", accent: "#7B5486", sizes: ALL,
    parts: { lehenga: 1350 },
    story: "Lehenga, choli and chunri in soft jamuni, set with sparkling stones and a gota border for Radha Rani.",
  }),
  P({
    id: 6, slug: "lavender-gota-shringar-set", name: "Lavender Gota Shringar Set", nameHi: "लैवेंडर गोटा श्रृंगार सेट",
    category: "shringar-set", fabric: "Brocade satin", work: "Silver gota-patti scallops · mirror work", accent: "#9B7FD0", sizes: ALL,
    parts: { poshak: 1050, pagdi: 180, patka: 150, mala: 120 },
    story: "Lavender brocade gathered into a full chakra with mirror-work gota scallops, and a matching pagdi, patka and mala.",
  }),
  P({
    id: 7, slug: "jamuni-kundan-poshak", name: "Jamuni Kundan Poshak", nameHi: "जामुनी कुंदन पोशाक",
    category: "festive", fabric: "Satin", work: "Kundan · stone · gold zari", accent: "#5B2A6B", sizes: ALL,
    parts: { poshak: 1650, patka: 180 },
    story: "Royal jamuni satin almost hidden under rows of kundan and gold zari. A shringar for the grandest darshan.",
  }),
  P({
    id: 8, slug: "rani-sheesha-poshak", name: "Rani Sheesha Poshak", nameHi: "रानी शीशा पोशाक",
    category: "shringar-set", fabric: "Velvet", work: "Sheesha mirror work · silver gota", accent: "#D21E6E", sizes: ALL,
    parts: { poshak: 1350, pagdi: 200, patka: 150 },
    story: "A rani-pink star set in mirror work and silver gota, catching every diya's light. With pagdi and patka.",
  }),
  P({
    id: 9, slug: "teej-special-mor-poshak", name: "Teej Special Mor Poshak", nameHi: "तीज विशेष मोर पोशाक",
    category: "utsav", fabric: "Net & satin", work: "Sequins · pearls · mor-pankh motifs", accent: "#8DBF4E", sizes: ALL,
    parts: { poshak: 1450, mukut: 160, mala: 120, patka: 150 },
    story: "Made for Hariyali Teej: fresh green net with sequins, pearls and two jewelled mor-pankh motifs.",
    occasion: "Hariyali Teej", isNew: true,
  }),
  P({
    id: 10, slug: "mor-kamal-poshak", name: "Mor Kamal Poshak", nameHi: "मोर कमल पोशाक",
    category: "festive", fabric: "Banarasi", work: "Lotus petals · pearl clusters · gota", accent: "#1D8A94", sizes: ALL,
    parts: { poshak: 1350, pagdi: 200 },
    story: "Peacock-teal banarasi shaped into a blooming kamal, each petal set with a cluster of pearls. With pagdi.",
  }),
  P({
    id: 11, slug: "pitambar-brocade-poshak", name: "Pitambar Brocade Poshak", nameHi: "पीताम्बर ब्रोकेड पोशाक",
    category: "festive", fabric: "Brocade", work: "Silver gota frill · mor pankh", accent: "#C99A1E", sizes: ALL,
    parts: { poshak: 990, pagdi: 150, patka: 150 },
    story: "Pitambar-yellow brocade with a full silver gota frill and a pagdi with mor pankh. Classic Banke Bihari ji.",
  }),
  P({
    id: 12, slug: "prem-gulab-poshak", name: "Prem Gulab Poshak", nameHi: "प्रेम गुलाब पोशाक",
    category: "utsav", fabric: "Satin roses", work: "Pearls · stones · gota", accent: "#C8102E", sizes: ALL,
    parts: { poshak: 1690, pagdi: 220, patka: 180, mala: 150 },
    story: "A heart of hand-made red satin roses, strung with pearls and stones, with pagdi, patka and mala.",
    isNew: true,
  }),
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const byId = (id: number) => products.find((p) => p.id === id)!;

/** width / height of a prepared image (falls back to square) */
export const ratio = (src: string) => {
  const s = (sizes as Record<string, number[]>)[src];
  return s ? s[0] / s[1] : 1;
};
