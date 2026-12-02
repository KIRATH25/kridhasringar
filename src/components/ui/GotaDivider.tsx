/** Gota-lace scallop divider between sections (pure SVG). */
export function GotaDivider({ flip, tone = "ivory" }: { flip?: boolean; tone?: "ivory" | "kumkum" }) {
  const n = 48;
  const w = 1440 / n;
  let d = "M0 0 H1440 V10";
  for (let i = n - 1; i >= 0; i--) d += ` Q ${i * w + w / 2} 30 ${i * w} 10`;
  d += " Z";
  return (
    <div aria-hidden className={`pointer-events-none relative z-10 -my-px h-5 md:h-7 ${flip ? "rotate-180" : ""}`}>
      <svg viewBox="0 0 1440 34" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="gota-g" x1="0" x2="1">
            <stop offset="0" stopColor="#E8C377" />
            <stop offset="0.5" stopColor="#C9952B" />
            <stop offset="1" stopColor="#E8C377" />
          </linearGradient>
        </defs>
        <path d={d} fill={tone === "kumkum" ? "#4A0A1C" : "#FFFBF2"} />
        <path d={d.replace("M0 0 H1440 V10", "M1440 10").replace(" Z", "")} fill="none" stroke="url(#gota-g)" strokeWidth="2" />
        {Array.from({ length: n }).map((_, i) => (
          <circle key={i} cx={i * w + w / 2} cy="22" r="1.8" fill="#C9952B" />
        ))}
      </svg>
    </div>
  );
}
