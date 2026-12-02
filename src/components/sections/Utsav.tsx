"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { utsavs, nextUtsav } from "@/data/utsav";
import { fill } from "@/data/i18n";
import { formatPrice } from "@/lib/format";
import { mod, useDrag } from "@/lib/useDrag";
import { usePrefs, useT } from "@/store/prefs";
import { Eyebrow, Headline } from "@/components/ui/SectionHead";
import { WishButton, useAddToBag } from "@/components/ui/Shop";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import Image from "next/image";

const N = utsavs.length;
const priceOf = (p: number, d?: number) => (d ? Math.round((p * (1 - d / 100)) / 10) * 10 : p);

export function Utsav() {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const addToBag = useAddToBag();
  const [pos, setPos] = useState(0);
  const [step, setStep] = useState(240);
  const [chip, setChip] = useState<string | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { dx, dragging, bind } = useDrag((d) => setPos((p) => p - Math.round(d / step)));
  const u = utsavs[mod(pos, N)];

  // Smart touch: centre the next upcoming festival (computed on the client, from today's date)
  const centred = useRef(false);
  useEffect(() => {
    const next = nextUtsav();
    if (!next) return;
    if (!centred.current) {
      centred.current = true;
      setPos(next.index);
    }
    const d = next.orderBy.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short" });
    const f = lang === "hi" ? next.utsav.festivalHi : next.utsav.festival;
    setChip(next.days === 0 ? fill(t.utsav.today, { f }) : fill(t.utsav.countdown, { f, n: next.days, d }));
  }, [lang, t]);

  useEffect(() => {
    const el = stage.current!;
    const measure = () => {
      const w = Math.max(190, Math.min(320, el.clientWidth * 0.2));
      el.style.setProperty("--arch-w", `${w}px`);
      setStep(w * 0.82);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cards = [];
  for (let k = pos - 4; k <= pos + 4; k++) {
    const o = k - pos - dx / step;
    const a = Math.abs(o);
    const item = utsavs[mod(k, N)];
    const center = k === pos;
    cards.push(
      <div
        key={k}
        onClick={() => !center && setPos(k)}
        aria-hidden={a > 2.5}
        className={clsx("utsav-card absolute left-1/2 top-0 w-[var(--arch-w)] origin-[50%_120%]", center ? "cursor-default" : "cursor-pointer", dragging && "!transition-none")}
        style={{
          transform: `translateX(calc(-50% + ${o * step}px)) translateY(${Math.min(a, 3) * 34}px) rotate(${o * 9}deg) scale(${a < 0.5 ? 1.08 : Math.max(0.6, 0.94 - a * 0.08)})`,
          opacity: Math.max(0, 1 - a * 0.2),
          zIndex: 30 - Math.round(a * 2),
        }}
      >
        <div
          className={clsx(
            "aspect-[320/460] overflow-hidden bg-[#F1E4CC] [border-radius:50%_50%_8px_8px/34.8%_34.8%_8px_8px] shadow-[0_30px_40px_-26px_rgb(74_10_28/0.55)] transition-shadow duration-500",
            center && "shadow-[0_0_0_3px_#E8C377,0_0_46px_rgb(232_195_119/0.65),0_34px_44px_-26px_rgb(74_10_28/0.5)]",
          )}
        >
          <div className="relative h-full w-full" style={{ background: `radial-gradient(70% 55% at 50% 58%, #FFFBF2 0%, ${item.tint} 70%, color-mix(in srgb, ${item.tint} 70%, #4A0A1C) 100%)` }}>
            <p className={clsx("absolute inset-x-0 top-[13%] text-center text-[11px] font-bold uppercase tracking-[0.22em] text-kumkum-dark/80", lang === "hi" && "font-hindi text-[14px] tracking-normal")}>
              {lang === "hi" ? item.festivalHi : item.festival}
            </p>
            <div className="absolute inset-x-[9%] bottom-[7%] top-[22%]">
              <Image src={item.product.img.set} alt={item.product.name} fill sizes="(min-width: 768px) 320px, 60vw" className="object-contain drop-shadow-[0_16px_14px_rgb(74_10_28/0.28)]" />
            </div>
          </div>
        </div>
        {item.discount && (
          <span className="absolute right-[3%] top-[20%] rotate-[8deg] rounded bg-kumkum px-2 py-1 text-[11px] font-bold text-white shadow-md">−{item.discount}%</span>
        )}
      </div>,
    );
  }

  return (
    <section id="utsav" aria-labelledby="utsav-title" className="pichwai-bg relative overflow-hidden px-5 py-20 text-center md:px-12 md:py-28">
      <div id="utsav-title">
        <Eyebrow center>{t.utsav.eyebrow}</Eyebrow>
        <Headline a={t.utsav.titleA} b={t.utsav.titleB} size="xl" className="mt-4" />
      </div>
      {chip && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13.5px] font-medium text-kumkum-dark shadow-[inset_0_0_0_1px_rgb(201_149_43/0.5)]"
        >
          <span className="relative grid h-2 w-2 place-items-center">
            <span className="absolute h-2 w-2 animate-ping rounded-full bg-marigold/70" />
            <span className="h-2 w-2 rounded-full bg-marigold" />
          </span>
          {chip}
        </motion.p>
      )}
      <div ref={stage} {...bind} className="relative mt-14 h-[calc(var(--arch-w)_*_1.44_+_90px)] cursor-grab touch-pan-y select-none active:cursor-grabbing">
        {cards}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={u.key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="relative z-40 -mt-6">
          <h3 className={lang === "hi" ? "font-hindi text-[clamp(28px,3vw,42px)] text-ink" : "font-serif text-[clamp(32px,3.4vw,50px)] font-medium italic text-ink"}>
            {lang === "hi" ? u.product.nameHi : u.product.name}
          </h3>
          <p className="mt-1 text-[15px] text-ink/60">{lang === "hi" ? u.festivalHi : u.festival} · {u.product.fabric} · {u.product.work}</p>
          <p className="mt-2">
            {u.discount && <s className="mr-2 text-ink/40">{formatPrice(u.product.price)}</s>}
            <b className="text-[24px] font-semibold text-temple-gold">{formatPrice(priceOf(u.product.price, u.discount))}</b>
          </p>
        </motion.div>
      </AnimatePresence>
      <div className="relative z-40 mt-5 flex items-center justify-center gap-3 md:gap-4">
        <button type="button" onClick={() => setPos((p) => p - 1)} aria-label="Previous utsav" className="grid h-14 w-14 place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(201_149_43/0.4)]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={(e) => addToBag({ id: `${u.product.slug}-${u.key}`, name: `${u.product.name} (${u.festival})`, price: priceOf(u.product.price, u.discount), img: u.product.img.set }, e.currentTarget)}
          className="h-14 rounded-full bg-kumkum px-10 text-[17px] font-semibold text-white shadow-[inset_0_0_0_1px_rgb(232_195_119/0.6)] transition hover:shadow-[inset_0_0_0_1px_#E8C377,0_10px_32px_-6px_rgb(201_149_43/0.65)] md:px-16"
        >
          {t.utsav.add}
        </button>
        <WishButton id={u.product.slug} name={u.product.name} className="h-14 w-14 rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(201_149_43/0.4)]" size={20} />
        <button type="button" onClick={() => setPos((p) => p + 1)} aria-label="Next utsav" className="grid h-14 w-14 place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(201_149_43/0.4)]">
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
      <p className="mt-3 text-[12px] text-ink/40">{t.demoPrices}</p>
    </section>
  );
}
