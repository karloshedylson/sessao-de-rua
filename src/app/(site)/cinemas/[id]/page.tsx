import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CINEMAS } from "@/data/mock/cinemas";
import { CinemaView } from "@/features/cinema-page/components/cinema-view";
import { CITIES } from "@/features/cities/config";
import { JsonLd, breadcrumbLd, theaterLd } from "@/lib/json-ld";
import { cinemaPath, cityPath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return CINEMAS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const cinema = CINEMAS.find((c) => c.id === id);
  if (!cinema) return {};
  const city = CITIES[cinema.city].name;
  const title = `${cinema.name}: sessões e programação`;
  const description = `Sessões de hoje e programação do ${cinema.name}, em ${cinema.bairro}, ${city}. Horários, filmes em cartaz e como chegar.`;
  return {
    title,
    description,
    alternates: { canonical: cinemaPath(cinema.id) },
    openGraph: { title: `${title} - ${SITE_NAME}`, description, siteName: SITE_NAME, locale: "pt_BR", type: "website", url: cinemaPath(cinema.id) },
    twitter: { card: "summary_large_image", title: `${title} - ${SITE_NAME}`, description },
  };
}

export default async function CinemaPage({ params }: Props) {
  const { id } = await params;
  const cinema = CINEMAS.find((c) => c.id === id);
  if (!cinema) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbLd([
        { name: SITE_NAME, path: "/" },
        { name: CITIES[cinema.city].name, path: cityPath(cinema.city) },
        { name: cinema.short, path: cinemaPath(cinema.id) },
      ]),
      theaterLd(cinema),
    ],
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <CinemaView cinema={cinema} />
    </>
  );
}
