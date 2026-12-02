"use client";
/**
 * Site sound.
 *  - Background bhajan (/audio/bhajan.m4a): starts only after the visitor taps "Enter with sound"
 *    (a user gesture, which iOS/Android require). Streams, never preloads (saves data for visitors who stay muted).
 *  - ghanti(): a soft temple-bell strike on add-to-bag, only while sound is on.
 */
const SRC = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/audio/bhajan.m4a`;
const VOLUME = 0.55;

let audio: HTMLAudioElement | null = null;
let fadeTimer: ReturnType<typeof setInterval> | null = null;

function el() {
  if (!audio) {
    audio = new Audio();
    audio.src = SRC;
    audio.loop = true;
    audio.preload = "none";
    audio.volume = 0;
    audio.setAttribute("playsinline", "");
  }
  return audio;
}

function fade(to: number, ms: number, done?: () => void) {
  const a = el();
  if (fadeTimer) clearInterval(fadeTimer);
  const from = a.volume;
  const steps = Math.max(1, Math.round(ms / 40));
  let i = 0;
  fadeTimer = setInterval(() => {
    i++;
    try {
      a.volume = Math.min(1, Math.max(0, from + ((to - from) * i) / steps));
    } catch {
      /* iOS ignores volume: fine, play/pause still works */
    }
    if (i >= steps) {
      clearInterval(fadeTimer!);
      fadeTimer = null;
      done?.();
    }
  }, 40);
}

/** Start the bhajan. Must be called from a tap/click handler the first time. Resolves false if blocked. */
export async function playMusic(): Promise<boolean> {
  const a = el();
  try {
    await a.play();
    fade(VOLUME, 1200);
    return true;
  } catch {
    return false;
  }
}

export function pauseMusic() {
  if (!audio || audio.paused) return;
  fade(0, 400, () => audio?.pause());
}

export const musicPlaying = () => !!audio && !audio.paused;

/* ───────── ghanti ───────── */
let ctx: AudioContext | null = null;

export function ghanti() {
  if (typeof window === "undefined") return;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  const t = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.value = 0.5;
  out.connect(ctx.destination);
  [
    [523.25, 0.16, 2.6],
    [1318.5, 0.07, 1.6],
    [1967, 0.05, 1.1],
    [2794, 0.03, 0.7],
  ].forEach(([f, g, d]) => {
    const o = ctx!.createOscillator();
    const v = ctx!.createGain();
    o.type = "sine";
    o.frequency.value = f;
    v.gain.setValueAtTime(0.0001, t);
    v.gain.exponentialRampToValueAtTime(g, t + 0.008);
    v.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(v).connect(out);
    o.start(t);
    o.stop(t + d + 0.05);
  });
}
