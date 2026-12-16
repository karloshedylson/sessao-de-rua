import type { Metadata } from "next";
import Link from "next/link";
import { CINEMAS } from "@/data/mock/cinemas";
import { CITIES, CITY_IDS } from "@/features/cities/config";
import { JsonLd, breadcrumbLd, theaterLd } from "@/lib/json-ld";
import { cinemaPath, cityPath } from "@/lib/routes";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "Cinemas de rua do Brasil";

// Só entram cidades com cinema cadastrado, na ordem de CITIES.
const groups = CITY_IDS.map((id) => ({ id, city: CITIES[id], cinemas: CINEMAS.filter((c) => c.city === id) })).filter(
  (g) => g.cinemas.length > 0,
);

const cityNames = groups.map((g) => g.city.name);
const listed = cityNames.length > 1 ? `${cityNames.slice(0, -1).join(", ")} e ${cityNames[cityNames.length - 1]}` : cityNames.join("");
const count = `${CINEMAS.length} ${CINEMAS.length === 1 ? "cinema de rua" : "cinemas de rua"}`;
const places = `${groups.length} ${groups.length === 1 ? "cidade" : "cidades"}`;
const DESCRIPTION = `Guia dos cinemas de rua do Brasil: ${count} em ${places} (${listed}), com horários, filmes em cartaz e mapa de cada sala.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/cinemas" },
  openGraph: { title: `${TITLE} - ${SITE_NAME}`, description: DESCRIPTION, siteName: SITE_NAME, locale: "pt_BR", type: "website", url: "/cinemas" },
  twitter: { card: "summary_large_image", title: `${TITLE} - ${SITE_NAME}`, description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbLd([
      { name: SITE_NAME, path: "/" },
      { name: TITLE, path: "/cinemas" },
    ]),
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/cinemas#lista`,
      name: TITLE,
      numberOfItems: CINEMAS.length,
      itemListElement: CINEMAS.map((c, i) => ({ "@type": "ListItem", position: i + 1, item: theaterLd(c) })),
    },
  ],
};

/** Índice nacional: todas as cidades com programação e, em cada uma, os cinemas com link para a página própria. */
export default function CinemasPage() {
  return (
    <main id="conteudo">
      <JsonLd data={jsonLd} />
      <section className="sec paper about" aria-labelledby="cinemas-titulo">
        <div className="wrap">
          <div className="sec-head">
            <h1 id="cinemas-titulo">
              Cinemas de <mark className="hl">rua</mark> do Brasil
            </h1>
          </div>
          <p>
            O Sessão de Rua reúne a programação de {count} em {places}: {listed}. Os horários são lidos dos sites oficiais, e
            cada sala tem página com filmes em cartaz e localização no mapa.
          </p>
          {groups.map((g) => (
            <div key={g.id}>
              <h2 className="about-h">
                <Link href={cityPath(g.id)}>{g.city.name}</Link>
              </h2>
              <ul className="about-list">
                {g.cinemas.map((c) => (
                  <li key={c.id}>
                    <Link href={cinemaPath(c.id)}>{c.name}</Link>
                    <span>{c.bairro}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
