import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Modalidades } from "@/components/sections/modalidades";
import { Diferenciais } from "@/components/sections/diferenciais";
import { Gallery } from "@/components/sections/gallery";
import { Planos } from "@/components/sections/planos";
import { Horarios } from "@/components/sections/horarios";
import { Depoimentos } from "@/components/sections/depoimentos";
import { Localizacao } from "@/components/sections/localizacao";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SITE } from "@/lib/constants";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  name: "StationFit",
  description:
    "Academia StationFit no Centro de Belo Horizonte. Musculação, Muay Thai, Fit Dance e Ciclismo Indoor em um ambiente moderno e climatizado.",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: "Belo Horizonte",
    addressRegion: "MG",
    addressCountry: "BR",
  },
  telephone: `+${SITE.whatsappNumber}`,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "05:30",
      closes: "22:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "16:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Modalidades />
        <Diferenciais />
        <Gallery />
        <Planos />
        <Horarios />
        <Depoimentos />
        <Localizacao />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
