"use client";
import { useId } from "react";
import { cos, sin } from "@/lib/trig";

/* ───────────────────────── Types ───────────────────────── */
export type Shape =
  | "chakra"
  | "kamal"
  | "frill"
  | "lehenga"
  | "patka"
  | "jhula"
  | "chunri"
  | "yugal"
  | "knit"
  | "kashmiri"
  | "accessory"
  | "folded";
export type Fabric = "satin" | "velvet" | "brocade" | "net" | "cotton" | "woollen" | "tissue";
export type Work = "gota" | "pearl" | "stone" | "zari" | "sequin";
export type Headwear = "pagdi" | "mukut" | "topi" | "crown" | "none";

export type Art = {
  shape: Shape;
  c1: string;
  c2: string;
  /** lace / trim colour (gota) */
  c3?: string;
  fabric: Fabric;
  work: Work[];
  segments?: number;
  /** Devanagari naam embroidery (patka) */
  text?: string;
  headwear?: Headwear;
  /** the poshak's AI-generated photo (transparent PNG). When the file exists it replaces this artwork everywhere. */
  photo?: string;
  /** optional back-view photo (shown by the rail detail's Back toggle when it exists) */
  photoBack?: string;
};

const GOLD = "#D9A441";
const GOLD_D = "#8A5A14";
const PEARL = "#FFF8EC";

/* ───────────────────────── Helpers ───────────────────────── */
const f = (n: number) => Math.round(n * 10) / 10;
const pt = (cx: number, cy: number, r: number, a: number) => `${f(cx + cos(a) * r)} ${f(cy + sin(a) * r)}`;
const wedge = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) =>
  `M ${pt(cx, cy, r0, a0)} L ${pt(cx, cy, r1, a0)} A ${r1} ${r1} 0 0 1 ${pt(cx, cy, r1, a1)} L ${pt(cx, cy, r0, a1)} A ${r0} ${r0} 0 0 0 ${pt(cx, cy, r0, a0)} Z`;

/** Scalloped (gota-lace) outline around a circle */
function scallopPath(cx: number, cy: number, r: number, bump: number, count: number) {
  let d = "";
  for (let i = 0; i < count; i++) {
    const a0 = (i / count) * Math.PI * 2;
    const a1 = ((i + 1) / count) * Math.PI * 2;
    const am = (a0 + a1) / 2;
    d += `${i === 0 ? "M" : "L"} ${pt(cx, cy, r, a0)} Q ${pt(cx, cy, r + bump * 2, am)} ${pt(cx, cy, r, a1)} `;
  }
  return d + "Z";
}

export const contrast = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const l = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return l > 160 ? "#7A1530" : PEARL;
};

