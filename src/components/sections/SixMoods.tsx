"use client";
import { moods } from "@/data/content";
import { useT, usePrefs } from "@/store/prefs";
import { Eyebrow, Headline } from "@/components/ui/SectionHead";
import Image from "next/image";
import { hypot } from "@/lib/trig";

/** North-Indian shikhara / jharokha arch with a scalloped (multi-lobed) edge, in 0..1 box units. */
function archPath(sx = 1, sy = 1) {
  const curve = (t: number) => {
    // pointed arch: quadratic from the spring point to the apex
    const p0 = [0.02, 0.44],
      p1 = [0.02, 0.1],
      p2 = [0.5, 0.03];
    const u = 1 - t;
    return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
  };
  const lobes = 6;
  const left = Array.from({ length: lobes + 1 }, (_, i) => curve(i / lobes));
  const right = [...left].reverse().map(([x, y]) => [1 - x, y]);
  const pts = [...left, ...right.slice(1)];
  const r = (n: number) => Math.round(n * 1000) / 1000;
  let d = `M ${r(0 * sx)} ${r(1 * sy)} L ${r(0.02 * sx)} ${r(0.44 * sy)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2;
    // push the control point outward (away from the arch centre) to make a lobe
    const vx = mx - 0.5;
    const vy = my - 0.55;
    const len = hypot(vx, vy) || 1;
    d += ` Q ${r((mx + (vx / len) * 0.035) * sx)} ${r((my + (vy / len) * 0.02) * sy)} ${r(x1 * sx)} ${r(y1 * sy)}`;
  }
  return d + ` L ${r(0.98 * sx)} ${r(0.44 * sy)} L ${r(1 * sx)} ${r(1 * sy)} Z`;
}
const ARCH = archPath();
const ARCH_FRAME = archPath(100, 180);

function Kalash() {
  return (
    <svg viewBox="0 0 24 40" className="mx-auto -mb-0.5 block w-5" aria-hidden>
      <path d="M12 0 L13.4 7 H10.6 Z" fill="#C9952B" />
      <circle cx="12" cy="10" r="3.4" fill="#E8C377" />
      <path d="M5 22 Q12 13 19 22 Q19 28 12 29 Q5 28 5 22 Z" fill="#C9952B" />
      <path d="M7 15 Q12 11 17 15" stroke="#7A4F12" fill="none" />
      <rect x="6" y="29" width="12" height="3" rx="1.4" fill="#A87A28" />
      <rect x="3" y="33" width="18" height="3" rx="1.4" fill="#C9952B" />
    </svg>
  );
}

function Bell() {
  return (
    <svg viewBox="0 0 20 30" className="moods-bell absolute left-1/2 top-0 w-3 -translate-x-1/2 -translate-y-[85%]" aria-hidden>
      <line x1="10" y1="0" x2="10" y2="9" stroke="#C9952B" strokeWidth="1.4" />
      <path d="M4 22 Q4 10 10 10 Q16 10 16 22 Z" fill="#E8C377" stroke="#8A5A14" strokeWidth="0.8" />
      <circle cx="10" cy="24" r="2" fill="#8A5A14" />
    </svg>
  );
}

export function SixMoods() {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  return (
    <section id="archive" aria-labelledby="moods-title" className="pichwai-bg relative px-5 py-20 md:px-12 md:py-28 lg:px-16">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <clipPath id="shikhara" clipPathUnits="objectBoundingBox">
          <path d={ARCH} />
        </clipPath>
      </svg>
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div id="moods-title">
            <Eyebrow>{t.moods.eyebrow}</Eyebrow>
            <Headline a={t.moods.titleA} b={t.moods.titleB} className="mt-4" />
          </div>
          <p className="max-w-[380px] text-[16px] leading-relaxed text-ink/60 md:text-right md:text-[19px]">{t.moods.aside}</p>
        </div>

        <ul className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-8 md:mx-auto md:grid md:max-w-[1360px] md:grid-cols-6 md:gap-[clamp(14px,2.4vw,44px)] md:overflow-visible md:px-0">
          {moods.map((m, i) => (
            <li key={m.name} className="w-[46vw] max-w-[220px] shrink-0 snap-center md:w-auto md:max-w-none">
              <figure tabIndex={0} className="moods-arch group cursor-pointer text-center outline-none">
                <div className="relative">
                  <Bell />
                  <Kalash />
                </div>
                <div className="moods-window relative aspect-[100/180]">
                  <div className="absolute inset-0 overflow-hidden bg-[#3a1a10] [clip-path:url(#shikhara)]">
                    <Image src={m.img} alt={m.alt} fill sizes="(min-width: 768px) 16vw, 46vw" className="moods-img object-cover object-[50%_30%]" />
                  </div>
                  <svg viewBox="0 0 100 180" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
                    <path d={ARCH_FRAME} fill="none" stroke="#C9952B" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
                    <path d={ARCH_FRAME} transform="translate(5 9) scale(0.9 0.95)" fill="none" stroke="#F3DCA4" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>
                <figcaption
                  className={
                    lang === "hi"
                      ? "mt-4 font-hindi text-[16px] text-ink"
                      : "mt-5 text-[12px] font-semibold uppercase leading-snug tracking-[0.24em] text-ink md:text-[13px]"
                  }
                >
                  <span className="sr-only">{i + 1}. </span>
                  {lang === "hi" ? m.nameHi : m.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
