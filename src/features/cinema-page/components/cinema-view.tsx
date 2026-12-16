import Link from "next/link";
import { DayBar } from "@/components/layout/day-bar";
import { CINEMAS } from "@/data/mock/cinemas";
import { CITIES } from "@/features/cities/config";
import { cinemaHref, mapsHref } from "@/features/sessions/lib/labels";
import { cinemaPath, cityPath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";
import type { Cinema } from "@/types";
import { CinemaSessions } from "./cinema-sessions";

/** Página de um cinema: endereço, sessões do dia, como chegar e links para os outros cinemas da cidade. */
export function CinemaView({ cinema }: { cinema: Cinema }) {
  const city = CITIES[cinema.city];
  const others = CINEMAS.filter((c) => c.city === cinema.city && c.id !== cinema.id);
  return (
    <main id="conteudo">
      <DayBar />
      <section className="sec paper" aria-labelledby="cinema-titulo">
        <div className="wrap">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">{SITE_NAME}</Link>
            <Link href={cityPath(cinema.city)}>{city.name}</Link>
            <span aria-current="page">{cinema.short}</span>
          </nav>
          <div className="sec-head">
            <div>
              <h1 id="cinema-titulo">{cinema.name}</h1>
              <p className="cinema-addr">
                {cinema.addr} · {cinema.bairro}, {city.name}
              </p>
            </div>
            <div className="cinema-actions">
              <a className="btn btn-ghost btn-sm" href={mapsHref(cinema)} target="_blank" rel="noopener noreferrer">
                Como chegar
              </a>
              <a className="btn btn-primary btn-sm" href={cinemaHref(cinema)} target="_blank" rel="noopener noreferrer">
                Site do cinema
              </a>
            </div>
          </div>
          <CinemaSessions cinemaId={cinema.id} />
        </div>
      </section>
      <section className="sec paper about" aria-labelledby="outros-cinemas">
        <div className="wrap">
          <h2 id="outros-cinemas" className="about-h">
            Outros cinemas de rua {city.at}
          </h2>
          <ul className="about-list">
            {others.map((c) => (
              <li key={c.id}>
                <Link href={cinemaPath(c.id)}>{c.name}</Link>
                <span>{c.bairro}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