/* ───────────────────────── Defs: fabric textures ───────────────────────── */
function Defs({ id, art }: { id: string; art: Art }) {
  const lace = art.c3 || GOLD;
  return (
    <defs>
      <radialGradient id={`${id}-sheen`} cx="0.36" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#fff" stopOpacity={art.fabric === "velvet" ? 0.16 : art.fabric === "satin" || art.fabric === "tissue" ? 0.42 : 0.24} />
        <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity={art.fabric === "velvet" ? 0.38 : 0.22} />
      </radialGradient>
      <linearGradient id={`${id}-gold`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#FBE7AE" />
        <stop offset="0.5" stopColor={lace} />
        <stop offset="1" stopColor={GOLD_D} />
      </linearGradient>
      <radialGradient id={`${id}-shadow`}>
        <stop offset="0" stopColor="#3A1A10" stopOpacity="0.35" />
        <stop offset="1" stopColor="#3A1A10" stopOpacity="0" />
      </radialGradient>
      {/* texture overlay */}
      <pattern id={`${id}-tex`} width="16" height="16" patternUnits="userSpaceOnUse">
        {art.fabric === "brocade" && (
          <g stroke={GOLD} strokeWidth="0.9" fill="none" opacity="0.6">
            <path d="M8 0 L16 8 L8 16 L0 8Z" />
            <circle cx="8" cy="8" r="1.6" fill={GOLD} />
          </g>
        )}
        {art.fabric === "net" && <circle cx="4" cy="4" r="1.2" fill="#fff" opacity="0.45" />}
        {art.fabric === "cotton" && (
          <g fill="#fff" opacity="0.55">
            <circle cx="4" cy="4" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
          </g>
        )}
        {art.fabric === "woollen" && (
          <path d="M0 4 L4 8 L8 4 L12 8 L16 4 M0 12 L4 16 L8 12 L12 16 L16 12" stroke="#000" strokeOpacity="0.16" strokeWidth="1.4" fill="none" />
        )}
        {art.fabric === "tissue" && <path d="M0 16 L16 0" stroke="#fff" strokeOpacity="0.4" strokeWidth="1" />}
        {art.fabric === "velvet" && <circle cx="8" cy="8" r="0.7" fill="#000" opacity="0.18" />}
        {art.fabric === "satin" && <path d="M0 8 Q 8 4 16 8" stroke="#fff" strokeOpacity="0.12" fill="none" />}
      </pattern>
      <pattern id={`${id}-leheriya`} width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <rect width="18" height="9" fill="#fff" opacity="0.18" />
        <rect y="8" width="18" height="1.6" fill={lace} opacity="0.8" />
      </pattern>
      <pattern id={`${id}-bandhani`} width="12" height="12" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.4" fill="#fff" opacity="0.85" />
        <circle cx="9" cy="9" r="1.4" fill="#FFE08A" opacity="0.85" />
      </pattern>
    </defs>
  );
}

/* ───────────────────────── Work layers ───────────────────────── */
function CircleWork({ id, art, cx, cy, r, n }: { id: string; art: Art; cx: number; cy: number; r: number; n: number }) {
  const w = new Set(art.work);
  const stone = art.c2 === art.c1 ? "#B0183F" : contrast(art.c1) === PEARL ? "#E8C377" : "#7A1530";
  return (
    <g>
      {w.has("gota") && (
        <g>
          <circle cx={cx} cy={cy} r={r - 7} fill="none" stroke={`url(#${id}-gold)`} strokeWidth="12" />
          <circle cx={cx} cy={cy} r={r - 7} fill="none" stroke={GOLD_D} strokeWidth="1" strokeDasharray="2 5" opacity="0.7" />
        </g>
      )}
      {w.has("pearl") &&
        Array.from({ length: Math.round((Math.PI * 2 * (r - 7)) / 11) }).map((_, i, arr) => {
          const a = (i / arr.length) * Math.PI * 2;
          return <circle key={i} cx={cx + cos(a) * (r - 7)} cy={cy + sin(a) * (r - 7)} r="2.6" fill={PEARL} stroke="#D9CBB0" strokeWidth="0.5" />;
        })}
      {Array.from({ length: n }).map((_, i) => {
        const a = ((i + 0.5) / n) * Math.PI * 2 - Math.PI / 2;
        const x = cx + cos(a) * r * 0.62;
        const y = cy + sin(a) * r * 0.62;
        return (
          <g key={i}>
            {w.has("stone") && (
              <g>
                <circle cx={x} cy={y} r="6.5" fill={`url(#${id}-gold)`} />
                <circle cx={x} cy={y} r="4" fill={stone} />
                <circle cx={x - 1.3} cy={y - 1.3} r="1.2" fill="#fff" opacity="0.8" />
              </g>
            )}
            {w.has("zari") && (
              <path
                d={`M ${f(x - 7)} ${f(y + 3)} q 7 -12 14 0 M ${f(x - 4)} ${f(y + 8)} q 4 -6 8 0`}
                stroke={GOLD}
                strokeWidth="1.4"
                fill="none"
                transform={`rotate(${f((a * 180) / Math.PI + 90)} ${f(x)} ${f(y)})`}
              />
            )}
            {w.has("sequin") &&
              [0.35, 0.82].map((k) => (
                <circle key={k} cx={cx + cos(a + 0.12) * r * k} cy={cy + sin(a + 0.12) * r * k} r="2.2" fill={i % 2 ? "#F3F3F3" : "#F6D77C"} opacity="0.95" />
              ))}
            {w.has("pearl") && <circle cx={cx + cos(a) * r * 0.86} cy={cy + sin(a) * r * 0.86} r="3" fill={PEARL} />}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────────────────── Headwear ───────────────────────── */
export function HeadwearArt({ kind, art, x, y, s = 1 }: { kind: Headwear; art: Art; x: number; y: number; s?: number }) {
  if (kind === "none") return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {kind === "pagdi" && (
        <g>
          <path d="M -46 18 Q -50 -26 0 -34 Q 50 -26 46 18 Q 0 30 -46 18 Z" fill={art.c2} />
          <path d="M -46 18 Q -50 -26 0 -34 Q 50 -26 46 18 Q 0 30 -46 18 Z" fill="#000" opacity="0.08" />
          {[-24, -8, 8, 24].map((dx) => (
            <path key={dx} d={`M ${dx - 16} 16 Q ${dx} -24 ${dx + 16} -28`} stroke="#fff" strokeOpacity="0.28" strokeWidth="2" fill="none" />
          ))}
          <path d="M -46 16 Q 0 30 46 16" stroke={GOLD} strokeWidth="5" fill="none" />
          <circle cx="0" cy="-6" r="8" fill={GOLD} stroke={GOLD_D} />
          <circle cx="0" cy="-6" r="4" fill="#B0183F" />
          <MorPankh x={6} y={-12} s={0.9} />
        </g>
      )}
      {kind === "mukut" && (
        <g>
          <path d="M -40 18 L -34 -22 L -18 -4 L 0 -38 L 18 -4 L 34 -22 L 40 18 Z" fill={GOLD} stroke={GOLD_D} strokeWidth="1.6" />
          {[-24, 0, 24].map((dx) => (
            <circle key={dx} cx={dx} cy="4" r="4.5" fill={dx === 0 ? "#1F3A93" : "#B0183F"} stroke="#FBE7AE" />
          ))}
          <path d="M -40 18 H 40" stroke={PEARL} strokeWidth="4" strokeDasharray="0.1 7" strokeLinecap="round" />
          <MorPankh x={10} y={-36} s={1} />
        </g>
      )}
      {kind === "crown" && (
        <g>
          <path d="M -36 16 L -30 -18 L -14 0 L 0 -28 L 14 0 L 30 -18 L 36 16 Z" fill="#E6E8EC" stroke="#9AA3AE" strokeWidth="1.6" />
          {[-20, 0, 20].map((dx) => (
            <circle key={dx} cx={dx} cy="4" r="4" fill="#8FD3F0" stroke="#fff" />
          ))}
        </g>
      )}
      {kind === "topi" && (
        <g>
          <path d="M -42 18 Q -44 -34 0 -36 Q 44 -34 42 18 Z" fill={art.c1} />
          <rect x="-44" y="8" width="88" height="14" rx="7" fill={art.c2} />
          {[-30, -15, 0, 15, 30].map((dx) => (
            <path key={dx} d={`M ${dx} -28 V 6`} stroke="#000" strokeOpacity="0.12" strokeWidth="3" />
          ))}
          <circle cx="0" cy="-40" r="12" fill={art.c2} />
          <circle cx="-4" cy="-44" r="4" fill="#fff" opacity="0.4" />
        </g>
      )}
    </g>
  );
}

export function MorPankh({ x, y, s = 1, rot = 14 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M 0 0 Q -2 -26 0 -52" stroke={GOLD} strokeWidth="1.6" fill="none" />
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i} stroke="#2E7D4F" strokeWidth="0.9" opacity="0.8">
          <path d={`M 0 ${-8 - i * 4.6} q -8 -4 -12 -10`} fill="none" />
          <path d={`M 0 ${-8 - i * 4.6} q 8 -4 12 -10`} fill="none" />
        </g>
      ))}
      <ellipse cx="0" cy="-58" rx="11" ry="15" fill="#2E7D4F" />
      <ellipse cx="0" cy="-57" rx="7.6" ry="10.5" fill="#E1AE45" />
      <ellipse cx="0" cy="-56" rx="5" ry="7" fill="#0E5E6F" />
      <ellipse cx="0" cy="-55" rx="2.6" ry="3.8" fill="#0B1E5B" />
    </g>
  );
}

/* ───────────────────────── Silhouettes ───────────────────────── */
function Chakra({ id, art, cx = 200, cy = 250, r = 150, back }: { id: string; art: Art; cx?: number; cy?: number; r?: number; back?: boolean }) {
  const n = art.segments ?? 12;
  return (
    <g>
      {/* gota-lace scallops peek out from behind the skirt */}
      {art.work.includes("gota") && <path d={scallopPath(cx, cy, r, 5, Math.round((Math.PI * 2 * r) / 15))} fill={`url(#${id}-gold)`} />}
      {Array.from({ length: n }).map((_, i) => {
        const a0 = (i / n) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
        return <path key={i} d={wedge(cx, cy, 0.001, r, a0, a1)} fill={i % 2 ? art.c2 : art.c1} />;
      })}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-tex)`} />
      {art.fabric === "net" && <circle cx={cx} cy={cy} r={r} fill="#fff" opacity="0.12" />}
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        return <line key={i} x1={cx} y1={cy} x2={cx + cos(a) * r} y2={cy + sin(a) * r} stroke="#000" strokeOpacity="0.14" strokeWidth="1.2" />;
      })}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-sheen)`} />
      <CircleWork id={id} art={art} cx={cx} cy={cy} r={r} n={n} />
      {/* neck opening */}
      <circle cx={cx} cy={cy} r={r * 0.15} fill={`url(#${id}-gold)`} />
      <circle cx={cx} cy={cy} r={r * 0.11} fill="#2B0A12" opacity="0.85" />
      {art.work.includes("pearl") &&
        Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <circle key={i} cx={cx + cos(a) * r * 0.15} cy={cy + sin(a) * r * 0.15} r="2.4" fill={PEARL} />;
        })}
      {back && (
        <g>
          <path d={`M ${cx} ${cy + r * 0.15} V ${cy + r * 0.5}`} stroke={GOLD_D} strokeWidth="2" />
          <path d={`M ${cx} ${cy + r * 0.2} q -14 10 -8 26 M ${cx} ${cy + r * 0.2} q 14 10 8 26`} stroke={art.c3 || GOLD} strokeWidth="2.4" fill="none" />
          <circle cx={cx - 8} cy={cy + r * 0.2 + 28} r="4" fill={art.c3 || GOLD} />
          <circle cx={cx + 8} cy={cy + r * 0.2 + 28} r="4" fill={art.c3 || GOLD} />
        </g>
      )}
    </g>
  );
}

