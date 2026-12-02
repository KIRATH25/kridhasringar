import { Hero } from "@/components/sections/Hero";
import { SixMoods } from "@/components/sections/SixMoods";
import { ShringarDarshan } from "@/components/sections/ShringarDarshan";
import { PickPoshak } from "@/components/sections/PickPoshak";
import { JhulaRail } from "@/components/sections/JhulaRail";
import { LeelaReels } from "@/components/sections/LeelaReels";
import { Utsav } from "@/components/sections/Utsav";
import { CustomStudio } from "@/components/sections/CustomStudio";
import { Saptahik } from "@/components/sections/Saptahik";
import { KridhaPromise } from "@/components/sections/Promise";
import { Footer } from "@/components/sections/Footer";
import { GotaDivider } from "@/components/ui/GotaDivider";
import { products } from "@/data/products";
import { site } from "@/data/site";

function JsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Store",
      name: "Kridha Sringar",
      alternateName: "कृधा श्रृंगार",
      url: site.url,
      image: `${site.url}/images/hero/og.jpg`,
      description: "Handmade poshak and shringar for Laddu Gopal ji, Radha Rani, Shri Krishna, Mata Rani and Ram ji.",
      sameAs: [site.instagram.url],
      // TODO: CLIENT_PHONE / CLIENT_EMAIL / CLIENT_CITY — add telephone, email and address once confirmed
    },
    ...products.map((p) => ({
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      alternateName: p.nameHi,
      description: p.story,
      image: `${site.url}${p.img.set}`,
      brand: { "@type": "Brand", name: "Kridha Sringar" },
      material: p.fabric,
      offers: { "@type": "Offer", priceCurrency: "INR", price: p.price, availability: "https://schema.org/InStock" },
    })),
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function Home() {
  return (
    <main>
      <JsonLd />
      <Hero />
      <SixMoods />
      <GotaDivider />
      <ShringarDarshan />
      <GotaDivider />
      <PickPoshak />
      <GotaDivider />
      <JhulaRail />
      <GotaDivider />
      <LeelaReels />
      <GotaDivider />
      <Utsav />
      <GotaDivider />
      <CustomStudio />
      <GotaDivider />
      <Saptahik />
      <KridhaPromise />
      <Footer />
    </main>
  );
}
