import { useId } from "react";

type Props = {
  className?: string;
  /** "gold" = monochrome gold (dark backgrounds); "ink" = kumkum ink with coloured feather (light backgrounds) */
  tone?: "gold" | "ink";
  title?: string;
};

/**
 * Kridha Sringar mark, recreated from the client's business card:
 * thin circle, Devanagari "कृधा श्रृंगार", a bansuri across the left,
 * a mor pankh crowning the top and a nath curl with pearls at the lower right.
 * TODO: replace with the client's original logo file when supplied.
 */
export function LogoMark({ className, tone = "gold", title = "Kridha Sringar" }: Props) {
  const id = useId().replace(/:/g, "");
  const stroke = tone === "gold" ? `url(#g-${id})` : "#7A1530";
  const text = tone === "gold" ? `url(#g-${id})` : "#4A0A1C";

  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={title}>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6DFA4" />
          <stop offset="0.5" stopColor="#E8C377" />
          <stop offset="1" stopColor="#C9952B" />
        </linearGradient>
        <radialGradient id={`eye-${id}`} cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#0B1E5B" />
          <stop offset="0.45" stopColor="#1F3A93" />
          <stop offset="0.7" stopColor="#0E5E6F" />
          <stop offset="1" stopColor="#3F8A6E" />
        </radialGradient>
      </defs>

      {/* outer circle — open at the top where the feather sits */}
      <path
        className="logo-ring"
        d="M 47 19.6 A 44 44 0 1 0 82 24"
        fill="none"
        stroke={stroke}
        strokeWidth="1.3"
        strokeLinecap="round"
        pathLength={1}
      />

      {/* mor pankh: quill + barbs + eye */}
      <g className="logo-feather" transform="rotate(-18 66 20)">
        <path d="M 40 26 Q 58 21 80 18" fill="none" stroke={stroke} strokeWidth="0.9" />
        {Array.from({ length: 11 }).map((_, i) => {
          const x = 46 + i * 3;
          const y = 24.6 - i * 0.55;
          return (
            <g key={i} stroke={stroke} strokeWidth="0.45" opacity={0.85}>
              <path d={`M ${x} ${y} q 2 -6 5 -8`} fill="none" />
              <path d={`M ${x} ${y} q 2 5 5 6.5`} fill="none" />
            </g>
          );
        })}
        <ellipse cx="80" cy="18" rx="9" ry="6.6" fill={tone === "gold" ? "none" : "#3F8A6E"} stroke={stroke} strokeWidth="0.8" />
        <ellipse cx="80.6" cy="18.2" rx="6" ry="4.4" fill={tone === "gold" ? "#C9952B" : "#E8C377"} opacity={tone === "gold" ? 0.35 : 1} />
        <ellipse cx="81" cy="18.4" rx="3.8" ry="2.9" fill={tone === "gold" ? `url(#g-${id})` : `url(#eye-${id})`} />
        <ellipse cx="81.6" cy="18.6" rx="1.5" ry="1.2" fill={tone === "gold" ? "#4A0A1C" : "#0B1E5B"} />
      </g>

      {/* bansuri: diagonal from upper-left to bottom */}
      <g transform="rotate(54 40 72)">
        <rect x="6" y="69.4" width="68" height="5.2" rx="2.6" fill="none" stroke={stroke} strokeWidth="1.1" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={32 + i * 6} cy="72" r="0.95" fill={stroke} />
        ))}
        <path d="M 13 69.4 v 5.2 M 16 69.4 v 5.2 M 64 69.4 v 5.2 M 67 69.4 v 5.2" stroke={stroke} strokeWidth="0.8" />
      </g>

      {/* Devanagari wordmark */}
      <text x="62" y="64" textAnchor="middle" fill={text} style={{ fontFamily: "var(--font-rozha-src), serif" }} fontSize="30">
        कृधा
      </text>
      <text x="67" y="83" textAnchor="middle" fill={text} style={{ fontFamily: "var(--font-tiro), serif" }} fontSize="13.5">
        श्रृंगार
      </text>

      {/* leaf sprig under the text */}
      <path d="M 56 93 q 8 -2 16 0" fill="none" stroke={stroke} strokeWidth="0.8" />
      <path d="M 60 92.6 q 1.5 -3.4 4 -3.6 q -1 2.6 -4 3.6 Z M 66 92.6 q 1.5 -3.4 4 -3.6 q -1 2.6 -4 3.6 Z" fill={stroke} />

      {/* nath curl with pearls */}
      <path d="M 99 70 a 11 11 0 1 1 -9 19 a 6 6 0 0 1 4 -9" fill="none" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="96" cy="94" r="2.4" fill={tone === "gold" ? "#FFF6E0" : "#FFFFFF"} stroke={stroke} strokeWidth="0.6" />
      <circle cx="100.6" cy="92.4" r="1.7" fill={tone === "gold" ? "#FFF6E0" : "#FFFFFF"} stroke={stroke} strokeWidth="0.5" />
      <circle cx="92.4" cy="96.6" r="1.5" fill={stroke} />
    </svg>
  );
}

export function Logo({ className, tone = "gold" }: { className?: string; tone?: "gold" | "ink" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark tone={tone} className="h-12 w-12 shrink-0 md:h-14 md:w-14" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[22px] italic font-medium tracking-tight md:text-[25px] ${tone === "gold" ? "text-gradient-gold" : "text-kumkum-dark"}`}
        >
          Kridha Sringar
        </span>
        <span className={`keep-tracking mt-1 text-[8.5px] font-semibold uppercase tracking-[0.32em] ${tone === "gold" ? "text-gold-light/80" : "text-kumkum/70"}`}>
          Poshak · Shringar
        </span>
      </span>
    </span>
  );
}
