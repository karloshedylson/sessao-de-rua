import { CITIES } from "@/features/cities/config";
import { cinemaPath } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";
import type { Cinema } from "@/types";

/** Dados estruturados (schema.org) como <script>. O "<" é escapado para o texto nunca fechar a tag. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}

/** Cinema como `MovieTheater`, só com o que consta no cadastro. */
export function theaterLd(c: Cinema) {
  return {
    "@type": "MovieTheater",
    "@id": `${SITE_URL}${cinemaPath(c.id)}#cinema`,
    name: c.name,
    url: `${SITE_URL}${cinemaPath(c.id)}`,
    sameAs: c.website ?? undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.addr,
      addressLocality: CITIES[c.city].name,
      addressCountry: "BR",
    },
    geo: { "@type": "GeoCoordinates", latitude: c.lat, longitude: c.lng },
  };
}

/** Trilha de navegação (Início > Cidade > Cinema) para o Google. Cada item: nome e caminho. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  };
}
