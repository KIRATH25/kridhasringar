"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { hero } from "@/data/content";
import { usePrefs, useT } from "@/store/prefs";
import { LogoMark } from "@/components/ui/Logo";

/**
 * Welcome screen shown on every new visit (phones, iPhone, desktop):
 * "Enter with sound" / "Enter without sound". The tap is the user gesture that lets iOS/Android play audio.
 * It is server-rendered (so it is the first thing seen) and hidden before paint for returning tabs
 * by the inline script in layout.tsx (html.entered).
 * On enter, the curtained stage parts in two halves to reveal the darshan behind it.
 */
export function EntryGate() {
  const t = useT();
  const enter = usePrefs((s) => s.enter);
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("entered")) {
      setGone(true);
      usePrefs.setState({ entered: true });
      return;
    }
    document.documentElement.classList.add("gate-open");
    return () => document.documentElement.classList.remove("gate-open");
  }, []);

  if (gone) return null;

  const go = (withSound: boolean) => {
    setOpening(true);
    void enter(withSound);
    document.documentElement.classList.remove("gate-open");
    setTimeout(() => setGone(true), 1300);
  };

  return (
    <div className={`entry-gate ${opening ? "is-opening" : ""}`} role="dialog" aria-modal="true" aria-labelledby="gate-title">
      {/* the stage, split into two curtains */}
      {(["left", "right"] as const).map((side) => (
        <div key={side} className={`entry-half entry-half--${side}`} aria-hidden>
          <div className="entry-half__img">
            <Image src={hero.stage} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
      ))}
      <div className="entry-shade" aria-hidden />

      <div className="entry-content">
        <LogoMark className="mx-auto h-20 w-20 md:h-24 md:w-24" />
        <p lang="hi" className="text-gradient-gold mt-5 font-rozha text-[28px] leading-none md:text-[34px]">
          {t.gate.blessing}
        </p>
        <h1 id="gate-title" className="mt-3 font-serif text-[34px] font-medium italic leading-tight text-white md:text-[48px]">
          {t.gate.title}
        </h1>
        <p className="mx-auto mt-3 max-w-[440px] text-[15px] leading-relaxed text-ivory/80 md:text-[17px]">{t.gate.sub}</p>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => go(true)}
            autoFocus
            className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-kumkum px-7 text-[17px] font-semibold text-white shadow-[inset_0_0_0_1px_rgb(232_195_119/0.8),0_12px_34px_-8px_rgb(201_149_43/0.7)] transition hover:shadow-[inset_0_0_0_1px_#E8C377,0_14px_40px_-6px_rgb(201_149_43/0.9)] active:scale-[0.98]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              <path d="M4 9v6h4l5 4V5L8 9H4z" />
              <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </svg>
            {t.gate.withSound}
          </button>
          <button
            type="button"
            onClick={() => go(false)}
            className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-white/10 px-7 text-[17px] font-semibold text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.45)] backdrop-blur-md transition hover:bg-white/15 active:scale-[0.98]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              <path d="M4 9v6h4l5 4V5L8 9H4z" />
              <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </svg>
            {t.gate.withoutSound}
          </button>
        </div>
        <p className="mt-5 text-[13px] text-ivory/55">{t.gate.hint}</p>
      </div>
    </div>
  );
}
