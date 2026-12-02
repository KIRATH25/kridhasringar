"use client";
import { useMemo, useRef, useState } from "react";
import { clsx } from "clsx";
import { usePrefs, useT } from "@/store/prefs";
import { useWishlist } from "@/store/wishlist";
import { useToast } from "@/store/toast";
import { waLink, greeting } from "@/lib/whatsapp";
import { Eyebrow, Headline } from "@/components/ui/SectionHead";
import { PillButton } from "@/components/ui/PillButton";
import { Heart, WhatsApp } from "@/components/ui/icons";
import { PoshakGroup, type Art, type Fabric, type Headwear, type Shape, type Work } from "@/components/art/PoshakArt";

const DEITIES: { id: string; en: string; hi: string; head: Headwear }[] = [
  { id: "laddu-gopal", en: "Laddu Gopal ji", hi: "लड्डू गोपाल जी", head: "mukut" },
  { id: "radha-rani", en: "Radha Rani", hi: "राधा रानी", head: "crown" },
  { id: "mata-rani", en: "Mata Rani", hi: "माता रानी", head: "crown" },
  { id: "ram-ji", en: "Ram ji", hi: "राम जी", head: "mukut" },
];
const SILHOUETTES: { id: string; en: string; hi: string; shape: Shape; segments?: number }[] = [
  { id: "chakra12", en: "Round Chakra · 12", hi: "गोल चक्र · 12", shape: "chakra", segments: 12 },
  { id: "chakra16", en: "Round Chakra · 16", hi: "गोल चक्र · 16", shape: "chakra", segments: 16 },
  { id: "kamal", en: "Kamal Petal", hi: "कमल पंखुड़ी", shape: "kamal" },
  { id: "frill", en: "Layered Frill", hi: "परतदार फ्रिल", shape: "frill" },
  { id: "lehenga", en: "Lehenga", hi: "लहंगा", shape: "lehenga" },
];
const SWATCHES: { name: string; hi: string; hex: string }[] = [
  { name: "Kumkum", hi: "कुमकुम", hex: "#9E1236" },
  { name: "Rani pink", hi: "रानी गुलाबी", hex: "#D6246E" },
  { name: "Haldi", hi: "हल्दी", hex: "#E9B51E" },
  { name: "Kesariya", hi: "केसरिया", hex: "#E8710A" },
  { name: "Peacock teal", hi: "मोर टील", hex: "#0E6E7F" },
  { name: "Yamuna blue", hi: "यमुना नीला", hex: "#1F3A93" },
  { name: "Jamuni", hi: "जामुनी", hex: "#6A1B7A" },
  { name: "Hariyali green", hi: "हरियाली हरा", hex: "#2E9D4A" },
  { name: "Chandni white", hi: "चांदनी सफ़ेद", hex: "#F4F2EC" },
];
const FABRICS: { id: Fabric; en: string; hi: string }[] = [
  { id: "satin", en: "Satin", hi: "साटन" },
  { id: "velvet", en: "Velvet", hi: "वेलवेट" },
  { id: "brocade", en: "Banarasi brocade", hi: "बनारसी ब्रोकेड" },
  { id: "net", en: "Net", hi: "नेट" },
  { id: "cotton", en: "Cotton", hi: "सूती" },
  { id: "woollen", en: "Woollen", hi: "ऊनी" },
];
const WORKS: { id: Work; en: string; hi: string }[] = [
  { id: "gota", en: "Gota", hi: "गोटा" },
  { id: "pearl", en: "Pearl", hi: "मोती" },
  { id: "stone", en: "Stone", hi: "नग" },
  { id: "zari", en: "Zari", hi: "ज़री" },
  { id: "sequin", en: "Sequin", hi: "सितारे" },
];
const NAAMS = ["", "राधे राधे", "राम राम", "जय श्री कृष्ण"];
const SIZES = ["0", "1", "2", "3", "4", "5", "6"];

