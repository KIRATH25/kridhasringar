"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { Logo } from "@/components/ui/Logo";
import { Bag, Close, Heart, Menu, WhatsApp, ArrowUpRight } from "@/components/ui/icons";

/** Speaker with animated sound waves while the bhajan plays */
function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" stroke="none" />
      {on ? (
        <g className="sound-waves">
          <path d="M15.5 9a4 4 0 0 1 0 6" />
          <path d="M18 6.5a7.5 7.5 0 0 1 0 11" />
        </g>
      ) : (
        <path d="M16 9.5l5 5M21 9.5l-5 5" />
      )}
    </svg>
  );
}
import { usePrefs, useT } from "@/store/prefs";
import { useBag, useBagCount } from "@/store/bag";
import { useWishlist } from "@/store/wishlist";
import { waLink, greeting } from "@/lib/whatsapp";

export const NAV_SECTIONS = [
  { id: "home", key: "home" },
  { id: "darshan", key: "darshan" },
  { id: "pick", key: "pick" },
  { id: "rail", key: "rail" },
  { id: "reels", key: "reels" },
  { id: "utsav", key: "utsav" },
  { id: "custom", key: "custom" },
] as const;

function useActiveSection() {
  const [active, setActive] = useState<string>("home");
  useEffect(() => {
    const els = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function LangToggle({ dark = true, id }: { dark?: boolean; id: string }) {
  const lang = usePrefs((s) => s.lang);
  const setLang = usePrefs((s) => s.setLang);
  const t = useT();
  return (
    <div
      role="group"
      aria-label={t.nav.langLabel}
      className={clsx(
        "relative flex h-11 items-center rounded-full p-1 text-[13px] font-semibold",
        dark ? "bg-black/25 shadow-[inset_0_0_0_1px_rgb(232_195_119/0.35)]" : "bg-kumkum/5 shadow-[inset_0_0_0_1px_rgb(122_21_48/0.2)]",
      )}
    >
      {(["en", "hi"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={clsx(
            "relative z-10 h-9 min-w-10 rounded-full px-2.5 transition-colors",
            lang === l ? "text-kumkum-dark" : dark ? "text-white/75 hover:text-white" : "text-ink/60 hover:text-ink",
            l === "hi" && "font-hindi text-[14px]",
          )}
        >
          {lang === l && (
            <motion.span layoutId={`lang-pill-${id}`} className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-[#F6DFA4] to-gold-light" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
          )}
          {l === "en" ? "EN" : "हिंदी"}
        </button>
      ))}
    </div>
  );
}

function IconButton({ label, onClick, children, badge, id, pressed }: { label: string; onClick?: () => void; children: React.ReactNode; badge?: number; id?: string; pressed?: boolean }) {
  return (
    <button
      type="button"
      id={id}
      aria-pressed={pressed}
      onClick={onClick}
      aria-label={badge ? `${label} (${badge})` : label}
      className="relative grid h-11 w-11 place-items-center rounded-full text-white/90 shadow-[inset_0_0_0_1px_rgb(232_195_119/0.4)] transition hover:bg-white/10 hover:text-white hover:shadow-[inset_0_0_0_1px_rgb(232_195_119/0.85)]"
    >
      {children}
      {!!badge && (
        <motion.span
          key={badge}
          initial={{ scale: 0.4 }}
          animate={{ scale: 1 }}
          className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold-light px-1 text-[11px] font-bold text-kumkum-dark"
        >
          {badge}
        </motion.span>
      )}
    </button>
  );
}

export function Navbar() {
  const t = useT();
  const active = useActiveSection();
  const count = useBagCount();
  const wish = useWishlist((s) => s.slugs.length);
  const setBagOpen = useBag((s) => s.setOpen);
  const bump = useBag((s) => s.bump);
  const sound = usePrefs((s) => s.sound);
  const setSound = usePrefs((s) => s.setSound);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const cta = waLink(`${greeting}\nI'd like to order a poshak from Kridha Sringar.`);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
        <nav
          aria-label="Main"
          className={clsx(
            "glass-dark pointer-events-auto mx-auto flex max-w-[1720px] items-center justify-between rounded-full pl-3 pr-2 transition-all duration-500 ease-[var(--ease-temple)] md:pl-6 md:pr-3",
            scrolled ? "h-[64px] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)] md:h-[72px]" : "h-[68px] md:h-[84px]",
            scrolled && "!bg-[rgb(52_10_22/0.78)]",
          )}
        >
          <a href="#home" className="shrink-0 rounded-full" aria-label="Kridha Sringar, home">
            <Logo />
          </a>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {NAV_SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  className={clsx(
                    "relative isolate block rounded-full px-3.5 py-2.5 text-[14.5px] font-medium transition-colors 2xl:px-4 2xl:text-[15.5px]",
                    active === s.id ? "text-kumkum-dark" : "text-white/80 hover:text-white",
                  )}
                >
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-[#F6DFA4] to-gold-light shadow-[0_6px_20px_-6px_rgb(232_195_119/0.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {t.nav[s.key]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <LangToggle id="bar" />
            </div>
            {/* mute / unmute the bhajan: always visible, phones included */}
            <IconButton label={sound ? t.sound.on : t.sound.off} pressed={sound} onClick={() => void setSound(!sound)}>
              <SoundIcon on={sound} />
            </IconButton>
            <div className="hidden sm:block">
              <IconButton label={t.nav.wishlist} badge={wish} onClick={() => window.dispatchEvent(new Event("kridha:wishlist"))}>
                <Heart className="h-5 w-5" />
              </IconButton>
            </div>
            <motion.div key={bump} animate={bump ? { scale: [1, 1.22, 1] } : undefined} transition={{ duration: 0.45 }}>
              <IconButton id="bag-btn" label={t.nav.bag} badge={count} onClick={() => setBagOpen(true)}>
                <Bag className="h-5 w-5" />
              </IconButton>
            </motion.div>
            <a
              href={cta}
              target="_blank"
              rel="noopener noreferrer"
              className="group/pill hidden h-12 items-center gap-2.5 rounded-full bg-kumkum pl-5 pr-1.5 text-[15px] font-semibold text-white shadow-[inset_0_0_0_1px_rgb(232_195_119/0.7)] transition hover:shadow-[inset_0_0_0_1px_rgb(232_195_119/1),0_10px_30px_-6px_rgb(201_149_43/0.7)] lg:inline-flex md:h-[52px]"
            >
              <span className="hidden 2xl:inline">{t.nav.cta}</span>
              <span className="2xl:hidden">{t.nav.ctaShort}</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-kumkum transition-transform duration-300 group-hover/pill:rotate-45 md:h-10 md:w-10">
                <ArrowUpRight className="h-[18px] w-[18px]" />
              </span>
            </a>
            <button
              type="button"
              onClick={() => setMenu(true)}
              aria-label={t.nav.menu}
              aria-expanded={menu}
              className="grid h-11 w-11 place-items-center rounded-full bg-gold-light text-kumkum-dark xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile / tablet menu sheet */}
      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-0 z-[60] xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button aria-label={t.nav.close} className="absolute inset-0 bg-kumkum-dark/60 backdrop-blur-sm" onClick={() => setMenu(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.menu}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
              className="absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto rounded-t-[32px] bg-gradient-to-b from-kumkum-dark to-[#2a0610] px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 text-white shadow-[0_-1px_0_0_rgb(232_195_119/0.5)]"
            >
              <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-gold-light/40" />
              <div className="mb-6 flex items-center justify-between">
                <Logo />
                <button onClick={() => setMenu(false)} aria-label={t.nav.close} className="grid h-11 w-11 place-items-center rounded-full shadow-[inset_0_0_0_1px_rgb(232_195_119/0.5)]">
                  <Close className="h-5 w-5" />
                </button>
              </div>
              <ul className="divide-y divide-gold-light/15 border-y border-gold-light/15">
                {NAV_SECTIONS.map((s, i) => (
                  <motion.li key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>
                    <a
                      href={`#${s.id}`}
                      onClick={() => setMenu(false)}
                      className={clsx("flex items-center justify-between py-4 text-[22px] font-bold tracking-tight", active === s.id ? "text-gold-light" : "text-white")}
                    >
                      {t.nav[s.key]}
                      <ArrowUpRight className="h-5 w-5 opacity-60" />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 flex items-center justify-between gap-3">
                <LangToggle id="sheet" />
                <a
                  href={cta}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#1FA855] font-semibold text-white"
                >
                  <WhatsApp className="h-5 w-5" /> {t.nav.cta}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
