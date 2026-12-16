import Link from "next/link";
import { CINEMAS } from "@/data/mock/cinemas";
import { CITIES } from "@/features/cities/config";
import { cinemaPath } from "@/lib/routes";
import type { CityId } from "@/types";

/** Texto da página da cidade: quais cinemas a programação cobre, com links para a página de cada um. */
export function CityAbout({ city }: { city: CityId }) {
  const { at } = CITIES[city];
  const cinemas = CINEMAS.filter((c) => c.city === city);
  return (
    <section className="sec paper about" aria-labelledby="sobre-cidade">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="sobre-cidade">
            Cinemas de <mark className="hl">rua</mark> {at}
          </h2>
        </div>
        <p>
          O Sessão de Rua reúne a programação de {cinemas.length} cinemas de rua {at}, lida dos sites oficiais:
          horários do dia, filmes em cartaz e a localização de cada sala no mapa.
        </p>
        <ul className="about-list">
          {cinemas.map((c) => (
            <li key={c.id}>
              <Link href={cinemaPath(c.id)}>{c.name}</Link>
              <span>{c.bairro}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
