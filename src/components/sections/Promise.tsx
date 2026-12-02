"use client";
import Image from "next/image";
import { site } from "@/data/site";
import { useT } from "@/store/prefs";
import { Eyebrow, Headline } from "@/components/ui/SectionHead";

const ICONS = [
  // Handmade with bhakti: needle + thread forming a lotus
  <g key="a">
    <path d="M24 34c-6-3-10-8-10-14 4 0 8 3 10 7 2-4 6-7 10-7 0 6-4 11-10 14Z" />
    <path d="M24 34V20M14 40h20" />
    <path d="M36 8 26 18" />
    <circle cx="37" cy="7" r="1.6" />
  </g>,
  // Gentle on Thakur ji: soft cushion / feather
  <g key="b">
    <path d="M10 30c0-8 6-14 14-14s14 6 14 14H10Z" />
    <path d="M8 34h32" />
    <path d="M30 10c-6 2-9 8-8 14 5-1 9-6 8-14Z" />
  </g>,
  // Custom sizes: measuring tape
  <g key="c">
    <circle cx="20" cy="22" r="10" />
    <circle cx="20" cy="22" r="3" />
    <path d="M30 22h12v8H22" />
    <path d="M34 26v4M38 26v4" />
  </g>,
  // Ships across India: parcel with ribbon
  <g key="d">
    <rect x="9" y="16" width="30" height="22" rx="2" />
    <path d="M9 23h30M24 16v22" />
    <path d="M24 16c-3-6-9-6-9-2s6 2 9 2c3 0 9 2 9-2s-6-4-9 2Z" />
  </g>,
];

export function KridhaPromise() {
  const t = useT();
  // TODO: replace with real customer reviews/screenshots from Instagram, with permission. Never invent testimonials.
  const wall = [
    { kind: "img" as const, src: "/images/moods/phool-bangla.webp", cover: true, h: "row-span-2" },
    { kind: "card" as const, src: "", cover: false, h: "" },
    { kind: "img" as const, src: "/images/poshak/12-prem-gulab-poshak.webp", cover: false, h: "" },
    { kind: "img" as const, src: "/images/moods/gulabi-jhulan.webp", cover: true, h: "row-span-2" },
    { kind: "card" as const, src: "", cover: false, h: "" },
    { kind: "img" as const, src: "/images/poshak/09-teej-special-mor-poshak.webp", cover: false, h: "" },
    { kind: "img" as const, src: "/images/poshak/07-jamuni-kundan-poshak.webp", cover: false, h: "" },
    { kind: "img" as const, src: "/images/moods/yamuna-teal.webp", cover: true, h: "row-span-2" },
  ];
  return (
    <section id="promise" aria-labelledby="promise-title" className="pichwai-bg relative px-5 py-20 md:px-12 md:py-28 lg:px-16">
      <div className="mx-auto max-w-[1500px]">
        <div id="promise-title" className="text-center">
          <Eyebrow center>{t.promise.eyebrow}</Eyebrow>
          <Headline a={t.promise.titleA} b={t.promise.titleB} className="mt-4" />
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.promise.tiles.map(([title, desc], i) => (
            <li key={title} className="rounded-[24px] bg-white/70 p-5 text-center shadow-[inset_0_0_0_1px_rgb(201_149_43/0.3)] md:p-7">
              <svg viewBox="0 0 48 48" className="mx-auto h-12 w-12 text-temple-gold" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {ICONS[i]}
              </svg>
              <h3 className="mt-4 font-serif text-[21px] font-medium italic text-kumkum-dark md:text-[24px]">{title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink/60">{desc}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 text-center">
          <Eyebrow center>{t.promise.wallEyebrow}</Eyebrow>
          <h3 className="mt-3 font-serif text-[clamp(30px,3.4vw,48px)] italic text-ink">{t.promise.wallTitle}</h3>
          <p className="mt-2 text-[15px] text-ink/55">{t.promise.wallSub}</p>
        </div>
        <ul className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[180px] md:grid-cols-4 md:gap-4">
          {wall.map((w, k) =>
            w.kind === "img" ? (
              <li key={k} className={`${w.h} relative overflow-hidden rounded-[20px] ${w.cover ? "bg-[#3a1a10]" : "bg-[radial-gradient(circle_at_50%_45%,#FFFDF7,#F3E4C8)]"}`}>
                <Image src={w.src} alt="" fill sizes="(min-width: 768px) 25vw, 50vw" className={w.cover ? "object-cover object-[50%_35%]" : "object-contain p-4"} />
              </li>
            ) : (
              <li key={k} className="flex flex-col justify-between rounded-[20px] border border-dashed border-temple-gold/60 bg-white/60 p-5 text-left" data-todo="replace-with-real-review">
                <span className="font-serif text-[40px] leading-none text-temple-gold">“</span>
                <p className="text-[14px] leading-relaxed text-ink/55">{t.promise.wallSub}</p>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="text-[12.5px] font-semibold text-kumkum underline underline-offset-4">
                  {site.instagram.handle}
                </a>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
