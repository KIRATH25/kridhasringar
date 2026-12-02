"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { looks } from "@/data/content";
import { fill } from "@/data/i18n";
import { formatPrice } from "@/lib/format";
import { mod, useDrag } from "@/lib/useDrag";
import { usePrefs, useT } from "@/store/prefs";
import { Eyebrow, Headline } from "@/components/ui/SectionHead";
import { PillButton } from "@/components/ui/PillButton";
import { PlusButton, WishButton, useAddToBag } from "@/components/ui/Shop";
import { ArrowLeft, ArrowRight, Bag } from "@/components/ui/icons";

const N = looks.length;

export function ShringarDarshan() {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const addToBag = useAddToBag();
  const [pos, setPos] = useState(0);
  const [spacing, setSpacing] = useState(240);
  const stage = useRef<HTMLDivElement>(null);
  const wheelLock = useRef(0);
  const { dx, dragging, bind } = useDrag((d) => {
    const steps = Math.round(-d / (spacing * 0.75));
    if (steps) setPos((p) => p + steps);
  });

  const idx = mod(pos, N);
  const look = looks[idx];
  const total = look.compareAt ?? look.price;

  useEffect(() => {
    const el = stage.current!;
    const measure = () => setSpacing(Math.max(120, Math.min(300, el.clientWidth / 3.6)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 8) return;
      e.preventDefault();
      const now = Date.now();
      if (now - wheelLock.current < 380) return;
      wheelLock.current = now;
      setPos((p) => p + (e.deltaX > 0 ? 1 : -1));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      ro.disconnect();
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

  const items = [];
  for (let k = pos - 3; k <= pos + 3; k++) {
    const o = k - pos - dx / spacing;
    const a = Math.abs(o);
    const l = looks[mod(k, N)];
    items.push(
      <button
        type="button"
        key={k}
        tabIndex={k === pos ? -1 : 0}
        aria-label={lang === "hi" ? l.nameHi : l.name}
        onClick={() => k !== pos && setPos(k)}
        className={clsx("darshan-look absolute bottom-[6%] left-1/2 h-[86%]", dragging && "!transition-none", k === pos ? "cursor-default" : "cursor-pointer")}
        style={{
          transform: `translateX(calc(-50% + ${o * spacing}px)) scale(${Math.max(0.55, 1 - a * 0.17)})`,
          // blur only the immediate neighbours (cheap); further ones just fade
          filter: a < 0.5 ? "none" : `blur(${Math.min(4, a * 2.2)}px)`,
          opacity: Math.max(0, 1 - Math.max(0, a - 0.5) * 0.38),
          zIndex: 20 - Math.round(a * 2),
        }}
      >
        <Image src={l.img.set} alt={`${l.name}: ${l.work}`} fill sizes="(min-width: 1024px) 32vw, 70vw" className="object-contain drop-shadow-[0_22px_18px_rgb(90_42_16/0.22)]" />
      </button>,
    );
  }

  return (
    <section id="darshan" aria-labelledby="darshan-title" className="relative grid bg-ivory lg:grid-cols-[minmax(0,1fr)_minmax(360px,440px)]">
      <div className="relative min-w-0 overflow-hidden px-5 pt-20 md:px-12 md:pt-28 lg:px-16">
        <div id="darshan-title">
          <Eyebrow>{t.darshan.eyebrow}</Eyebrow>
          <Headline a={t.darshan.titleA} b={t.darshan.titleB} size="xl" className="mt-4" />
        </div>
        <p className="relative z-30 mt-4 max-w-[560px] text-[16px] text-ink/60 md:text-[20px]">{t.darshan.sub}</p>

        <div
          ref={stage}
          {...bind}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={t.darshan.titleA + " " + t.darshan.titleB}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setPos((p) => p + 1);
            if (e.key === "ArrowLeft") setPos((p) => p - 1);
          }}
          className="relative mt-2 h-[clamp(340px,56vh,560px)] cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing"
        >
          {/* ivory stage with a soft floor */}
          <div className="pointer-events-none absolute inset-x-[8%] bottom-[2%] h-10 rounded-[50%] bg-[radial-gradient(closest-side,rgb(90_42_16/0.16),transparent)]" />
          {items}
        </div>

        <div className="flex items-center gap-4 pb-10 pt-4 md:pb-16">
          <button type="button" onClick={() => setPos((p) => p - 1)} aria-label={t.darshan.prev} className="grid h-12 w-12 place-items-center rounded-full hover:bg-white hover:shadow-[inset_0_0_0_1px_rgb(201_149_43/0.5)]">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex flex-1 flex-col gap-2 text-[14px] text-ink/60">
            <div className="flex gap-1">
              {looks.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`${i + 1} ${t.darshan.of} ${N}`}
                  onClick={() => setPos(pos + (i - idx))}
                  className={clsx("h-[3px] w-6 rounded-full transition-colors md:w-8", i === idx ? "bg-ink" : "bg-ink/15")}
                />
              ))}
            </div>
            <span aria-live="polite">
              {idx + 1} {t.darshan.of} {N} · <span className="font-serif text-[17px] italic text-ink">{lang === "hi" ? look.nameHi : look.name}</span>
            </span>
          </div>
          <span className="hidden items-center gap-2 text-[14px] text-ink/50 sm:flex">
            <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink/40" /> {t.darshan.hint}
          </span>
          <button type="button" onClick={() => setPos((p) => p + 1)} aria-label={t.darshan.next} className="grid h-12 w-12 place-items-center rounded-full hover:bg-white hover:shadow-[inset_0_0_0_1px_rgb(201_149_43/0.5)]">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* ───────── In this shringar ───────── */}
      <aside aria-label={t.darshan.panel} className="border-t border-temple-gold/20 px-5 pb-16 pt-8 md:px-12 lg:border-l lg:border-t-0 lg:px-8 lg:pb-12 lg:pt-28">
        <p className="border-b border-temple-gold/20 pb-3 font-serif text-[19px] italic text-ink/70">{t.darshan.panel}</p>
        <AnimatePresence mode="wait">
          <motion.ul key={idx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {look.pieces.map((p, i) => {
              const id = `${look.slug}-${p.kind}`;
              return (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="grid grid-cols-[64px_minmax(0,1fr)_36px_36px] items-center gap-3 border-b border-temple-gold/15 py-3"
                >
                  <div className="relative h-16 w-16 rounded-lg bg-[#F6EEDF]">
                    <Image src={p.img} alt={p.name} fill sizes="64px" className="object-contain p-1" />
                  </div>
                  <div className="min-w-0">
                    <small className="block text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink/45">Kridha · {p.kind}</small>
                    <b className="block truncate text-[15px] font-medium text-ink">{p.name}</b>
                    <span className="text-[13.5px] text-ink/60">{formatPrice(p.price)}</span>
                  </div>
                  <WishButton id={id} name={p.name} className="h-9 w-9 rounded-full hover:bg-kumkum/5" size={17} />
                  <PlusButton
                    label={`${t.detail.add}: ${p.name}`}
                    onAdd={(el) => addToBag({ id, name: p.name, price: p.price, img: p.img }, el)}
                    className="h-9 w-9 rounded-full text-ink/50 hover:bg-kumkum/5 hover:text-kumkum"
                  />
                </motion.li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
        {look.pieces.length > 1 && (
          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[15px] text-ink">{t.darshan.bundleTitle}</p>
              <small className="text-[13px] text-ink/55">{fill(t.darshan.bundleSub, { n: look.pieces.length })}</small>
            </div>
            <div className="text-right">
              <s className="mr-2 text-[13px] text-ink/45">{formatPrice(total)}</s>
              <b className="text-[22px] font-semibold text-ink">{formatPrice(look.price)}</b>
            </div>
          </div>
        )}
        <div className="mt-5 flex items-center gap-3">
          <PillButton
            size="lg"
            icon={<Bag className="h-[18px] w-[18px]" />}
            className="flex-1 justify-between"
            onClick={(e) => addToBag({ id: look.slug, name: `${look.name} (complete set)`, price: look.price, img: look.img.set }, e.currentTarget)}
          >
            {t.darshan.addAll}
          </PillButton>
          <WishButton id={look.slug} name={look.name} className="h-14 w-14 rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(201_149_43/0.45)]" size={20} />
        </div>
        <p className="mt-3 text-[12px] text-ink/40">{t.demoPrices}</p>
      </aside>
    </section>
  );
}
