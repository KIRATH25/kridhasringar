/**
 * Section content. Every image here is one of the client's real photos (prepared by scripts/prepare-assets.py).
 * Reels come from Instagram: paste each reel's link in `instagram`.
 */
import { byId, type Product } from "./products";

/* ───────── Hero ───────── */
export const hero = {
  /** the darshan: Shri Radha Krishna in the temple */
  image: "/images/hero/hero.webp",
  /** the empty, curtained stage shown behind the welcome screen before the darshan opens */
  stage: "/images/hero/stage.webp",
};

/* ───────── §4.2 Six Moods ───────── */
export const moods: { name: string; nameHi: string; img: string; alt: string }[] = [
  { name: "Yamuna Teal", nameHi: "यमुना टील", img: "/images/moods/yamuna-teal.webp", alt: "Radha Krishna in teal and gold on a flower jhula" },
  { name: "Mor Pankh Royal", nameHi: "मोर पंख शाही", img: "/images/moods/mor-pankh.webp", alt: "Radha Krishna in kesariya with a peacock-feather mukut" },
  { name: "Phool Bangla", nameHi: "फूल बंगला", img: "/images/moods/phool-bangla.webp", alt: "Laddu Gopal ji in a marigold phool bangla jhula" },
  { name: "Gulabi Jhulan", nameHi: "गुलाबी झूलन", img: "/images/moods/gulabi-jhulan.webp", alt: "Radha Krishna in rani pink on a rose jhula" },
  { name: "Laal Chunri", nameHi: "लाल चुनरी", img: "/images/moods/laal-chunri.webp", alt: "Shringar in a red chunri under a red canopy" },
  { name: "Shwet Shringar", nameHi: "श्वेत श्रृंगार", img: "/images/moods/shwet-shringar.webp", alt: "Radha Rani in a white and gold shringar" },
];

/* ───────── §4.3 Shringar Darshan: the 8 complete sets ───────── */
export const looks: Product[] = [4, 12, 8, 9, 10, 6, 11, 7].map(byId);

/* ───────── §4.4 Pick a Poshak: 8 cards, each on a bold contrasting colour ───────── */
export type PickCard = { product: Product; bg: string; ink: string };
export const picks: PickCard[] = [
  { product: byId(12), bg: "#F2B33D", ink: "#5A0E1B" },
  { product: byId(1), bg: "#1F3A93", ink: "#FFE9A8" },
  { product: byId(10), bg: "#7A1530", ink: "#F6DFA4" },
  { product: byId(3), bg: "#B0105A", ink: "#FFE9C2" },
  { product: byId(7), bg: "#E9C46A", ink: "#3A1240" },
  { product: byId(2), bg: "#E8710A", ink: "#2A0F05" },
  { product: byId(4), bg: "#0E5E6F", ink: "#FFE4DA" },
  { product: byId(11), bg: "#5E1A73", ink: "#FBE7AE" },
];

/* ───────── §4.8 Leela Reels: real reels from Instagram ───────── */
export type Reel = {
  no: string;
  title: string;
  fabric: string;
  occasion: string;
  cover: string;
  /**
   * TODO: paste the Instagram link of this reel, e.g. "https://www.instagram.com/reel/AbC123xyz/".
   * Empty = tapping the reel opens the @kridhasringar1107 profile instead.
   */
  instagram: string;
};
export const reels: Reel[] = [
  { no: "01", title: "Yamuna Teal Jhulan", fabric: "Teal & gold zari", occasion: "Jhulan Utsav", cover: "/images/moods/yamuna-teal.webp", instagram: "" },
  { no: "02", title: "Mor Pankh Shringar", fabric: "Kesariya & peacock", occasion: "Janmashtami", cover: "/images/moods/mor-pankh.webp", instagram: "" },
  { no: "03", title: "Phool Bangla Jhula", fabric: "Marigold & red velvet", occasion: "Phool Bangla", cover: "/images/moods/phool-bangla.webp", instagram: "" },
  { no: "04", title: "Gulabi Jhulan", fabric: "Rani pink leheriya", occasion: "Sawan", cover: "/images/moods/gulabi-jhulan.webp", instagram: "" },
  { no: "05", title: "Laal Chunri Darshan", fabric: "Red chunri & gota", occasion: "Navratri", cover: "/images/moods/laal-chunri.webp", instagram: "" },
];

/* ───────── §4.11 Saptahik Shringar ───────── */
export const weekdays: { day: string; dayHi: string; colour: string; colourName: string; colourHi: string; ids: number[] }[] = [
  { day: "Sunday", dayHi: "रविवार", colour: "#D6246E", colourName: "Red / pink", colourHi: "लाल / गुलाबी", ids: [12, 8, 4] },
  { day: "Monday", dayHi: "सोमवार", colour: "#E8EEF4", colourName: "White / silver", colourHi: "सफ़ेद / चाँदी", ids: [6, 4, 7] },
  { day: "Tuesday", dayHi: "मंगलवार", colour: "#E8710A", colourName: "Red / kesariya", colourHi: "लाल / केसरिया", ids: [12, 1, 11] },
  { day: "Wednesday", dayHi: "बुधवार", colour: "#2E9D4A", colourName: "Green", colourHi: "हरा", ids: [3, 9, 10] },
  { day: "Thursday", dayHi: "गुरुवार", colour: "#FFC400", colourName: "Yellow / pitambar", colourHi: "पीला / पीताम्बर", ids: [11, 1, 9] },
  { day: "Friday", dayHi: "शुक्रवार", colour: "#F48FB1", colourName: "Pink / white", colourHi: "गुलाबी / सफ़ेद", ids: [8, 4, 6] },
  { day: "Saturday", dayHi: "शनिवार", colour: "#1F3A93", colourName: "Blue / navy", colourHi: "नीला / नेवी", ids: [2, 10, 5] },
];
