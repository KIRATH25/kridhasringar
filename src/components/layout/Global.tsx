"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { useBag, useBagCount, useBagTotal } from "@/store/bag";
import { useWishlist } from "@/store/wishlist";
import { usePrefs, useT } from "@/store/prefs";
import { useToast } from "@/store/toast";
import { site } from "@/data/site";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { waLink, greeting } from "@/lib/whatsapp";
import { pauseMusic, playMusic } from "@/lib/sound";
import { Close, WhatsApp, Plus } from "@/components/ui/icons";
import Image from "next/image";

/* ───────── Bag drawer (with wishlist tab) ───────── */
export function BagDrawer() {
  const t = useT();
  const open = useBag((s) => s.open);
  const setOpen = useBag((s) => s.setOpen);
  const lines = useBag((s) => s.lines);
  const setQty = useBag((s) => s.setQty);
  const total = useBagTotal();
  const wish = useWishlist((s) => s.slugs);
  const toggleWish = useWishlist((s) => s.toggle);
  const [tab, setTab] = useState<"bag" | "wish">("bag");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onWish = () => {
      setTab("wish");
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("kridha:wishlist", onWish);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("kridha:wishlist", onWish);
    };
  }, [setOpen]);

  const order = waLink(
    `${greeting}\nI'd like to order from Kridha Sringar:\n\n${lines
      .map((l, i) => `${i + 1}. ${l.name} · Size: ${l.size} · Qty: ${l.qty} · ${formatPrice(l.price * l.qty)}`)
      .join("\n")}\n\nTotal: ${formatPrice(total)} (demo prices)\nName: \nCity / pincode: `,
  );
  const wishProducts = wish.map((id) => products.find((p) => p.slug === id)).filter(Boolean);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button aria-label={t.nav.close} className="absolute inset-0 bg-kumkum-dark/50 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t.bag.title}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-ivory shadow-2xl"
          >
            {/* gota-lace top edge */}
            <svg viewBox="0 0 440 18" preserveAspectRatio="none" className="h-4 w-full" aria-hidden>
              <rect width="440" height="8" fill="#7A1530" />
              {Array.from({ length: 22 }).map((_, i) => (
                <path key={i} d={`M ${i * 20} 8 q 10 12 20 0`} fill="#C9952B" />
              ))}
            </svg>
            <div className="flex items-center justify-between px-6 pb-3 pt-4">
              <div className="flex gap-1 rounded-full bg-kumkum/5 p-1 text-[14px] font-semibold">
                {(["bag", "wish"] as const).map((k) => (
                  <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={clsx("rounded-full px-4 py-2", tab === k ? "bg-kumkum text-white" : "text-ink/60")}>
                    {k === "bag" ? `${t.bag.title} (${lines.reduce((n, l) => n + l.qty, 0)})` : `${t.nav.wishlist} (${wish.length})`}
                  </button>
                ))}
              </div>
              <button onClick={() => setOpen(false)} aria-label={t.nav.close} className="grid h-11 w-11 place-items-center rounded-full hover:bg-kumkum/5">
                <Close className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {tab === "bag" ? (
                lines.length === 0 ? (
                  <p className="py-16 text-center font-serif text-[20px] italic text-ink/55">{t.bag.empty}</p>
                ) : (
                  <ul className="divide-y divide-temple-gold/20">
                    {lines.map((l) => (
                      <li key={l.id + l.size} className="flex gap-3 py-4">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F6EEDF]">
                          {l.img ? (
                            <div className="relative h-full w-full">
                              <Image src={l.img} alt="" fill sizes="80px" className="object-contain p-1" />
                            </div>
                          ) : null}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[15px] font-medium leading-snug">{l.name}</p>
                          <p className="mt-0.5 text-[13px] text-ink/55">
                            {t.bag.size}: {l.size}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center rounded-full shadow-[inset_0_0_0_1px_rgb(201_149_43/0.45)]">
                              <button aria-label="−" onClick={() => setQty(l.id, l.size, l.qty - 1)} className="h-8 w-8 text-[18px]">
                                −
                              </button>
                              <span className="w-6 text-center text-[14px]">{l.qty}</span>
                              <button aria-label="+" onClick={() => setQty(l.id, l.size, l.qty + 1)} className="grid h-8 w-8 place-items-center">
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="text-[15px] font-semibold">{formatPrice(l.price * l.qty)}</span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )
              ) : wish.length === 0 ? (
                <p className="py-16 text-center font-serif text-[20px] italic text-ink/55">♡</p>
              ) : (
                <ul className="divide-y divide-temple-gold/20">
                  {wish.map((id) => {
                    const p = wishProducts.find((x) => x!.slug === id);
                    return (
                      <li key={id} className="flex items-center gap-3 py-3">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#F6EEDF]">
                          {p && <Image src={p.img.poshak} alt="" fill sizes="56px" className="object-contain p-1" />}
                        </div>
                        <p className="flex-1 text-[14.5px]">{p ? p.name : id.replace(/^(pick|utsav|look|custom)-/, "").replace(/-/g, " ")}</p>
                        <button onClick={() => toggleWish(id)} className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/50 hover:text-kumkum">
                          {t.bag.remove}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {tab === "bag" && lines.length > 0 && (
              <div className="border-t border-temple-gold/25 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[15px] text-ink/60">{t.bag.total}</span>
                  <b className="text-[24px]">{formatPrice(total)}</b>
                </div>
                <p className="text-right text-[11.5px] text-ink/40">{t.demoPrices}</p>
                <a href={order} target="_blank" rel="noopener noreferrer" className="mt-3 flex h-14 items-center justify-center gap-2 rounded-full bg-[#1FA855] text-[16px] font-semibold text-white">
                  <WhatsApp className="h-5 w-5" /> {t.bag.checkout}
                </a>
                {site.flags.razorpayCheckout && (
                  // TODO: wire Razorpay once the client sets it up (flag in src/data/site.ts)
                  <button className="mt-2 h-12 w-full rounded-full bg-kumkum text-white">{t.bag.razorpay}</button>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────── Toast ───────── */
export function Toaster() {
  const toast = useToast((s) => s.toast);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[95] flex justify-center px-4 md:bottom-8" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="rounded-full bg-kumkum-dark px-5 py-3 text-[14px] text-ivory shadow-[0_0_0_1px_rgb(232_195_119/0.5),0_18px_40px_-12px_rgb(0_0_0/0.5)]"
          >
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───────── Floating WhatsApp (+ mobile bag bar) ───────── */
export function FloatingActions() {
  const t = useT();
  const count = useBagCount();
  const total = useBagTotal();
  const setOpen = useBag((s) => s.setOpen);
  return (
    <>
      <a
        href={waLink(`${greeting}\nI have a question about Kridha Sringar poshak.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.nav.cta}
        className={clsx("fixed right-4 z-[65] grid h-14 w-14 place-items-center rounded-full bg-[#1FA855] text-white shadow-[0_12px_30px_-8px_rgb(31_168_85/0.7)] md:bottom-6 md:right-6", count > 0 ? "bottom-[88px]" : "bottom-5")}
      >
        <span className="absolute inset-0 animate-[pulse-ring_2.4s_cubic-bezier(0.22,1,0.36,1)_infinite] rounded-full bg-[#1FA855]" aria-hidden />
        <WhatsApp className="relative h-7 w-7" />
      </a>
      <AnimatePresence>
        {count > 0 && (
          <motion.button
            type="button"
            initial={{ y: 90 }}
            animate={{ y: 0 }}
            exit={{ y: 90 }}
            onClick={() => setOpen(true)}
            className="fixed inset-x-3 bottom-3 z-[64] flex h-14 items-center justify-between rounded-full bg-kumkum px-6 text-white shadow-[inset_0_0_0_1px_rgb(232_195_119/0.6),0_14px_30px_-10px_rgb(74_10_28/0.6)] md:hidden"
          >
            <span className="font-semibold">
              {t.bag.title} · {count}
            </span>
            <span className="font-semibold">{formatPrice(total)}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

/* ───────── Custom cursor (desktop only): a small gold ring ───────── */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    let x = -100,
      y = -100,
      cx = -100,
      cy = -100,
      raf = 0;
    // animates only while the ring is catching up; idle = no work per frame
    const loop = () => {
      cx += (x - cx) * 0.25;
      cy += (y - cy) * 0.25;
      if (ring.current) ring.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const el = e.target as HTMLElement;
      ring.current?.classList.toggle("is-hot", !!el.closest("a,button,[role=button],[role=tab],[role=radio],input,label"));
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  if (!on) return null;
  return <div ref={ring} className="gold-cursor" aria-hidden />;
}

/* ───────── Background bhajan: pause when the tab/app is hidden, resume when back (if sound is on) ───────── */
export function SoundKeeper() {
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) pauseMusic();
      else if (usePrefs.getState().sound) void playMusic();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  return null;
}
