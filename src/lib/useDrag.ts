"use client";
import { useRef, useState } from "react";

/**
 * Horizontal drag for carousels. Captures the pointer only after real movement,
 * so plain clicks on children still work, and swallows the click that ends a drag.
 */
export function useDrag(onEnd: (dx: number) => void) {
  const [dx, setDx] = useState(0);
  const st = useRef<{ x: number; id: number; el: HTMLElement; cap: boolean } | null>(null);
  const dxRef = useRef(0);
  const endRef = useRef(onEnd);
  endRef.current = onEnd;
  const suppress = useRef(false);

  const finish = () => {
    const s = st.current;
    st.current = null;
    if (s?.cap) {
      suppress.current = true;
      setTimeout(() => (suppress.current = false), 0);
      endRef.current(dxRef.current);
    }
    dxRef.current = 0;
    setDx(0);
  };

  const bind = {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      st.current = { x: e.clientX, id: e.pointerId, el: e.currentTarget, cap: false };
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const s = st.current;
      if (!s) return;
      const d = e.clientX - s.x;
      if (!s.cap && Math.abs(d) > 6) {
        s.cap = true;
        try {
          s.el.setPointerCapture(s.id);
        } catch {}
      }
      if (s.cap) {
        dxRef.current = d;
        setDx(d);
      }
    },
    onPointerUp: finish,
    onPointerCancel: finish,
    onClickCapture: (e: React.MouseEvent) => {
      if (suppress.current) {
        e.stopPropagation();
        e.preventDefault();
      }
    },
  };
  return { dx, dragging: dx !== 0, bind };
}

export const mod = (n: number, m: number) => ((n % m) + m) % m;
