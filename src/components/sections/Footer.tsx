"use client";
import { categories } from "@/data/products";
import { site } from "@/data/site";
import { waLink, greeting } from "@/lib/whatsapp";
import { usePrefs, useT } from "@/store/prefs";
import { LogoMark } from "@/components/ui/Logo";

export function Footer() {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const contact = [
    { label: `Instagram ${site.instagram.handle}`, href: site.instagram.url },
    { label: "WhatsApp", href: waLink(`${greeting}\n`) },
    // TODO: CLIENT_EMAIL — shown only once set in src/data/site.ts
    ...(site.email ? [{ label: site.email, href: `mailto:${site.email}` }] : []),
  ];
  return (
    <footer className="relative overflow-hidden bg-kumkum-dark text-ivory">
      <div className="pointer-events-none absolute inset-0 [background-image:var(--pichwai)] bg-[length:200px_200px] opacity-[0.07] invert" aria-hidden />
      <div className="relative mx-auto max-w-[1500px] px-5 pb-28 pt-16 md:px-12 md:pb-16 md:pt-20 lg:px-16">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
          <LogoMark className="h-20 w-20 shrink-0 md:h-28 md:w-28" />
          <p lang="hi" className="font-rozha text-[clamp(54px,11vw,170px)] leading-[1] text-transparent [-webkit-text-stroke:1.4px_#E8C377]">
            कृधा श्रृंगार
          </p>
        </div>

        <div className="mt-12 grid gap-10 border-t border-gold-light/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-light">{t.footer.shop}</h3>
            <ul className="mt-4 space-y-2 text-[15px] text-ivory/75">
              {categories.slice(1).map((c) => (
                <li key={c.id}>
                  <a href="#rail" className="hover:text-white">
                    {lang === "hi" ? c.labelHi : c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-light">{t.footer.help}</h3>
            <ul className="mt-4 space-y-2 text-[15px] text-ivory/75">
              {t.footer.helpLinks.map((l, i) => (
                <li key={l}>
                  <a href={i === 3 ? "#custom" : i === 0 ? "#rail" : waLink(`${greeting}\n${l}?`)} className="hover:text-white" {...(i === 1 || i === 2 ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-light">{t.footer.connect}</h3>
            <ul className="mt-4 space-y-2 text-[15px] text-ivory/75">
              {contact.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {c.label}
                  </a>
                </li>
              ))}
              {/* TODO: CLIENT_CITY — never invent an address */}
              {site.city && <li>{site.city}</li>}
            </ul>
          </div>
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-light">{t.footer.careTitle}</h3>
            <p className="mt-4 text-[14.5px] leading-relaxed text-ivory/70">{t.footer.care}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-gold-light/20 pt-6 text-[13px] text-ivory/55 md:flex-row">
          <span>
            {t.footer.made} · © {new Date().getFullYear()} Kridha Sringar
          </span>
          <span>{t.demoPrices}</span>
        </div>
      </div>
    </footer>
  );
}
