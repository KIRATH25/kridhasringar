"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { clsx } from "clsx";
import { categories, products, type Category, type Product } from "@/data/products";
import { site } from "@/data/site";
import { formatPrice } from "@/lib/format";
import { waLink, greeting } from "@/lib/whatsapp";
import { usePrefs, useT } from "@/store/prefs";
import { Eyebrow, Headline } from "@/components/ui/SectionHead";
import Image from "next/image";
import { WishButton, useAddToBag } from "@/components/ui/Shop";
import { ArrowLeft, ArrowRight, Close, WhatsApp } from "@/components/ui/icons";

/* ───────── A real poshak hanging from a maroon velvet hanger with a gold hook ───────── */
function HangerArt({ p, sizes = "190px", priority }: { p: Product; sizes?: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[2/3] w-full">
      {/* the poshak, its top edge tucked just under the hanger bar */}
      <div className="absolute inset-x-[4%] bottom-[3%] top-[17%]">
        <Image src={p.img.poshak} alt={p.name} fill sizes={sizes} priority={priority} className="object-contain object-[50%_8%]" />
      </div>
      <svg viewBox="0 0 200 300" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="hook-gold" x1="0" x2="1">
            <stop offset="0" stopColor="#8A5A14" />
            <stop offset="0.5" stopColor="#F6DFA4" />
            <stop offset="1" stopColor="#8A5A14" />
          </linearGradient>
          <linearGradient id="velvet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8E1A35" />
            <stop offset="1" stopColor="#4A0716" />
          </linearGradient>
        </defs>
        <path d="M100 52 V26 C100 10 118 8 119 21 C119.6 28 113 30 110 27" stroke="url(#hook-gold)" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        <path d="M22 64 C48 54 76 48 100 46 C124 48 152 54 178 64" stroke="url(#velvet)" strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M26 60 C52 51 78 45.5 100 43.5 C122 45.5 148 51 174 60" stroke="#D0607A" strokeOpacity="0.45" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="100" cy="47" r="5.2" fill="#E8C377" stroke="#8A5A14" />
      </svg>
    </div>
  );
}

/* ───────── Brass jhula rail with peacock finials and swaying ghantis ───────── */
function Peacock({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className={clsx("absolute top-1/2 h-10 w-10 -translate-y-[70%]", flip ? "-right-7 -scale-x-100" : "-left-7")} aria-hidden>
      <path d="M8 30 Q6 18 14 14 Q18 8 24 10 Q22 14 20 16 Q28 18 30 28 Z" fill="#C9952B" stroke="#7A4F12" />
      <circle cx="20" cy="11" r="1.2" fill="#4A2A0C" />
      <path d="M22 8 l2 -5 M24 9 l4 -4 M25 11 l5 -2" stroke="#C9952B" strokeWidth="1.2" />
      <circle cx="24" cy="3" r="1.4" fill="#0E5E6F" />
      <circle cx="28" cy="5" r="1.4" fill="#0E5E6F" />
      <circle cx="30" cy="9" r="1.4" fill="#0E5E6F" />
    </svg>
  );
}

function Ghanti({ x }: { x: number }) {
  const [ring, setRing] = useState(0);
  return (
    <span
      className="absolute top-[22px] z-0 w-4"
      style={{ left: x }}
      onPointerEnter={() => setRing((r) => r + 1)}
      aria-hidden
    >
      <svg key={ring} viewBox="0 0 20 40" className={clsx("w-4 origin-top", ring > 0 && "ghanti-ring")}>
        <line x1="10" y1="0" x2="10" y2="14" stroke="#B98A2E" strokeWidth="1.4" />
        <path d="M3 32 Q3 15 10 15 Q17 15 17 32 Z" fill="#D9A441" stroke="#7A4F12" strokeWidth="0.8" />
        <rect x="2" y="31" width="16" height="2.6" rx="1.3" fill="#B98A2E" />
        <circle cx="10" cy="36" r="2.2" fill="#7A4F12" />
      </svg>
    </span>
  );
}