function Kamal({ id, art }: { id: string; art: Art }) {
  const cx = 200,
    cy = 250;
  const petal = (r: number, w: number, a: number, fill: string, key: string) => (
    <g key={key} transform={`rotate(${f((a * 180) / Math.PI)} ${cx} ${cy})`}>
      <path d={`M ${cx} ${cy} C ${cx - w} ${cy - r * 0.45} ${cx - w * 0.6} ${cy - r * 0.95} ${cx} ${cy - r} C ${cx + w * 0.6} ${cy - r * 0.95} ${cx + w} ${cy - r * 0.45} ${cx} ${cy} Z`} fill={fill} stroke={`url(#${id}-gold)`} strokeWidth="3" />
      <path d={`M ${cx} ${cy} C ${cx - w} ${cy - r * 0.45} ${cx - w * 0.6} ${cy - r * 0.95} ${cx} ${cy - r} C ${cx + w * 0.6} ${cy - r * 0.95} ${cx + w} ${cy - r * 0.45} ${cx} ${cy} Z`} fill={`url(#${id}-tex)`} />
      {art.work.includes("pearl") && <circle cx={cx} cy={cy - r - 8} r="4.2" fill={PEARL} stroke="#D9CBB0" strokeWidth="0.6" />}
      {art.work.includes("pearl") && <line x1={cx} y1={cy - r} x2={cx} y2={cy - r - 5} stroke={GOLD} strokeWidth="1.2" />}
      {art.work.includes("stone") && <circle cx={cx} cy={cy - r * 0.6} r="4" fill={contrast(fill) === PEARL ? "#E8C377" : "#7A1530"} />}
    </g>
  );
  const n = 10;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => petal(152, 58, (i / n) * Math.PI * 2, i % 2 ? art.c1 : shadeHex(art.c1, -0.12), "o" + i))}
      {Array.from({ length: n }).map((_, i) => petal(100, 40, ((i + 0.5) / n) * Math.PI * 2, art.c2, "i" + i))}
      <circle cx={cx} cy={cy} r="150" fill={`url(#${id}-sheen)`} />
      <circle cx={cx} cy={cy} r="24" fill={`url(#${id}-gold)`} />
      <circle cx={cx} cy={cy} r="16" fill="#2B0A12" opacity="0.85" />
    </g>
  );
}

