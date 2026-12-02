"use client";
import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import { picks, type PickCard } from "@/data/content";
import { formatPrice } from "@/lib/format";
import { mod, useDrag } from "@/lib/useDrag";
import { useT } from "@/store/prefs";
import { Headline } from "@/components/ui/SectionHead";
import { WishButton, useAddToBag } from "@/components/ui/Shop";
import { Plus, ArrowLeft, ArrowRight } from "@/components/ui/icons";
import Image from "next/image";

const N = picks.length;

function Card({ card }: { card: PickCard }) {
  const t = useT();
  const addToBag = useAddToBag();
  const inner = useRef<HTMLDivElement>(null);
  const [touch, setTouch] = useState(0);
  const p = card.product;
  const title = p.name.replace(/ (Shringar Set|Poshak|Set)$/, "");
  const words = title.toUpperCase().split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  // the title sits in a band left of the heart button, so it must fit ~74% of the card width
  const fit = Math.min(0.2, 0.74 / (longest * 0.5));

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !inner.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    inner.current.style.setProperty("--ry", `${px * 20}deg`); // max ±10°
    inner.current.style.setProperty("--rx", `${-py * 20}deg`);
    inner.current.style.setProperty("--gx", `${(px + 0.5) * 100}%`);
    inner.current.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
  };
  const onLeave = () => {
    inner.current?.style.setProperty("--ry", "0deg");
    inner.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <div className="[perspective:900px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div ref={inner} className="pick-card relative aspect-[0.68] overflow-hidden rounded-[24px]" style={{ ["--bg" as string]: card.bg, ["--ink" as string]: card.ink }}>
        <div className="pointer-events-none absolute inset-3 rounded-[16px] border-[1.5px] border-dashed border-white/45" />
        <h3
          aria-label={title}
          className="absolute left-[8%] right-[20%] top-[7%] text-left font-condensed uppercase leading-[0.88] text-[color:var(--ink)]"
          style={{ fontSize: `calc(var(--card-w) * ${fit.toFixed(3)})` }}
        >
          {words.map((w) => (
            <span key={w} className="block">
              {w}
            </span>
          ))}
        </h3>
        <button
          type="button"
          key={touch}
          onClick={() => setTouch((x) => x + 1)}
          aria-label={`Touch the gota: ${p.name}`}
          className={clsx("absolute inset-x-[7%] bottom-[15%] top-[30%] drop-shadow-[0_24px_18px_rgb(0_0_0/0.3)]", touch > 0 && "pick-touch")}
        >
          <Image src={p.img.poshak} alt={p.name} fill sizes="(min-width: 1024px) 280px, 60vw" className="object-contain" />
        </button>
        <div className="pick-sheen pointer-events-none absolute inset-0" />
        <span className="absolute bottom-[6.5%] left-[9%] text-[15px] font-extrabold text-[color:var(--ink)]">{formatPrice(p.price)}</span>
        <WishButton id={p.slug} name={p.name} className="absolute right-[7%] top-[6.5%] h-10 w-10 rounded-full bg-white text-kumkum shadow-[0_6px_14px_-6px_rgb(0_0_0/0.4)]" size={17} />
        <button
          type="button"
          aria-label={`${t.detail.add}: ${p.name}`}
          onClick={(e) => addToBag({ id: p.slug, name: p.name, price: p.price, img: p.img.poshak }, e.currentTarget)}
          className="absolute bottom-[4%] right-[5.5%] grid h-14 w-14 place-items-center rounded-full bg-[#121010] text-white shadow-[0_0_0_3px_#fff,0_10px_20px_-6px_rgb(0_0_0/0.5)] transition-transform duration-300 hover:rotate-90 hover:scale-105 active:scale-90"
        >
          <Plus className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}

export function PickPoshak() {
  const t = useT();
  const [pos, setPos] = useState(3);
  const [step, setStep] = useState(300);
  const wrap = useRef<HTMLDivElement>(null);
  const { dx, dragging, bind } = useDrag((d) => setPos((p) => p + Math.round(-d / step)));

  useEffect(() => {
    const el = wrap.current!;
    const measure = () => {
      const w = Math.max(220, Math.min(310, el.clientWidth * 0.2));
      el.style.setProperty("--card-w", `${w}px`);
      setStep(w * 1.06);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cards = [];
  for (let k = pos - 5; k <= pos + 5; k++) {
    const o = k - pos - dx / step;
    const a = Math.abs(o);
    cards.push(
      <div
        key={k}
        className={clsx("pick-slot absolute left-1/2 top-4 w-[var(--card-w)]", dragging && "!transition-none")}
        style={{
          transform: `translateX(calc(-50% + ${o * step}px)) translateY(${o * o * 15 + a * 6}px) rotate(${o * 5.5}deg)`,
          zIndex: 20 - Math.round(a * 2),
          opacity: a > 4.2 ? 0 : 1,
        }}
        aria-hidden={a > 2.5}
      >
        <Card card={picks[mod(k, N)]} />
      </div>,
    );
  }

  return (
    <section id="pick" aria-labelledby="pick-title" className="relative overflow-hidden bg-ivory px-5 pt-20 md:px-12 md:pt-28 lg:px-16">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div id="pick-title">
          <Headline a={t.pick.titleA} b={t.pick.titleB} size="xl" />
        </div>
        <p className="max-w-[420px] text-[16px] leading-relaxed text-ink/60 md:text-right md:text-[19px]">
          {t.pick.hintA}{" "}
          <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-[#121010] align-[-5px] text-white">
            <Plus className="h-3.5 w-3.5" />
          </span>{" "}
          {t.pick.hintB}
        </p>
      </div>
      <div ref={wrap} {...bind} className="relative mt-8 h-[calc(var(--card-w)_*_1.47_+_150px)] cursor-grab touch-pan-y select-none active:cursor-grabbing">
        {cards}
      </div>
      <div className="relative z-30 -mt-12 flex items-center justify-center gap-4 pb-16 text-[14px] text-ink/55">
        <button type="button" onClick={() => setPos((p) => p - 1)} aria-label="Previous poshak" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <span>
          {mod(pos, N) + 1} / {N} · {t.pick.drag}
        </span>
        <button type="button" onClick={() => setPos((p) => p + 1)} aria-label="Next poshak" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white">
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
