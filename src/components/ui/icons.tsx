type P = React.SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ArrowUpRight = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}><path d="M7 17 17 7M9 7h8v8" /></svg>
);
export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowLeft = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const Heart = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} fill={filled ? "currentColor" : "none"} {...p}>
    <path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.6 4.5 7 4.5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.4 0 5.5 3.3 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4Z" />
  </svg>
);
export const Bag = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M5.5 8h13l-1 12.5h-11L5.5 8Z" /><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" />
  </svg>
);
export const Menu = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}><path d="M4 8h16M4 16h16" /></svg>
);
export const Close = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Plus = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>
);
export const Flute = ({ on, ...p }: P & { on?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M3 17.5 17.5 3l3.5 3.5L6.5 21 3 17.5Z" />
    <circle cx="11" cy="11" r=".6" fill="currentColor" /><circle cx="13.5" cy="8.5" r=".6" fill="currentColor" /><circle cx="8.5" cy="13.5" r=".6" fill="currentColor" />
    {!on && <path d="M3 3l18 18" strokeWidth={1.6} />}
  </svg>
);
export const WhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" {...p}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .8.8-2.95-.2-.31a8.2 8.2 0 1 1 6.9 3.8Zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.48a.92.92 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.08 4.85 4.85 0 0 0 1.02 2.58 11.1 11.1 0 0 0 4.25 3.76c1.58.68 2.2.74 3 .62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.17-.47-.29Z" />
  </svg>
);
