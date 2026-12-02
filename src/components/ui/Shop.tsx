"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { Heart, Plus } from "./icons";
import { useWishlist } from "@/store/wishlist";
import { useBag, type BagItem } from "@/store/bag";
import { usePrefs, useT } from "@/store/prefs";
import { useToast } from "@/store/toast";
import { ghanti } from "@/lib/sound";

/** Fly a gold dot from an element to the bag icon. */
export function flyToBag(from?: HTMLElement | null) {
  const target = document.getElementById("bag-btn");
  if (!from || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const dot = document.createElement("div");
  dot.className = "fly-dot";
  dot.style.left = `${a.left + a.width / 2 - 9}px`;
  dot.style.top = `${a.top + a.height / 2 - 9}px`;
  document.body.appendChild(dot);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  dot
    .animate(
      [
        { transform: "translate(0,0) scale(1)" },
        { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 110}px) scale(1.25)`, offset: 0.5 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.4)`, opacity: 0.6 },
      ],
      { duration: 780, easing: "cubic-bezier(.5,0,.3,1)" },
    )
    .addEventListener("finish", () => dot.remove());
}

/** Add-to-bag with toast, opt-in ghanti and the flying dot. */
export function useAddToBag() {
  const add = useBag((s) => s.add);
  const addMany = useBag((s) => s.addMany);
  const show = useToast((s) => s.show);
  const sound = usePrefs((s) => s.sound);
  const t = useT();
  return (items: BagItem | BagItem[], from?: HTMLElement | null, size?: string) => {
    if (Array.isArray(items)) addMany(items, size);
    else add(items, size);
    flyToBag(from);
    if (sound) ghanti();
    show(`${t.bag.added}: ${Array.isArray(items) ? `${items.length} ×` : items.name}`);
  };
}

const SPARKS = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);

/** Heart with a small burst of gold sparkles when saved. */
export function WishButton({ id, name, className, size = 18 }: { id: string; name: string; className?: string; size?: number }) {
  const on = useWishlist((s) => s.slugs.includes(id));
  const toggle = useWishlist((s) => s.toggle);
  const show = useToast((s) => s.show);
  const t = useT();
  const [burst, setBurst] = useState(0);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${on ? t.bag.unwished : t.nav.wishlist}: ${name}`}
      onClick={(e) => {
        e.stopPropagation();
        toggle(id);
        if (!on) setBurst((b) => b + 1);
        show(`${on ? t.bag.unwished : t.bag.wished}: ${name}`);
      }}
      className={clsx("grid place-items-center transition-transform active:scale-90", !className?.includes("absolute") && "relative", on ? "text-kumkum" : "", className)}
    >
      <Heart filled={on} style={{ width: size, height: size }} />
      <AnimatePresence>
        {burst > 0 && (
          <motion.span key={burst} className="pointer-events-none absolute inset-0" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.7, delay: 0.25 }}>
            {SPARKS.map((a, i) => (
              <motion.i
                key={i}
                className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-gold-light"
                initial={{ x: -3, y: -3, scale: 0.4 }}
                animate={{ x: Math.cos(a) * 22 - 3, y: Math.sin(a) * 22 - 3, scale: 1 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              />
            ))}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export function PlusButton({ onAdd, label, className }: { onAdd: (el: HTMLElement) => void; label: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onAdd(e.currentTarget);
      }}
      className={clsx("grid place-items-center transition-transform active:scale-90", className)}
    >
      <Plus className="h-[18px] w-[18px]" />
    </button>
  );
}