function Frill({ id, art }: { id: string; art: Art }) {
  const cx = 200,
    cy = 250;
  const layers = [
    { r: 156, c: art.c2 },
    { r: 124, c: art.c1 },
    { r: 92, c: art.c2 },
    { r: 62, c: art.c1 },
  ];
  return (
    <g>
      {layers.map((l, i) => (
        <g key={i}>
          <path d={scallopPath(cx, cy, l.r - 6, 6, Math.round(l.r / 4))} fill={l.c} />
          <path d={scallopPath(cx, cy, l.r - 6, 6, Math.round(l.r / 4))} fill={i % 2 ? `url(#${id}-leheriya)` : `url(#${id}-tex)`} />
          <circle cx={cx} cy={cy} r={l.r - 10} fill="none" stroke={`url(#${id}-gold)`} strokeWidth={art.work.includes("gota") ? 5 : 2} />
        </g>
      ))}
      <circle cx={cx} cy={cy} r="158" fill={`url(#${id}-sheen)`} />
      <circle cx={cx} cy={cy} r="24" fill={`url(#${id}-gold)`} />
      <circle cx={cx} cy={cy} r="16" fill="#2B0A12" opacity="0.85" />
      {art.work.includes("pearl") &&
        Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <circle key={i} cx={cx + cos(a) * 114} cy={cy + sin(a) * 114} r="2.8" fill={PEARL} />;
        })}
      {/* tassel */}
      <path d={`M ${cx + 110} ${cy + 110} q 10 20 0 40`} stroke={art.c1} strokeWidth="3" fill="none" />
      <path d={`M ${cx + 104} ${cy + 150} h 12 l 4 26 h -20 Z`} fill={art.c1} />
    </g>
  );
}

