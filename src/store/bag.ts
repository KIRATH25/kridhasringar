"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Art } from "@/components/art/PoshakArt";

/** A bag line is a snapshot so products, shringar pieces and custom designs can all be added. */
export type BagLine = { id: string; name: string; price: number; size: string; qty: number; art?: Art; img?: string; note?: string };
export type BagItem = Omit<BagLine, "qty" | "size">;

type Bag = {
  lines: BagLine[];
  open: boolean;
  /** last-added timestamp, used for the bag bump animation */
  bump: number;
  add: (item: BagItem, size?: string, qty?: number) => void;
  addMany: (items: BagItem[], size?: string) => void;
  setQty: (id: string, size: string, qty: number) => void;
  remove: (id: string, size: string) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
};

const same = (a: BagLine, id: string, size: string) => a.id === id && a.size === size;

function merge(lines: BagLine[], item: BagItem, size: string, qty: number) {
  const hit = lines.find((l) => same(l, item.id, size));
  return hit ? lines.map((l) => (same(l, item.id, size) ? { ...l, qty: l.qty + qty } : l)) : [...lines, { ...item, size, qty }];
}

export const useBag = create<Bag>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      bump: 0,
      add: (item, size = "—", qty = 1) => set((s) => ({ lines: merge(s.lines, item, size, qty), bump: Date.now() })),
      addMany: (items, size = "—") => set((s) => ({ lines: items.reduce((acc, it) => merge(acc, it, size, 1), s.lines), bump: Date.now() })),
      setQty: (id, size, qty) =>
        set((s) => ({ lines: qty <= 0 ? s.lines.filter((l) => !same(l, id, size)) : s.lines.map((l) => (same(l, id, size) ? { ...l, qty } : l)) })),
      remove: (id, size) => set((s) => ({ lines: s.lines.filter((l) => !same(l, id, size)) })),
      clear: () => set({ lines: [] }),
      setOpen: (open) => set({ open }),
    }),
    { name: "kridha-bag-v2", skipHydration: true, partialize: (s) => ({ lines: s.lines }) },
  ),
);

export const useBagCount = () => useBag((s) => s.lines.reduce((n, l) => n + l.qty, 0));
export const useBagTotal = () => useBag((s) => s.lines.reduce((n, l) => n + l.qty * l.price, 0));
