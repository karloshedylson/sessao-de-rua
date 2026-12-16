import type { Metadata } from "next";
import { CINEMAS } from "@/data/mock/cinemas";
import { CITIES } from "@/features/cities/config";
import { JsonLd, breadcrumbLd, theaterLd } from "@/lib/json-ld";
import { cityPath } from "@/lib/routes";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { CityId } from "@/types";
import { CityAbout } from "./components/city-about";
import { HomeView } from "./components/home-view";

/** Título, descrição, canonical e prévia de compartilhamento da página de uma cidade. */
export function cityMetadata(id: CityId): Metadata {
  const city = CITIES[id];
  const names = CINEMAS.filter((c) => c.city === id).map((c) => c.short);
  const description = `Programação dos cinemas de rua ${city.at}: ${names.join(", ")}. Horários de hoje, filmes em cartaz e mapa das salas.`;
  const title = `Cinemas de rua ${city.at}`;
  return {
    title, // vira "Cinemas de rua em São Paulo - Sessão de Rua" pelo modelo do layout
    description,
    alternates: { canonical: cityPath(id) },
    openGraph: { title: `${title} - ${SITE_NAME}`, description, siteName: SITE_NAME, locale: "pt_BR", type: "website", url: cityPath(id) },
    twitter: { card: "summary_large_image", title: `${title} - ${SITE_NAME}`, description },
  };
}

/** Página de uma cidade: o início já na cidade, mais o texto e os links para os cinemas dela. */
export function CityPage({ id }: { id: CityId }) {
  const city = CITIES[id];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbLd([
        { name: SITE_NAME, path: "/" },
        { name: city.name, path: cityPath(id) },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}${cityPath(id)}`,
        name: `Cinemas de rua ${city.at}`,
        inLanguage: "pt-BR",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: CINEMAS.filter((c) => c.city === id).map((c, i) => ({ "@type": "ListItem", position: i + 1, item: theaterLd(c) })),
        },
      },
    ],
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <HomeView>
        <CityAbout city={id} />
      </HomeView>
    </>
  );
}