function Lehenga({ id, art, back }: { id: string; art: Art; back?: boolean }) {
  const tiers = [
    { y: 168, h: 70, w0: 84, w1: 120 },
    { y: 236, h: 70, w0: 120, w1: 152 },
    { y: 304, h: 86, w0: 152, w1: 178 },
  ];
  return (
    <g>
      {/* choli */}
      <path d="M 150 96 Q 200 84 250 96 L 262 132 L 244 140 L 240 170 H 160 L 156 140 L 138 132 Z" fill={art.c2} />
      <path d="M 150 96 Q 200 84 250 96 L 262 132 L 244 140 L 240 170 H 160 L 156 140 L 138 132 Z" fill={`url(#${id}-sheen)`} />
      <path d={back ? "M 176 96 Q 200 140 224 96" : "M 180 94 Q 200 116 220 94"} stroke={`url(#${id}-gold)`} strokeWidth="4" fill="none" />
      {tiers.map((t, i) => (
        <g key={i}>
          <path d={`M ${200 - t.w0} ${t.y} H ${200 + t.w0} L ${200 + t.w1} ${t.y + t.h} H ${200 - t.w1} Z`} fill={i % 2 ? art.c2 : art.c1} />
          <path d={`M ${200 - t.w0} ${t.y} H ${200 + t.w0} L ${200 + t.w1} ${t.y + t.h} H ${200 - t.w1} Z`} fill={`url(#${id}-tex)`} />
          {Array.from({ length: 9 }).map((_, k) => {
            const x0 = 200 - t.w0 + (k * 2 * t.w0) / 8;
            const x1 = 200 - t.w1 + (k * 2 * t.w1) / 8;
            return <line key={k} x1={x0} y1={t.y} x2={x1} y2={t.y + t.h} stroke="#000" strokeOpacity="0.1" />;
          })}
          <rect x={200 - t.w1} y={t.y + t.h - 9} width={t.w1 * 2} height="9" fill={`url(#${id}-gold)`} />
          {art.work.includes("sequin") &&
            Array.from({ length: 14 }).map((_, k) => (
              <circle key={k} cx={200 - t.w0 + 10 + ((k * 37) % (t.w0 * 2 - 20))} cy={t.y + 14 + ((k * 23) % (t.h - 30))} r="2.2" fill="#F6F6F6" />
            ))}
        </g>
      ))}
      {/* tulle frill */}
      <path d={scallopHem(22, 390, 378, 14)} fill="#fff" opacity="0.55" />
      {art.work.includes("pearl") &&
        [-150, -100, -50, 0, 50, 100, 150].map((dx) => (
          <g key={dx}>
            <line x1={200 + dx} y1="390" x2={200 + dx} y2="410" stroke={GOLD} strokeWidth="1.2" />
            <circle cx={200 + dx} cy="414" r="4.4" fill={PEARL} stroke="#D9CBB0" strokeWidth="0.6" />
          </g>
        ))}
      <rect x="90" y="150" width="220" height="250" fill={`url(#${id}-sheen)`} opacity="0.7" />
      {/* chunri arc */}
      {!back && <path d="M 112 108 Q 200 40 288 108 L 300 132 Q 200 70 100 132 Z" fill={art.c3 || art.c1} opacity="0.5" />}
    </g>
  );
}

