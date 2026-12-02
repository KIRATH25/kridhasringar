"use client";
import { useEffect } from "react";
import { usePrefs } from "@/store/prefs";
import { useBag } from "@/store/bag";
import { useWishlist } from "@/store/wishlist";
import { EntryGate } from "./EntryGate";
import { BagDrawer, Cursor, FloatingActions, SoundKeeper, Toaster } from "./Global";

/**
 * Native scrolling (no JS smooth-scroll library): it is the fastest and smoothest option on phones,
 * and `scroll-behavior: smooth` in CSS handles the in-page links.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const lang = usePrefs((s) => s.lang);

  // Rehydrate persisted stores after mount (avoids SSR hydration mismatch)
  useEffect(() => {
    usePrefs.persist.rehydrate();
    useBag.persist.rehydrate();
    useWishlist.persist.rehydrate();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
  }, [lang]);

  return (
    <>
      <EntryGate />
      {children}
      <BagDrawer />
      <FloatingActions />
      <Toaster />
      <Cursor />
      <SoundKeeper />
    </>
  );
}
