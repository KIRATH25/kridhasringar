"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Ticker } from "@/components/layout/Ticker";
import { PillLink } from "@/components/ui/PillButton";
import { RevealWords } from "@/components/ui/RevealWords";
import { Petals } from "@/components/hero/Petals";
import { hero } from "@/data/content";
import { usePrefs, useT } from "@/store/prefs";

const EASE = [0.22, 1, 0.36, 1] as const;
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: d, ease: EASE } }),
};

export function HeroClient() {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // gentle mouse parallax on the darshan (desktop only)
  const mx = useSpring(useMotionValue(0), { stiffness: 40, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 40, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgX = useTransform(mx, (v) => v * -12);
  const imgY = useTransform([my, scrollYProgress] as never, ([m, s]: number[]) => m * -8 + (reduce ? 0 : s * 90));
  const copyY = useTransform(scrollYProgress, (v) => (reduce ? 0 : v * 70));
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  return (
    <section ref={ref} id="home" aria-label="Kridha Sringar" className="relative bg-ivory p-2 md:p-3">
      <Navbar />

      <div className="relative overflow-hidden rounded-[22px] bg-[#2a0610] md:rounded-[30px] landscape:h-[calc(100svh-24px)] landscape:min-h-[620px]">
        {/* ───────── The darshan ───────── */}
        <div className="relative h-[58svh] min-h-[380px] overflow-hidden landscape:absolute landscape:inset-y-0 landscape:left-[28%] landscape:right-0 landscape:h-auto landscape:min-h-0">
          <motion.div style={{ x: imgX, y: imgY }} className="absolute inset-[-3%] will-change-transform">
            <div className="hero-darshan absolute inset-0">
              <Image
                src={hero.image}
                alt="Shri Radha Krishna in a royal white and gold shringar, in a flower-decked temple"
                fill
                priority
                fetchPriority="high"
                sizes="(orientation: portrait) 100vw, 75vw"
                className="object-cover object-[62%_35%] landscape:object-center"
              />
            </div>
          </motion.div>
          <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
          <Petals count={16} />
          {/* blend the photo into the kumkum panel */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#2a0610_0%,rgb(42_6_16/0.75)_14%,rgb(42_6_16/0)_42%)] portrait:hidden" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(0deg,rgb(42_6_16/0.75),rgb(42_6_16/0))] portrait:h-[40%] portrait:bg-[linear-gradient(0deg,#2a0610,rgb(42_6_16/0))]" />
        </div>
        {/* soft temple-gold light on the kumkum panel */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[45%] bg-[radial-gradient(80%_60%_at_20%_40%,rgb(201_149_43/0.18),transparent)] landscape:block" aria-hidden />

        {/* ───────── Copy ───────── */}
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="relative z-20 -mt-[8svh] px-5 pb-8 sm:px-8 landscape:absolute landscape:inset-y-0 landscape:left-0 landscape:mt-0 landscape:flex landscape:w-[50%] landscape:flex-col landscape:justify-center landscape:pb-[92px] landscape:pt-[110px] md:px-12 lg:px-16"
        >
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.15}
            className={`glass-dark inline-flex max-w-full items-center gap-2 self-start rounded-full px-3 py-2 font-semibold uppercase tracking-[0.1em] text-ivory/90 sm:gap-2.5 sm:px-4 sm:tracking-[0.16em] ${
              lang === "hi" ? "text-[12.5px] md:text-[14px]" : "text-[9.5px] sm:text-[11px] md:text-[12px]"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-marigold" />
            {t.hero.eyebrow}
          </motion.p>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0.3} lang="hi" className="text-gradient-gold mt-5 font-rozha text-[26px] leading-none md:mt-6 md:text-[32px]">
            {t.hero.blessing}
          </motion.p>

          <h1
            key={t.hero.headlineA}
            className={
              lang === "hi"
                ? "mt-3 font-rozha text-[clamp(44px,5.6vw,104px)] font-normal leading-[1.12] text-white [text-shadow:0_4px_30px_rgb(0_0_0/0.35)]"
                : "mt-2 font-display text-[clamp(44px,5.8vw,108px)] font-extrabold leading-[0.95] tracking-[-0.045em] text-white [text-shadow:0_4px_30px_rgb(0_0_0/0.35)]"
            }
          >
            <RevealWords text={t.hero.headlineA} onMount delay={0.4} className="block" />
            <RevealWords text={t.hero.headlineB} onMount delay={0.55} className="block" wordClassName="text-gradient-gold pb-[0.06em]" />
          </h1>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0.8} className="mt-5 max-w-[540px] text-[15.5px] leading-relaxed text-ivory/85 md:mt-6 md:text-[17.5px]">
            {t.hero.sub}
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.95} className="mt-7 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
            <PillLink href="#darshan" size="lg">
              {t.hero.primary}
            </PillLink>
            <PillLink href="#rail" size="lg" variant="secondary">
              {t.hero.secondary}
            </PillLink>
          </motion.div>

          <motion.ul variants={fadeUp} initial="hidden" animate="show" custom={1.1} className="mt-6 flex flex-wrap gap-2 md:mt-7" aria-label="Highlights">
            {t.hero.stats.map((s) => (
              <li key={s} className="glass-dark rounded-full px-3.5 py-1.5 text-[12.5px] font-medium text-ivory/85 md:text-[13.5px]">
                {s}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* ───────── Ticker ───────── */}
        <div className="relative z-30 landscape:absolute landscape:inset-x-0 landscape:bottom-0">
          <Ticker />
        </div>
      </div>
    </section>
  );
}