function scallopHem(x0: number, x1: number, y: number, n: number) {
  const w = (x1 - x0) / n;
  let d = `M ${x0} ${y}`;
  for (let i = 0; i < n; i++) d += ` q ${w / 2} 22 ${w} 0`;
  return d + ` V ${y - 10} H ${x0} Z`;
}

function Patka({ id, art }: { id: string; art: Art }) {
  return (
    <g transform="rotate(-10 200 230)">
      <rect x="66" y="150" width="268" height="150" rx="8" fill={art.c1} />
      <rect x="66" y="150" width="268" height="150" rx="8" fill={`url(#${id}-tex)`} />
      <rect x="66" y="150" width="268" height="150" rx="8" fill={`url(#${id}-sheen)`} />
      <rect x="74" y="158" width="252" height="134" rx="4" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="5" />
      {art.text && (
        <text
          x="200"
          y="244"
          textAnchor="middle"
          fontSize={art.text.length > 8 ? 46 : 56}
          fill={PEARL}
          stroke="#E9DCC4"
          strokeWidth="1"
          strokeDasharray="1 2.6"
          style={{ fontFamily: "var(--font-rozha-src), 'Rozha One', serif" }}
        >
          {art.text}
        </text>
      )}
      {Array.from({ length: 26 }).map((_, i) => (
        <g key={i}>
          <line x1={74 + i * 10} y1="300" x2={74 + i * 10} y2="326" stroke={`url(#${id}-gold)`} strokeWidth="2.4" />
          <line x1={74 + i * 10} y1="150" x2={74 + i * 10} y2="124" stroke={`url(#${id}-gold)`} strokeWidth="2.4" />
        </g>
      ))}
    </g>
  );
}

function Jhula({ id, art }: { id: string; art: Art }) {
  const flowers = (cx: number, cy: number, n: number, r: number) =>
    Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI;
      return <circle key={i} cx={cx - cos(a) * r} cy={cy - sin(a) * r * 0.8} r="10" fill={i % 3 === 1 ? "#FFE15C" : art.c1} stroke="#C98A00" strokeWidth="0.8" />;
    });
  return (
    <g>
      <path d="M 70 150 Q 200 20 330 150" stroke={`url(#${id}-gold)`} strokeWidth="10" fill="none" />
      {flowers(200, 150, 22, 132)}
      {[96, 304].map((x) => (
        <g key={x}>
          <line x1={x} y1="150" x2={x} y2="330" stroke={`url(#${id}-gold)`} strokeWidth="4" />
          {Array.from({ length: 8 }).map((_, k) => (
            <circle key={k} cx={x} cy={162 + k * 20} r="5" fill={k % 2 ? art.c1 : "#FFE15C"} />
          ))}
        </g>
      ))}
      {[140, 170, 200, 230, 260].map((x, i) => (
        <g key={x}>
          <line x1={x} y1="150" x2={x} y2={210 + (i % 2) * 22} stroke={PEARL} strokeWidth="1.4" strokeDasharray="0.1 5" strokeLinecap="round" />
          <circle cx={x} cy={214 + (i % 2) * 22} r="4" fill={PEARL} />
        </g>
      ))}
      <rect x="86" y="326" width="228" height="44" rx="10" fill={art.c2} />
      <rect x="86" y="326" width="228" height="44" rx="10" fill={`url(#${id}-sheen)`} />
      <rect x="86" y="326" width="228" height="8" fill={`url(#${id}-gold)`} />
      <ellipse cx="200" cy="330" rx="80" ry="14" fill={shadeHex(art.c2, 0.15)} />
    </g>
  );
}

function FanBackdrop({ c1, c2, cx = 200, cy = 330, r = 190 }: { c1: string; c2: string; cx?: number; cy?: number; r?: number }) {
  const n = 22;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const a0 = Math.PI + (i / n) * Math.PI;
        const a1 = Math.PI + ((i + 1) / n) * Math.PI;
        return <path key={i} d={`M ${cx} ${cy} L ${pt(cx, cy, r, a0)} A ${r} ${r} 0 0 1 ${pt(cx, cy, r, a1)} Z`} fill={i % 2 ? c1 : c2} />;
      })}
      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} stroke={GOLD} strokeWidth="6" fill="none" />
    </g>
  );
}