function Chip({ on, onClick, children, className }: { on: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={clsx(
        "rounded-full px-3.5 py-2 text-[14px] font-medium transition-all",
        on ? "bg-kumkum text-white shadow-[0_0_0_2px_#FFFBF2,0_0_0_3.5px_rgb(201_149_43/0.8)]" : "bg-white text-ink shadow-[inset_0_0_0_1px_rgb(201_149_43/0.3)] hover:shadow-[inset_0_0_0_1px_rgb(201_149_43/0.8)]",
        className,
      )}
    >
      {children}
    </button>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-temple-gold/20 py-4">
      <legend className="mb-2.5 text-[11.5px] font-semibold uppercase tracking-[0.2em] text-ink/55">{label}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

export function CustomStudio() {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const toggleWish = useWishlist((s) => s.toggle);
  const show = useToast((s) => s.show);
  const [deity, setDeity] = useState(DEITIES[0]);
  const [sil, setSil] = useState(SILHOUETTES[1]);
  const [c1, setC1] = useState(SWATCHES[0]);
  const [c2, setC2] = useState(SWATCHES[7]);
  const [fabric, setFabric] = useState<Fabric>("satin");
  const [work, setWork] = useState<Work[]>(["gota", "pearl", "stone"]);
  const [naam, setNaam] = useState("");
  const [size, setSize] = useState("2");
  const [inches, setInches] = useState("");
  const svgRef = useRef<SVGSVGElement>(null);

  const art: Art = useMemo(
    () => ({ shape: sil.shape, segments: sil.segments, c1: c1.hex, c2: c2.hex, fabric, work, headwear: deity.head, text: naam || undefined }),
    [sil, c1, c2, fabric, work, deity, naam],
  );
  const L = (o: { en: string; hi: string }) => (lang === "hi" ? o.hi : o.en);
  const sizeText = size === "custom" ? `Custom${inches ? ` (${inches} in)` : ""}` : `No. ${size}`;

  const summary = [
    `Deity: ${deity.en}`,
    `Silhouette: ${sil.en}`,
    `Colours: ${c1.name} + ${c2.name}`,
    `Fabric: ${FABRICS.find((f) => f.id === fabric)!.en}`,
    `Work: ${work.length ? work.map((w) => WORKS.find((x) => x.id === w)!.en).join(", ") : "None"}`,
    `Naam embroidery: ${naam || "None"}`,
    `Size: ${sizeText}`,
  ];

  const downloadPng = async () => {
    const svg = svgRef.current;
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
    const img = new Image();
    await new Promise<void>((res, rej) => {
      img.onload = () => res();
      img.onerror = () => rej();
      img.src = url;
    }).catch(() => undefined);
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 1440;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#FFFBF2";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    const a = document.createElement("a");
    a.download = "kridha-custom-poshak.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  const send = () => {
    const msg = `${greeting}\nI designed a custom poshak on the Kridha Sringar website:\n\n${summary.map((s) => `• ${s}`).join("\n")}\n\n(I'm attaching the design PNG I downloaded.)`;
    // open first (inside the click gesture, so it is not blocked), then save the PNG to attach
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    void downloadPng();
  };

  return (
    <section id="custom" aria-labelledby="custom-title" className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFBF2,#F8EEDB)] px-5 py-20 md:px-12 md:py-28 lg:px-16">
      <div className="mx-auto max-w-[1500px]">
        <div id="custom-title" className="max-w-[860px]">
          <Eyebrow>{t.custom.eyebrow}</Eyebrow>
          <Headline a={t.custom.titleA} b={t.custom.titleB} className="mt-4" stack />
          <p className="mt-4 max-w-[600px] text-[16px] text-ink/60 md:text-[19px]">{t.custom.sub}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
          {/* preview */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-[32px] bg-[radial-gradient(circle_at_50%_40%,#FFFFFF,#F6E8CC_70%)] p-6 shadow-[inset_0_0_0_1px_rgb(201_149_43/0.45),0_40px_80px_-50px_rgb(122_21_48/0.5)]">
              <span className="absolute left-5 top-5 z-10 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-kumkum">
                {t.custom.preview}
              </span>
              <div className="pointer-events-none absolute inset-8 rounded-full border border-dashed border-temple-gold/40" aria-hidden />
              <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" className="studio-preview relative mx-auto aspect-[400/480] w-full max-w-[520px]" role="img" aria-label={summary.join(". ")}>
                <g className="studio-sway">
                  <PoshakGroup art={art} head />
                </g>
                {naam && (
                  <g transform="translate(200 452)">
                    <rect x="-118" y="-24" width="236" height="44" rx="6" fill={c2.hex} stroke="#D9A441" strokeWidth="3" />
                    <text
                      y="9"
                      textAnchor="middle"
                      fontSize="26"
                      fill="#FFF8EC"
                      stroke="#E9DCC4"
                      strokeWidth="0.6"
                      strokeDasharray="1 2.4"
                      style={{ fontFamily: "var(--font-rozha-src), 'Rozha One', serif" }}
                    >
                      {naam}
                    </text>
                  </g>
                )}
              </svg>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-[13px] text-ink/60 sm:grid-cols-3">
              {summary.map((s) => (
                <li key={s} className="truncate">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* controls */}
          <div>
            <Group label={t.custom.deity}>
              {DEITIES.map((d) => (
                <Chip key={d.id} on={deity.id === d.id} onClick={() => setDeity(d)}>
                  {L(d)}
                </Chip>
              ))}
            </Group>
            <Group label={t.custom.silhouette}>
              {SILHOUETTES.map((s) => (
                <Chip key={s.id} on={sil.id === s.id} onClick={() => setSil(s)}>
                  {L(s)}
                </Chip>
              ))}
            </Group>
            {([
              [t.custom.colour1, c1, setC1],
              [t.custom.colour2, c2, setC2],
            ] as const).map(([label, cur, set]) => (
              <fieldset key={label} className="border-b border-temple-gold/20 py-4">
                <legend className="mb-2.5 text-[11.5px] font-semibold uppercase tracking-[0.2em] text-ink/55">
                  {label} · <span className="normal-case tracking-normal text-ink/80">{L({ en: cur.name, hi: cur.hi })}</span>
                </legend>
                <div className="flex flex-wrap gap-2.5">
                  {SWATCHES.map((s) => (
                    <button
                      key={s.hex}
                      type="button"
                      aria-label={s.name}
                      aria-pressed={cur.hex === s.hex}
                      onClick={() => set(s)}
                      className={clsx(
                        "h-10 w-10 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)] transition-transform hover:scale-110",
                        cur.hex === s.hex && "scale-110 ring-2 ring-temple-gold ring-offset-2 ring-offset-ivory",
                      )}
                      style={{ background: s.hex }}
                    />
                  ))}
                </div>
              </fieldset>
            ))}
            <Group label={t.custom.fabric}>
              {FABRICS.map((f) => (
                <Chip key={f.id} on={fabric === f.id} onClick={() => setFabric(f.id)}>
                  {L(f)}
                </Chip>
              ))}
            </Group>
            <Group label={t.custom.work}>
              {WORKS.map((w) => (
                <Chip key={w.id} on={work.includes(w.id)} onClick={() => setWork((cur) => (cur.includes(w.id) ? cur.filter((x) => x !== w.id) : [...cur, w.id]))}>
                  {L(w)}
                </Chip>
              ))}
            </Group>
            <Group label={t.custom.naam}>
              {NAAMS.map((n) => (
                <Chip key={n || "none"} on={naam === n} onClick={() => setNaam(n)} className={n ? "font-hindi text-[15px]" : ""}>
                  {n || t.custom.none}
                </Chip>
              ))}
            </Group>
            <Group label={t.custom.size}>
              {SIZES.map((s) => (
                <Chip key={s} on={size === s} onClick={() => setSize(s)} className="min-w-11">
                  {s}
                </Chip>
              ))}
              <Chip on={size === "custom"} onClick={() => setSize("custom")}>
                {t.custom.inches}
              </Chip>
              {size === "custom" && (
                <label className="flex items-center gap-2 text-[14px]">
                  <input
                    type="number"
                    min={1}
                    max={48}
                    step={0.5}
                    value={inches}
                    onChange={(e) => setInches(e.target.value)}
                    placeholder="in"
                    aria-label="Seated height in inches"
                    className="h-10 w-20 rounded-full bg-white px-3 shadow-[inset_0_0_0_1px_rgb(201_149_43/0.5)] outline-none focus:shadow-[inset_0_0_0_2px_#C9952B]"
                  />
                </label>
              )}
            </Group>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <PillButton size="lg" icon={<WhatsApp className="h-5 w-5" />} onClick={send}>
                {t.custom.send}
              </PillButton>
              <button
                type="button"
                onClick={() => {
                  toggleWish(`custom-${sil.id}-${c1.hex}-${c2.hex}-${fabric}`);
                  show(`${t.bag.wished}: ${sil.en}`);
                }}
                className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-6 text-[16px] font-semibold text-ink shadow-[inset_0_0_0_1px_rgb(201_149_43/0.45)] hover:shadow-[inset_0_0_0_1px_#C9952B]"
              >
                <Heart className="h-5 w-5 text-kumkum" /> {t.custom.save}
              </button>
              <button type="button" onClick={downloadPng} className="h-14 px-3 text-[14px] font-semibold text-kumkum underline underline-offset-4">
                {t.custom.download}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
