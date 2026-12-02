"use client";
import { motion, useReducedMotion } from "framer-motion";

type Props = {
  text: string;
  className?: string;
  /** class applied to each word (e.g. a gradient) */
  wordClassName?: string;
  delay?: number;
  /** reveal on mount instead of when scrolled into view */
  onMount?: boolean;
  stagger?: number;
};

/** Headline words rise in one by one (40 ms stagger). Screen readers get the plain text. */
export function RevealWords({ text, className, wordClassName, delay = 0, onMount = false, stagger = 0.04 }: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const trigger = onMount ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } };

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        initial={reduce ? false : "hidden"}
        {...trigger}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
        className="inline"
      >
        {words.map((w, i) => (
          <span key={i} className="-my-[0.14em] inline-block overflow-hidden py-[0.14em] align-bottom">
            <motion.span
              className={`inline-block ${wordClassName ?? ""}`}
              variants={{
                hidden: { y: "105%", opacity: 0 },
                show: { y: "0%", opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