function Chunri({ id, art }: { id: string; art: Art }) {
  return (
    <g>
      <FanBackdrop c1={shadeHex(art.c1, -0.25)} c2={art.c1} cy={300} r={180} />
      <path d="M 80 380 Q 200 90 320 380 Z" fill={art.c1} />
      <path d="M 80 380 Q 200 90 320 380 Z" fill={`url(#${id}-bandhani)`} opacity="0.7" />
      <path d="M 80 380 Q 200 90 320 380" stroke={art.c2} strokeWidth="16" fill="none" />
      <path d="M 80 380 Q 200 90 320 380" stroke={`url(#${id}-gold)`} strokeWidth="5" fill="none" />
      <circle cx="200" cy="250" r="30" fill="#2B0A12" opacity="0.2" />
      {/* pearl-flower mala */}
      <path d="M 140 220 Q 200 330 260 220" stroke={PEARL} strokeWidth="5" strokeDasharray="0.1 9" strokeLinecap="round" fill="none" />
      {[0.2, 0.5, 0.8].map((t) => {
        const x = 140 + 120 * t;
        const y = 220 + sin(Math.PI * t) * 72;
        return (
          <g key={t}>
            {Array.from({ length: 6 }).map((_, k) => (
              <circle key={k} cx={x + cos((k / 6) * Math.PI * 2) * 6} cy={y + sin((k / 6) * Math.PI * 2) * 6} r="3.6" fill="#E53950" />
            ))}
            <circle cx={x} cy={y} r="3" fill={PEARL} />
          </g>
        );
      })}
    </g>
  );
}

function Yugal({ id, art }: { id: string; art: Art }) {
  const mini = { ...art, shape: "chakra" as Shape, segments: 12 };
  return (
    <g>
      <FanBackdrop c1={art.c2} c2={art.c1} cy={330} r={196} />
      <g transform="translate(-58 40) scale(0.62) translate(120 140)">
        <Chakra id={id} art={mini} />
      </g>
      <g transform="translate(92 40) scale(0.62) translate(120 140)">
        <Chakra id={id} art={{ ...mini, c1: art.c2, c2: art.c1 }} />
      </g>
      <HeadwearArt kind="mukut" art={art} x={132} y={176} s={0.6} />
      <HeadwearArt kind="crown" art={art} x={282} y={180} s={0.6} />
    </g>
  );
}

function Accessory({ id }: { id: string }) {
  const art: Art = { shape: "accessory", c1: "#0E5E6F", c2: "#B0183F", fabric: "satin", work: [] };
  return (
    <g>
      <ellipse cx="200" cy="300" rx="170" ry="70" fill="#7A1530" />
      <ellipse cx="200" cy="300" rx="170" ry="70" fill={`url(#${id}-sheen)`} />
      <HeadwearArt kind="mukut" art={art} x={200} y={226} s={1.15} />
      <g transform="rotate(-12 200 310)">
        <rect x="70" y="306" width="200" height="11" rx="5.5" fill="#B9873F" stroke={GOLD_D} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={150 + i * 16} cy="311.5" r="2" fill="#4A2A0C" />
        ))}
      </g>
      <path d="M 250 268 Q 300 360 350 268" stroke={PEARL} strokeWidth="6" strokeDasharray="0.1 9" strokeLinecap="round" fill="none" />
      {[300, 324].map((x) => (
        <g key={x}>
          <circle cx={x} cy="258" r="6" fill={GOLD} />
          <path d={`M ${x - 7} 278 Q ${x} 262 ${x + 7} 278 Z`} fill={GOLD} />
          <circle cx={x} cy="282" r="2.4" fill={PEARL} />
        </g>
      ))}
      <path d="M 70 262 Q 120 286 170 262" stroke={GOLD} strokeWidth="5" fill="none" />
    </g>
  );
}

