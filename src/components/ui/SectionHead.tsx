"use client";
import { clsx } from "clsx";
import { RevealWords } from "./RevealWords";
import { usePrefs } from "@/store/prefs";

/** Eyebrow with a 24px gold line, then a headline whose second half carries gradient A or B. */
export function Eyebrow({ children, center, light, className }: { children: React.ReactNode; center?: boolean; light?: boolean; className?: string }) {
  return (
    <p
      className={clsx(
        "flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] md:text-[13px]",
        center && "justify-center",
        light ? "text-gold-light/85" : "text-ink/60",
        className,
      )}
    >
      <span className="h-px w-6 bg-temple-gold" aria-hidden />
      {children}
    </p>
  );
}

export function Headline({
  a,
  b,
  gradient = "a",
  as: Tag = "h2",
  className,
  light,
  size = "lg",
  stack,
}: {
  a: string;
  b: string;
  gradient?: "a" | "b" | "gold";
  as?: "h2" | "h3";
  className?: string;
  light?: boolean;
  size?: "lg" | "xl";
  /** put the gradient half on its own line */
  stack?: boolean;
}) {
  const lang = usePrefs((s) => s.lang);
  return (
    <Tag
      className={clsx(
        lang === "hi" ? "font-rozha font-normal leading-[1.15]" : "font-display font-extrabold leading-[1.02] tracking-[-0.04em]",
        size === "xl" ? "text-[clamp(44px,6.4vw,104px)]" : "text-[clamp(38px,5.2vw,84px)]",
        light ? "text-white" : "text-ink",
        className,
      )}
    >
      <RevealWords text={a} className={stack ? "block" : "mr-[0.22em]"} />
      <RevealWords text={b} className={stack ? "block" : undefined} wordClassName={gradient === "a" ? "text-gradient-a pb-[0.08em]" : gradient === "b" ? "text-gradient-b pb-[0.08em]" : "text-gradient-gold pb-[0.08em]"} delay={0.12} />
    </Tag>
  );
}
