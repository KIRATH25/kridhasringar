"use client";
import { Fragment } from "react";
import { useT } from "@/store/prefs";

export function Ticker() {
  const t = useT();
  const items = t.ticker;
  const row = (dup: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={dup || undefined}>
      {items.map(([label, desc], i) => (
        <Fragment key={i}>
          <span className="whitespace-nowrap px-5 text-[15px] md:text-[17px]">
            <span className="mr-2.5 font-bold uppercase tracking-[0.14em] text-gold-light">{label}</span>
            <span className="text-ivory/85">{desc}</span>
          </span>
          <span className="text-[11px] text-temple-gold">◆</span>
        </Fragment>
      ))}
    </div>
  );

  return (
    <div className="group relative z-20 overflow-hidden" role="marquee" aria-label="Kridha Sringar highlights">
      {/* arched top edge, like a gota border */}
      <svg className="block h-4 w-full text-kumkum md:h-5" viewBox="0 0 1440 20" preserveAspectRatio="none" aria-hidden>
        <path d="M0 20 Q720 -14 1440 20 Z" fill="currentColor" />
      </svg>
      <div className="relative -mt-px bg-kumkum py-3 md:py-3.5">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-light/60 to-transparent" />
        <div className="flex w-max animate-ticker group-hover:[animation-play-state:paused]">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
