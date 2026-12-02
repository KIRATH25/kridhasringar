"use client";
import { create } from "zustand";

type Toast = { msg: string; key: number } | null;
let timer: ReturnType<typeof setTimeout> | undefined;

export const useToast = create<{ toast: Toast; show: (msg: string) => void }>()((set) => ({
  toast: null,
  show: (msg) => {
    clearTimeout(timer);
    set({ toast: { msg, key: Date.now() } });
    timer = setTimeout(() => set({ toast: null }), 2600);
  },
}));
