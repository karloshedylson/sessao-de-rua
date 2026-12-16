import { CINEMAS } from "@/data/mock/cinemas";
import { HomeView } from "@/features/home/components/home-view";
import { JsonLd, theaterLd } from "@/lib/json-ld";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/** Dados estruturados (schema.org): o site e os cinemas, a partir do cadastro real. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: SITE_NAME, description: SITE_DESCRIPTION, inLanguage: "pt-BR",
      areaServed: { "@type": "Country", name: "Brasil" },
    },
    ...CINEMAS.map(theaterLd),
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HomeView />
    </>
  );
}
