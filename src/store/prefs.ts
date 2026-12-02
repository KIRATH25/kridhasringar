"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { dictionaries, type Lang } from "@/data/i18n";
import { pauseMusic, playMusic } from "@/lib/sound";

type Prefs = {
  lang: Lang;
  /** background bhajan playing (never persisted: every visit starts silent until the visitor chooses) */
  sound: boolean;
  /** the visitor has passed the welcome screen in this tab session */
  entered: boolean;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  /** call from a tap/click handler */
  setSound: (on: boolean) => Promise<void>;
  enter: (withSound: boolean) => Promise<void>;
};

export const usePrefs = create<Prefs>()(
  persist(
    (set, get) => ({
      lang: "en",
      sound: false,
      entered: false,
      setLang: (lang) => set({ lang }),
      toggleLang: () => set((s) => ({ lang: s.lang === "en" ? "hi" : "en" })),
      setSound: async (on) => {
        if (on) {
          set({ sound: true });
          const ok = await playMusic();
          if (!ok) set({ sound: false });
        } else {
          pauseMusic();
          set({ sound: false });
        }
      },
      enter: async (withSound) => {
        try {
          sessionStorage.setItem("kridha-entered", "1");
        } catch {}
        document.documentElement.classList.add("entered");
        set({ entered: true });
        if (withSound) await get().setSound(true);
      },
    }),
    { name: "kridha-prefs", skipHydration: true, partialize: (s) => ({ lang: s.lang }) },
  ),
);

/** Current dictionary for the selected language */
export const useT = () => dictionaries[usePrefs((s) => s.lang)];
