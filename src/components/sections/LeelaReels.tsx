"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { clsx } from "clsx";
import { reels, type Reel } from "@/data/content";
import { site } from "@/data/site";
import { mod, useDrag } from "@/lib/useDrag";
import { useT } from "@/store/prefs";
import { Eyebrow, Headline } from "@/components/ui/SectionHead";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Close } from "@/components/ui/icons";

const N = reels.length;
/** how long each reel stays in the centre before the arc moves on */
const DWELL_MS = 9000;

const Play = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
);
const Pause = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
    <rect x="7" y="5" width="3.2" height="14" rx="1" />
    <rect x="13.8" y="5" width="3.2" height="14" rx="1" />
  </svg>
);
const Instagram = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);

/** Reel card cover: the photo of the poshak shown in this reel, on a mandir backdrop. */
function Cover({ reel, kb }: { reel: Reel; kb?: boolean }) {
  return (
    <div className={clsx("absolute inset-0", kb && "film-kenburns")}>
      <Image src={reel.cover} alt={reel.title} fill sizes="(min-width: 1024px) 240px, 45vw" className="object-cover object-[50%_35%]" />
    </div>
  );
}

/** Instagram embed URL for a reel / post link, e.g. https://www.instagram.com/reel/AbC123/ → .../reel/AbC123/embed */
export function embedUrl(link: string) {
  const m = link.match(/instagram\.com\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
  return m ? `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed` : null;
}

/** Plays the real Instagram reel (with Instagram's own sound controls) in a full-screen sheet. */
function ReelPlayer({ reel, onClose, onNext, onPrev }: { reel: Reel; onClose: () => void; onNext: () => void; onPrev: () => void }) {
  const t = useT();
  const src = embedUrl(reel.instagram)!;
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNext, onPrev]);

  return createPortal(
    <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-[#140308]/95 p-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="dialog" aria-modal="true" aria-label={reel.title}>
      <div className="flex max-h-[92svh] w-[min(420px,94vw)] flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_0_0_1px_rgb(232_195_119/0.4)]">
        <iframe
          key={src}
          src={src}
          title={`${reel.title} on Instagram`}
          className="h-[min(80svh,760px)] w-full border-0"
          allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
          allowFullScreen
          loading="lazy"
        />
        <a href={reel.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-kumkum py-3 text-[13px] font-semibold text-white">
          <Instagram className="h-4 w-4" /> {t.reels.view}
        </a>
      </div>
      <button type="button" onClick={onClose} className="absolute right-5 top-5 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-white md:right-8 md:top-7">
        {t.reels.close} <Close className="h-4 w-4" />
      </button>
      <button type="button" aria-label="Previous reel" onClick={onPrev} className="absolute left-[4%] top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink md:grid">
        <ArrowLeft className="h-5 w-5" />
      </button>
      <button type="button" aria-label="Next reel" onClick={onNext} className="absolute right-[4%] top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink md:grid">
        <ArrowRight className="h-5 w-5" />
      </button>
    </motion.div>,
    document.body,
  );
}

export function LeelaReels() {
  const t = useT();
  const [pos, setPos] = useState(3); // Reel 04 centred
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const sec = useRef<HTMLElement>(null);
  const prog = useRef(0);
  const { dx, dragging, bind } = useDrag((d) => setPos((p) => p - Math.round(d / 190)));
  const reel = reels[mod(pos, N)];
  // centre tap: play the real reel from Instagram; until its link is added, open the Instagram profile
  const play = (r: Reel) => (embedUrl(r.instagram) ? setOpen(true) : window.open(r.instagram || site.instagram.url, "_blank", "noopener,noreferrer"));

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(sec.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    prog.current = 0;
    setProgress(0);
  }, [pos]);
  useEffect(() => {
    if (paused || open || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      prog.current += Math.min(0.1, (now - last) / 1000) / (DWELL_MS / 1000);
      last = now;
      if (prog.current >= 1) {
        prog.current = 0;
        setPos((x) => x + 1);
      }
      setProgress(prog.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [paused, open, visible, pos]);

  const cards = [];
  for (let k = pos - 5; k <= pos + 5; k++) {
    const o = k - pos - dx / 190;
    const a = Math.abs(o);
    const r = reels[mod(k, N)];
    const center = k === pos;
    cards.push(
      <div
        key={k}
        role="button"
        tabIndex={a < 2.5 ? 0 : -1}
        aria-label={center ? `${r.title}: open full screen` : `Reel ${r.no}: ${r.title}`}
        onClick={() => (center ? play(r) : setPos(k))}
        onKeyDown={(e) => e.key === "Enter" && (center ? play(r) : setPos(k))}
        className={clsx("reel-card absolute left-1/2 top-10 aspect-[232/400] w-[clamp(160px,14vw,232px)] cursor-pointer overflow-hidden rounded-[18px] bg-kumkum-dark", dragging && "!transition-none")}
        style={{
          transform: `translateX(-50%) rotateY(${o * 15}deg) translateZ(var(--R)) scale(${center && !dragging ? 1.12 : 1 - Math.min(a, 4) * 0.03})`,
          opacity: a > 4.6 ? 0 : 1 - Math.max(0, a - 2.6) * 0.3,
          zIndex: 30 - Math.round(a * 2),
        }}
      >
        <Cover reel={r} kb={center} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.35),transparent_24%,transparent_48%,rgb(0_0_0/0.8))]" />
        <div className="absolute inset-x-3 top-3 flex justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[11.5px] font-bold text-white backdrop-blur-md">
            <i className={clsx("h-1.5 w-1.5 rounded-full", center ? "animate-pulse bg-[#FF4D4D]" : "bg-gold-light")} /> REEL {r.no}
          </span>
          <span className="rounded-full bg-black/45 px-2.5 py-1 text-[11.5px] font-bold text-white backdrop-blur-md">
            <Instagram className="inline h-3.5 w-3.5 align-[-2px]" /> Reel
          </span>
        </div>
        {center && (
          <span className="absolute left-1/2 top-[44%] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-xl">
            <Play />
          </span>
        )}
        <div className="absolute inset-x-4 bottom-4 text-left text-white">
          <small className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-gold-light">{r.fabric}</small>
          <h3 className="mt-1 text-[clamp(18px,1.6vw,24px)] font-bold leading-[1.08]">{r.title}</h3>
          <p className="mt-1 text-[12.5px] opacity-85">{r.occasion}</p>
          {center && (
            <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-white/25">
              <i className="block h-full bg-gradient-to-r from-temple-gold to-gold-light" style={{ width: `${progress * 100}%` }} />
            </div>
          )}
        </div>
      </div>,
    );
  }

  return (
    <section id="reels" ref={sec} aria-labelledby="reels-title" className="relative overflow-hidden bg-ivory px-5 py-20 md:px-12 md:py-28 lg:px-16">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div id="reels-title">
          <Eyebrow>{t.reels.eyebrow}</Eyebrow>
          <Headline a={t.reels.titleA} b={t.reels.titleB} gradient="b" size="xl" className="mt-4" />
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <p className="max-w-[420px] text-[16px] leading-relaxed text-ink/60 md:text-right md:text-[18px]">{t.reels.aside}</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#7A1530] via-[#B0183F] to-[#C9952B] px-5 text-[14px] font-semibold text-white"
            >
              <Instagram className="h-4.5 w-4.5" /> {t.reels.follow}
            </a>
            <button type="button" onClick={() => setPos((p) => p - 1)} aria-label="Previous reel" className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(201_149_43/0.4)]">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play reels" : "Pause reels"} className="grid h-12 w-12 place-items-center rounded-full bg-kumkum-dark text-white">
              {paused ? <Play /> : <Pause />}
            </button>
            <button type="button" onClick={() => setPos((p) => p + 1)} aria-label="Next reel" className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(201_149_43/0.4)]">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
      <div {...bind} className="reels-stage relative mt-6 h-[clamp(460px,42vw,580px)] cursor-grab touch-pan-y select-none">
        <div className="reels-ring absolute inset-0">{cards}</div>
      </div>
      {open && embedUrl(reel.instagram) && <ReelPlayer reel={reel} onClose={() => setOpen(false)} onNext={() => setPos((p) => p + 1)} onPrev={() => setPos((p) => p - 1)} />}
    </section>
  );
}