function Folded({ id, art }: { id: string; art: Art }) {
  const cols = [art.c1, art.c2, art.c3 || "#BBDEFB"];
  return (
    <g>
      {cols.map((c, i) => (
        <g key={i} transform={`translate(${70 + i * 18} ${120 + i * 70})`}>
          <rect width="230" height="96" rx="10" fill={c} />
          <rect width="230" height="96" rx="10" fill={`url(#${id}-tex)`} />
          <rect width="230" height="96" rx="10" fill={`url(#${id}-sheen)`} />
          <rect y="70" width="230" height="10" fill={`url(#${id}-gold)`} opacity="0.8" />
        </g>
      ))}
      <path d="M 180 110 V 400" stroke={GOLD} strokeWidth="4" />
      <path d="M 180 110 q -26 -20 -36 0 q 10 14 36 0 q 26 -20 36 0 q -10 14 -36 0" fill={GOLD} />
    </g>
  );
}

export function shadeHex(hex: string, amt: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  const ch = (v: number) => Math.round((t - v) * p + v);
  const r = ch((n >> 16) & 255),
    g = ch((n >> 8) & 255),
    b = ch(n & 255);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

/* ───────────────────────── Public component ───────────────────────── */
type Props = {
  art: Art;
  className?: string;
  back?: boolean;
  /** draw the pagdi / mukut above the poshak */
  head?: boolean;
  /** draw a soft floor shadow under the piece */
  shadow?: boolean;
  /** render inside an existing <svg> (returns a <g>) */
  asGroup?: boolean;
  title?: string;
};

export function PoshakGroup({ art, back, head, shadow = true }: Omit<Props, "className" | "asGroup" | "title">) {
  const id = "pa" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const photo = back ? art.photoBack : art.photo;
  if (photo) {
    // the real (AI-generated) poshak photo, used in every section the artwork appears in
    return (
      <g>
        <defs>
          <radialGradient id={`${id}-ph`}>
            <stop offset="0" stopColor="#3A1A10" stopOpacity="0.3" />
            <stop offset="1" stopColor="#3A1A10" stopOpacity="0" />
          </radialGradient>
        </defs>
        {shadow && <ellipse cx="200" cy="424" rx="150" ry="14" fill={`url(#${id}-ph)`} />}
        <image href={photo} x="10" y="6" width="380" height="414" preserveAspectRatio="xMidYMid meet" />
      </g>
    );
  }
  let body: React.ReactNode;
  switch (art.shape) {
    case "kamal":
      body = <Kamal id={id} art={art} />;
      break;
    case "frill":
      body = <Frill id={id} art={art} />;
      break;
    case "lehenga":
      body = <Lehenga id={id} art={art} back={back} />;
      break;
    case "patka":
      body = <Patka id={id} art={art} />;
      break;
    case "jhula":
      body = <Jhula id={id} art={art} />;
      break;
    case "chunri":
      body = <Chunri id={id} art={art} />;
      break;
    case "yugal":
      body = <Yugal id={id} art={art} />;
      break;
    case "accessory":
      body = <Accessory id={id} />;
      break;
    case "folded":
      body = <Folded id={id} art={art} />;
      break;
    case "kashmiri":
      body = (
        <g>
          <Chakra id={id} art={art} back={back} />
          {Array.from({ length: 44 }).map((_, i) => {
            const a = (i / 44) * Math.PI * 2;
            return <circle key={i} cx={200 + cos(a) * 150} cy={250 + sin(a) * 150} r="9" fill="#FBF6EE" opacity="0.95" />;
          })}
        </g>
      );
      break;
    default:
      body = <Chakra id={id} art={art} back={back} />;
  }
  const hw = art.headwear ?? (art.shape === "knit" ? "topi" : "none");
  const showHead = head && hw !== "none" && ["chakra", "kamal", "frill", "knit", "kashmiri"].includes(art.shape);
  return (
    <g>
      <Defs id={id} art={art} />
      {shadow && <ellipse cx="200" cy="424" rx="150" ry="14" fill={`url(#${id}-shadow)`} />}
      <g transform={showHead ? "translate(0 26)" : undefined}>{body}</g>
      {showHead && <HeadwearArt kind={hw} art={art} x={200} y={66} s={0.95} />}
    </g>
  );
}

/** Artwork of a poshak (placeholder until the AI-generated still exists; also the Custom Studio preview). */
export function PoshakArt({ className, title, asGroup, ...rest }: Props) {
  if (asGroup) return <PoshakGroup {...rest} />;
  return (
    <svg viewBox="0 0 400 440" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <PoshakGroup {...rest} />
    </svg>
  );
}
