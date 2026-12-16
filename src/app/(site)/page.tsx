import { CINEMAS } from "@/data/mock/cinemas";
import { CITIES } from "@/features/cities/config";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { DayBar } from "@/components/layout/day-bar";
import { Hero } from "@/features/hero/components/hero";
import { MapSection } from "@/features/map/components/map-section";
import { PosterWall } from "@/features/poster-wall/components/poster-wall";
import { UpNext } from "@/features/up-next/components/up-next";

/** Dados estruturados (schema.org): o site e os cinemas, a partir do cadastro real. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: SITE_NAME, description: SITE_DESCRIPTION, inLanguage: "pt-BR" },
    ...CINEMAS.map((c) => ({
      "@type": "MovieTheater",
      name: c.name,
      url: c.website ?? undefined,
      address: {
        "@type": "PostalAddress",
        streetAddress: c.addr,
        addressLocality: CITIES[c.city].name,
        addressCountry: "BR",
      },
      geo: { "@type": "GeoCoordinates", latitude: c.lat, longitude: c.lng },
    })),
  ],
};

export default function HomePage() {
  return (
    <main id="conteudo">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <DayBar />
      <UpNext />
      <MapSection />
      <PosterWall />
    </main>
  );
}
