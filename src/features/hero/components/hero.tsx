"use client";

import { Poster } from "@/components/ui/poster";
import { SmoothLink } from "@/components/ui/smooth-link";
import { useExplorer } from "@/features/explorer/components/explorer-provider";
import { joinMeta, languageLabel } from "@/features/sessions/lib/labels";
import { pluralize } from "@/lib/format";

/** Topo da página. Universal: não cita cidade nenhuma (o seletor de cidade fica no cabeçalho). */
export function Hero() {
  const { view, patch, go } = useExplorer();
  const featured = view.featured;
  const film = featured?.film;

  return (
    <section className="hero" id="topo" aria-labelledby="hero-titulo">
      <div className="wrap">
        <div className="hero-in">
          <div className="hero-main">
            {/* Manchete como cartaz de mostra: todas as linhas no mesmo tamanho, escalonadas, e "você vai amar" maior,
                numa faixa de papel rasgado. É só diagramação; o texto lê corrido. */}
            <h1 id="hero-titulo" className="hero-h1">
              <span className="strip s1">O próximo</span> <span className="strip s2">filme que</span>{" "}
              <span className="strip s3">você vai amar</span> <span className="strip s4">está numa</span>{" "}
              <span className="strip s5">sala de rua.</span>
            </h1>
            <p className="lede">Descubra filmes em cartaz, explore cinemas independentes e encontre sessões pela cidade.</p>
            <div className="cta">
              {/* Botão em forma de ingresso antigo de cinema: entalhes laterais e moldura fina. */}
              <SmoothLink className="btn btn-ticket" href="#mapa">
                Explorar cinemas
              </SmoothLink>
              <SmoothLink className="btn btn-ghost" href="#cartaz">
                Ver filmes em cartaz
              </SmoothLink>
            </div>
          </div>

          {film && featured && (
            <aside className="feat" aria-label="Filme do dia">
              <button
                type="button"
                className="fbtn"
                onClick={() => patch({ detailFilm: film.id })}
                aria-haspopup="dialog"
                aria-label={`Ver detalhes e sessões de ${film.title}`}
              >
                <Poster film={film} />
              </button>
              <div>
                <h2>{film.title}</h2>
                <p className="fm">{joinMeta([film.minutes ? `${film.minutes} min` : null, languageLabel(film)])}</p>
                <p className="fc">
                  {pluralize(featured.sessions, "sessão", "sessões")} · {pluralize(featured.cinemas, "cinema", "cinemas")}
                </p>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => go("/sessoes", { selectedFilm: film.id, selectedCinema: null, route: null })}
                >
                  Ver horários e cinemas
                </button>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
