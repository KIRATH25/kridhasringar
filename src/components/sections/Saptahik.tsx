"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { weekdays } from "@/data/content";
import { byId } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { usePrefs, useT } from "@/store/prefs";
import { Eyebrow, Headline } from "@/components/ui/SectionHead";
import { PlusButton, useAddToBag } from "@/components/ui/Shop";
import Image from "next/image";
import { cos, sin, hypot } from "@/lib/trig";

const R = 150;
const C = 170;
const wedge = (i: number) => {
  const a0 = ((i - 0.5) / 7) * Math.PI * 2 - Math.PI / 2;
  const a1 = ((i + 0.5) / 7) * Math.PI * 2 - Math.PI / 2;
  const p = (a: number, r: number) => `${(C + cos(a) * r).toFixed(1)} ${(C + sin(a) * r).toFixed(1)}`;
  return `M ${p(a0, 46)} L ${p(a0, R)} A ${R} ${R} 0 0 1 ${p(a1, R)} L ${p(a1, 46)} A 46 46 0 0 0 ${p(a0, 46)} Z`;
};

export function Saptahik() {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const addToBag = useAddToBag();
  const [today, setToday] = useState<number | null>(null);
  const [sel, setSel] = useState(0);
  const [turns, setTurns] = useState(0);

  useEffect(() => {
    const d = new Date().getDay(); // 0 = Sunday, matches the weekdays table
    setToday(d);
    setSel(d);
    setTurns(-d);
  }, []);

  const pick = (i: number) => {
    // spin the shortest way, plus one full turn for a little joy
    let delta = -i - turns;
    delta = ((delta % 7) + 7) % 7;
    if (delta > 3.5) delta -= 7;
    setTurns(turns + delta + (delta >= 0 ? 7 : -7));
    setSel(i);
  };

  const day = weekdays[sel];
  return (
    <section id="saptahik" aria-labelledby="week-title" className="relative overflow-hidden bg-ivory px-5 py-20 md:px-12 md:py-28 lg:px-16">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="relative mx-auto aspect-square w-full max-w-[460px]">
          <motion.svg
            viewBox="0 0 340 340"
            className="h-full w-full"
            animate={{ rotate: (turns * 360) / 7 }}
            transition={{ type: "spring", stiffness: 40, damping: 14 }}
            role="radiogroup"
            aria-label={t.week.eyebrow}
          >
            <circle cx={C} cy={C} r={R + 12} fill="none" stroke="#C9952B" strokeWidth="1.4" strokeDasharray="2 5" />
            {Array.from({ length: 28 }).map((_, i) => {
              const a = (i / 28) * Math.PI * 2;
              return <circle key={i} cx={C + cos(a) * (R + 12)} cy={C + sin(a) * (R + 12)} r={i % 4 === 0 ? 3.4 : 1.8} fill="#C9952B" />;
            })}
            {weekdays.map((w, i) => {
              const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
              const tx = C + cos(a) * 104;
              const ty = C + sin(a) * 104;
              return (
                <g key={w.day} role="radio" aria-checked={sel === i} aria-label={`${w.day}: ${w.colourName}`} tabIndex={0} onClick={() => pick(i)} onKeyDown={(e) => e.key === "Enter" && pick(i)} className="cursor-pointer outline-none">
                  <path d={wedge(i)} fill={w.colour} stroke="#FFFBF2" strokeWidth="3" opacity={sel === i ? 1 : 0.82} />
                  {today === i && <path d={wedge(i)} fill="none" stroke="#C9952B" strokeWidth="4" />}
                  <text
                    x={tx}
                    y={ty}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${(i / 7) * 360} ${tx} ${ty})`}
                    fontSize={lang === "hi" ? 14 : 12}
                    fontWeight={700}
                    fill={w.colour === "#E8EEF4" || w.colour === "#FFC400" || w.colour === "#F48FB1" ? "#4A0A1C" : "#FFFBF2"}
                    style={{ letterSpacing: lang === "hi" ? 0 : "0.08em" }}
                  >
                    {lang === "hi" ? w.dayHi : w.day.slice(0, 3).toUpperCase()}
                  </text>
                </g>
              );
            })}
            <circle cx={C} cy={C} r="44" fill="#4A0A1C" stroke="#C9952B" strokeWidth="2" />
            {Array.from({ length: 8 }).map((_, i) => (
              <ellipse key={i} cx={C} cy={C - 20} rx="7" ry="18" fill="#E8C377" opacity="0.85" transform={`rotate(${i * 45} ${C} ${C})`} />
            ))}
            <circle cx={C} cy={C} r="9" fill="#F2A007" />
          </motion.svg>
          {/* fixed pointer at the top */}
          <svg viewBox="0 0 30 30" className="absolute left-1/2 top-[1%] w-7 -translate-x-1/2" aria-hidden>
            <path d="M15 28 L4 6 Q15 0 26 6 Z" fill="#7A1530" stroke="#E8C377" strokeWidth="1.4" />
          </svg>
        </div>

        <div>
          <div id="week-title">
            <Eyebrow>{t.week.eyebrow}</Eyebrow>
            <Headline a={t.week.titleA} b={t.week.titleB} className="mt-4" />
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={sel} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6">
              <p className="flex flex-wrap items-center gap-3 text-[18px]">
                <span className="h-5 w-5 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.15)]" style={{ background: day.colour }} />
                <b className="font-serif text-[26px] font-medium italic">{lang === "hi" ? day.dayHi : day.day}</b>
                <span className="text-ink/60">· {lang === "hi" ? day.colourHi : day.colourName}</span>
                {today === sel && <span className="rounded-full bg-marigold/15 px-2.5 py-0.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-kumkum">{t.week.today}</span>}
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {day.ids.map((id) => {
                  const p = byId(id);
                  return (
                    <li key={id} className="group relative rounded-[20px] bg-white p-3 shadow-[inset_0_0_0_1px_rgb(201_149_43/0.25),0_18px_30px_-24px_rgb(74_10_28/0.5)]">
                      <div className="relative aspect-square w-full rounded-xl bg-[radial-gradient(circle_at_50%_45%,#FFFDF7,#F6EAD3)]">
                        <Image src={p.img.poshak} alt={p.name} fill sizes="(min-width: 640px) 200px, 80vw" className="object-contain p-3 transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <p className="mt-2 line-clamp-2 min-h-[2.6em] text-[14px] font-medium leading-snug">{lang === "hi" ? p.nameHi : p.name}</p>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-[14px] text-ink/60">{formatPrice(p.price)}</span>
                        <PlusButton
                          label={`${t.detail.add}: ${p.name}`}
                          onAdd={(el) => addToBag({ id: p.slug, name: p.name, price: p.price, img: p.img.poshak }, el)}
                          className="h-9 w-9 rounded-full bg-[#121010] text-white"
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-5 text-[13.5px] italic text-ink/55">{t.week.note}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