/* ───────── Size guide sheet ───────── */
function SizeGuide({ onClose }: { onClose: () => void }) {
  const t = useT();
  // TODO: confirm sizes with client — indicative Laddu Gopal ji size chart (inches)
  const rows = [
    ["No. 0", "2 – 2.5″", "1.5″"],
    ["No. 1", "3 – 3.5″", "2″"],
    ["No. 2", "4 – 4.5″", "2.5″"],
    ["No. 3", "5 – 5.5″", "3″"],
    ["No. 4", "6 – 6.5″", "3.5″"],
    ["No. 5", "7 – 7.5″", "4″"],
    ["No. 6", "8 – 9″", "4.5″"],
  ];
  return (
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button aria-label={t.detail.close} className="absolute inset-0 bg-kumkum-dark/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={t.guide.title}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        className="relative w-full max-w-[560px] rounded-t-[28px] bg-ivory p-6 shadow-2xl md:rounded-[28px] md:p-8"
      >
        <button onClick={onClose} aria-label={t.detail.close} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full hover:bg-kumkum/5">
          <Close className="h-5 w-5" />
        </button>
        <h3 className="font-serif text-[28px] italic text-kumkum-dark">{t.guide.title}</h3>
        <p className="mt-2 text-[15px] text-ink/70">{t.guide.intro}</p>
        <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-[14.5px] text-ink/80">
          {t.guide.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <table className="mt-5 w-full text-left text-[14px]">
          <thead>
            <tr className="border-b border-temple-gold/40 text-ink/60">
              {t.guide.head.map((h) => (
                <th key={h} className="py-2 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-b border-temple-gold/15">
                {r.map((c) => (
                  <td key={c} className="py-2">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-[12px] text-kumkum/70">{t.guide.todo}</p>
      </motion.div>
    </motion.div>
  );
}

/* ───────── Rail detail (quick view) ───────── */
function RailDetail({ list, slug, setSlug }: { list: Product[]; slug: string; setSlug: (s: string | null) => void }) {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const addToBag = useAddToBag();
  const i = list.findIndex((p) => p.slug === slug);
  const p = list[i];
  const [view, setView] = useState<"front" | "back">("front");
  const [size, setSize] = useState<string | null>(null);
  const [guide, setGuide] = useState(false);

  useEffect(() => {
    setView("front");
    setSize(p && p.sizes.length === 1 ? p.sizes[0] : null);
  }, [slug, p]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (guide) return;
      if (e.key === "Escape") setSlug(null);
      if (e.key === "ArrowRight") setSlug(list[(i + 1) % list.length].slug);
      if (e.key === "ArrowLeft") setSlug(list[(i - 1 + list.length) % list.length].slug);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, list, setSlug, guide]);

  if (!p) return null;
  const sizeLabel = (s: string) => (s === "custom" ? t.detail.custom : `No. ${s}`);
  const ask = waLink(
    `${greeting}\nI'd like to ask about: ${p.name}${size ? `\nSize: ${sizeLabel(size)}` : ""}\nPrice: ${formatPrice(p.price)}\n${site.url}/#rail`,
  );

  return (
    <motion.div className="absolute inset-0 z-40 flex items-start justify-center overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={p.name}>
      <button type="button" aria-label={t.detail.close} className="absolute inset-0 bg-ivory/55" onClick={() => setSlug(null)} />
      <button type="button" onClick={() => setSlug(null)} className="absolute right-5 top-5 z-10 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-ink/70 hover:text-ink md:right-12">
        {t.detail.close} <Close className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Previous piece"
        onClick={() => setSlug(list[(i - 1 + list.length) % list.length].slug)}
        className="absolute left-3 top-[34%] z-10 grid h-12 w-12 place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_#1A1212] md:left-[7%]"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Next piece"
        onClick={() => setSlug(list[(i + 1) % list.length].slug)}
        className="absolute right-3 top-[34%] z-10 grid h-12 w-12 place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_#1A1212] md:right-[7%]"
      >
        <ArrowRight className="h-5 w-5" />
      </button>

      <div className="relative z-[5] flex w-full max-w-[460px] flex-col items-center px-6 pb-10 pt-20 text-center md:pt-24">
        <motion.div
          layoutId={`hanger-${p.slug}`}
          className="w-[min(66vw,290px)] origin-top"
          animate={{ rotate: [7, -4.5, 2.5, -1.2, 0] }}
          transition={{ rotate: { duration: 1.4, ease: "easeOut" }, layout: { type: "spring", stiffness: 170, damping: 22 } }}
        >
          <AnimatePresence mode="wait">
            <motion.div key={view} initial={{ opacity: 0, rotateY: 70 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -70 }} transition={{ duration: 0.3 }}>
              {view === "front" ? (
                <HangerArt p={p} sizes="300px" priority />
              ) : (
                <div className="relative aspect-[2/3] w-full">
                  <Image src={p.img.set} alt={`${p.name}: complete set`} fill sizes="300px" className="object-contain" />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <h3 className={lang === "hi" ? "mt-2 font-hindi text-[22px] text-ink" : "mt-2 text-[16px] font-bold uppercase tracking-[0.16em] text-ink md:text-[17px]"}>
          {lang === "hi" ? p.nameHi : p.name}
        </h3>
        <p className="mt-1 text-[14px] text-ink/60">
          {formatPrice(p.price)}
          {p.compareAt && <s className="ml-2 text-ink/40">{formatPrice(p.compareAt)}</s>}
        </p>
        <p className="mt-2 max-w-[380px] font-serif text-[16px] italic text-ink/70">{p.story}</p>
        <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-temple-gold">
          {p.fabric} · {p.pieces.length > 1 ? p.pieces.map((x) => x.kind).join(" + ") : p.work}
        </p>

        {/* Poshak (on its hanger) / Full set (everything included, as photographed) */}
        {p.img.set !== p.img.poshak && (
        <div className="mt-4 inline-flex rounded-full p-[3px] shadow-[inset_0_0_0_1px_#1A1212]" role="tablist">
          {(["front", "back"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={clsx("rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors", view === v ? "bg-ink text-white" : "text-ink/60")}
            >
              {v === "front" ? t.detail.front : t.detail.back}
            </button>
          ))}
        </div>
        )}

        <div className="mt-4 flex flex-wrap justify-center gap-2" role="radiogroup" aria-label={t.detail.sizeLabel}>
          {p.sizes.map((s) => (
            <button
              key={s}
              role="radio"
              aria-checked={size === s}
              onClick={() => setSize(s)}
              className={clsx(
                "h-10 min-w-10 rounded-full px-3 text-[12.5px] transition-colors",
                size === s ? "bg-ink text-white" : "bg-white shadow-[inset_0_0_0_1px_rgb(26_18_18/0.25)] hover:shadow-[inset_0_0_0_1px_#1A1212]",
              )}
            >
              {s === "custom" ? t.detail.custom : s}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setGuide(true)} className="mt-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-kumkum underline underline-offset-4">
          {t.detail.guide}
        </button>

        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            disabled={!size}
            onClick={(e) => size && addToBag({ id: p.slug, name: p.name, price: p.price, img: p.img.poshak }, e.currentTarget, sizeLabel(size))}
            className="h-12 w-[230px] rounded-full bg-kumkum text-[13px] font-bold uppercase tracking-[0.14em] text-white shadow-[inset_0_0_0_1px_rgb(232_195_119/0.6)] transition disabled:bg-ink/15 disabled:text-white disabled:shadow-none"
          >
            {size ? `${t.detail.add} · ${sizeLabel(size)}` : t.detail.select}
          </button>
          <WishButton id={p.slug} name={p.name} className="h-12 w-12 rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(201_149_43/0.5)]" />
        </div>
        <a href={ask} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-[13px] font-semibold text-[#128C4A] hover:underline">
          <WhatsApp className="h-4 w-4" /> {t.detail.ask}
        </a>
      </div>
      <AnimatePresence>{guide && <SizeGuide onClose={() => setGuide(false)} />}</AnimatePresence>
    </motion.div>
  );
}

/* ───────── Section ───────── */
export function JhulaRail() {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const [filter, setFilter] = useState<Category | "all">("all");
  const [hover, setHover] = useState<string | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [width, setWidth] = useState(1200);
  const box = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const visible = useMemo(() => (filter === "all" ? products : products.filter((p) => p.category === filter)), [filter]);
  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.id === "all" ? products.length : products.filter((p) => p.category === c.id).length])),
    [],
  );

  // Real shop rail: hangers are evenly spaced and never overlap; when they do not fit, the rail scrolls.
  const mobile = width < 700;
  const itemW = mobile ? 150 : Math.min(220, Math.max(170, width / 6.4));
  const n = visible.length;
  const spacing = itemW * (mobile ? 0.98 : 0.94);
  const railW = Math.max(width, spacing * (n - 1) + itemW + 80);
  const x0 = (railW - spacing * (n - 1)) / 2;
  const scrollRail = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * spacing * 3, behavior: "smooth" });
  const hi = visible.findIndex((p) => p.slug === hover);
  const caption = visible[hi] ?? visible[Math.floor((n - 1) / 2)];

  return (
    <section id="rail" aria-labelledby="rail-title" className="pichwai-bg relative overflow-hidden px-5 py-20 text-center md:px-12 md:py-28">
      <div id="rail-title" className={clsx("transition-[filter,opacity] duration-500", sel && "opacity-60 blur-[6px]")}>
        <Eyebrow center>{t.rail.eyebrow}</Eyebrow>
        <Headline a={t.rail.titleA} b={t.rail.titleB} className="mt-4" />
        <div className="no-scrollbar -mx-5 mt-8 flex gap-2.5 overflow-x-auto px-5 pb-2 md:mx-auto md:max-w-[1500px] md:flex-wrap md:justify-center md:overflow-visible" role="tablist" aria-label="Filter the rail">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={clsx(
                "inline-flex shrink-0 items-center gap-2.5 rounded-full py-2.5 pl-4 pr-2.5 text-[15px] font-medium transition-all md:text-[16px]",
                filter === c.id
                  ? "bg-kumkum text-white shadow-[0_0_0_3px_#FFFBF2,0_0_0_4.5px_rgb(201_149_43/0.8)]"
                  : "bg-white text-ink shadow-[inset_0_0_0_1px_rgb(201_149_43/0.3),0_6px_16px_-10px_rgb(122_21_48/0.35)] hover:-translate-y-px",
              )}
            >
              {lang === "hi" ? c.labelHi : c.label}
              <b className={clsx("grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[11.5px]", filter === c.id ? "bg-white text-kumkum" : "bg-gold-light/30 text-kumkum")}>{counts[c.id]}</b>
            </button>
          ))}
        </div>
      </div>

      <LayoutGroup>
        <div ref={box} className={clsx("relative mx-auto mt-12 max-w-[1420px] transition-[filter,opacity] duration-500", sel && "pointer-events-none opacity-60 blur-[7px]")}>
          {railW > width + 4 && (
            <>
              <button type="button" aria-label="Scroll the rail left" onClick={() => scrollRail(-1)} className="absolute -left-2 top-[46%] z-[70] grid h-12 w-12 place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(201_149_43/0.5),0_10px_24px_-10px_rgb(74_10_28/0.5)] md:-left-5">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" aria-label="Scroll the rail right" onClick={() => scrollRail(1)} className="absolute -right-2 top-[46%] z-[70] grid h-12 w-12 place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(201_149_43/0.5),0_10px_24px_-10px_rgb(74_10_28/0.5)] md:-right-5">
                <ArrowRight className="h-5 w-5" />
              </button>
            </>
          )}
          <div ref={scroller} className="rail-scroll no-scrollbar overflow-x-auto overflow-y-visible scroll-smooth" onPointerLeave={() => setHover(null)}>
            <div className="relative" style={{ width: railW, height: itemW * 1.5 + 30 }}>
              {/* brass rail */}
              <div className="absolute inset-x-6 top-[18px] h-[9px] rounded-full bg-[linear-gradient(180deg,#FBE7AE,#C9952B_55%,#7A4F12)] shadow-[0_4px_8px_rgb(0_0_0/0.18)]">
                <Peacock />
                <Peacock flip />
              </div>
              {Array.from({ length: Math.max(1, Math.floor(railW / 200)) }).map((_, k) => (
                <Ghanti key={k} x={100 + k * 200} />
              ))}
              {products.map((p) => {
                const vi = visible.indexOf(p);
                const on = vi >= 0;
                let x = on ? x0 + vi * spacing : railW + itemW;
                let scale = 1;
                if (on && hi >= 0) {
                  const d = vi - hi;
                  if (d === 0) scale = 1.1;
                  else x += Math.sign(d) * Math.max(0, itemW * 0.12 - (Math.abs(d) - 1) * itemW * 0.05);
                }
                if (sel === p.slug) return <div key={p.slug} />;
                return (
                  <motion.button
                    key={p.slug}
                    layoutId={`hanger-${p.slug}`}
                    type="button"
                    tabIndex={on ? 0 : -1}
                    aria-hidden={!on}
                    aria-label={`${p.name}, ${formatPrice(p.price)}`}
                    onPointerEnter={() => on && setHover(p.slug)}
                    onFocus={() => on && setHover(p.slug)}
                    onClick={() => on && setSel(p.slug)}
                    className="absolute left-0 top-0 origin-[50%_6%]"
                    style={{ width: itemW, zIndex: hover === p.slug ? 60 : on ? 10 + vi : 1, pointerEvents: on ? "auto" : "none" }}
                    initial={false}
                    animate={{ x: x - itemW / 2, scale, opacity: on ? 1 : 0, y: hover === p.slug ? 8 : 0 }}
                    transition={{ type: "spring", stiffness: 120, damping: 17, mass: 0.9, delay: on ? vi * 0.015 : 0 }}
                  >
                    <div className={clsx("drop-shadow-[0_18px_16px_rgb(60_20_10/0.16)]", hover === p.slug && "hanger-sway")}>
                      <HangerArt p={p} sizes={`${Math.round(itemW)}px`} />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        <p key={caption?.slug} className={clsx("rail-caption mt-2 min-h-5 text-[12px] uppercase tracking-[0.22em] text-ink/70 md:text-[13px]", sel && "opacity-0")} aria-live="polite">
          {caption && (
            <>
              Kridha <i className="mx-1.5 not-italic text-temple-gold">·</i> {caption.name} <i className="mx-1.5 not-italic text-temple-gold">·</i> {formatPrice(caption.price)}
            </>
          )}
        </p>

        <div className={clsx("mx-auto mt-10 flex max-w-[1420px] flex-col items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-ink/50 md:flex-row", sel && "opacity-30 blur-[4px]")}>
          <span>
            {t.rail.explore} · {n} {t.rail.pieces}
          </span>
          <span>{t.rail.demo}</span>
        </div>

        <AnimatePresence>{sel && <RailDetail list={visible} slug={sel} setSlug={setSel} />}</AnimatePresence>
      </LayoutGroup>
    </section>
  );
}
