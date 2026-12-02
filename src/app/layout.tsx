import type { Metadata, Viewport } from "next";
import { Inter_Tight, Cormorant_Garamond, Tiro_Devanagari_Hindi, Rozha_One, Anton } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";
import { site } from "@/data/site";

// Only the main typeface is preloaded; the decorative ones load on demand (faster first paint, esp. on phones).
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-inter-tight", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap", preload: false });
const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--font-tiro", display: "swap", preload: false });
const rozha = Rozha_One({ subsets: ["devanagari"], weight: "400", variable: "--font-rozha-src", display: "swap", preload: false });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap", preload: false });

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Kridha Sringar (कृधा श्रृंगार) · Handmade Poshak & Shringar for Laddu Gopal ji, Radha Rani & all deities",
  description:
    "Hand-sewn royal poshak and shringar for Laddu Gopal ji, Radha Rani and every deity in your mandir: brocade, satin, banarasi, bandhani and pure gota. Custom sizes, ships across India.",
  keywords: [
    "Laddu Gopal dress", "Laddu Gopal poshak", "Radha Krishna poshak", "Thakur ji vastra", "Janmashtami poshak",
    "Radha Rani lehenga", "Kanha ji dress", "लड्डू गोपाल पोशाक", "ठाकुर जी वस्त्र", "राधा कृष्ण पोशाक",
  ],
  openGraph: {
    title: "Kridha Sringar · Every Thread, an Offering.",
    description: "Handmade poshak and shringar for Laddu Gopal ji, Radha Rani and every deity in your mandir.",
    images: [{ url: `${site.url}/images/hero/og.jpg`, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  icons: { icon: `${BASE}/favicon.svg` },
};

export const viewport: Viewport = {
  themeColor: "#4A0A1C",
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint: a visitor who already entered in this tab skips the welcome screen without a flash.
const GATE_SCRIPT = `try{if(sessionStorage.getItem("kridha-entered"))document.documentElement.classList.add("entered")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning style={{ ["--pichwai" as string]: `url("${BASE}/patterns/pichwai-lotus.svg")` }} className={`${interTight.variable} ${cormorant.variable} ${tiro.variable} ${rozha.variable} ${anton.variable}`}>
      <body>
        {/* beforeInteractive: injected by Next.js outside React's hydration tree, so browser
            extensions that add their own <script> tags to <head> can't cause a mismatch */}
        <Script id="kridha-gate" strategy="beforeInteractive">
          {GATE_SCRIPT}
        </Script>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
