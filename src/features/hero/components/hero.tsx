"use client";

import { Poster } from "@/components/ui/poster";
import { SmoothLink } from "@/components/ui/smooth-link";
import { dayLabels } from "@/features/explorer/lib/derive";
import { useExplorer } from "@/features/explorer/components/explorer-provider";
import { joinMeta, languageLabel } from "@/features/sessions/lib/labels";
import { pluralize } from "@/lib/format";

/** Topo da página. Universal: não cita cidade nenhuma (o seletor de cidade fica no cabeçalho). */
export function Hero() {
  const { data, state, view, patch, go } = useExplorer();
  const { long } = dayLabels(data.schedule.days[state.day], state.day);
  const kicker = view.daySessions
    ? `${long.charAt(0).toUpperCase()}${long.slice(1)} · ${pluralize(view.daySessions, "sessão", "sessões")} em ${pluralize(view.dayCinemas, "cinema", "cinemas")}`
    : null;

  const featured = view.featured;
  const film = featured?.film;

  return (
    <section className="hero" id="topo" aria-labelledby="hero-titulo">
      <div className="wrap">
        <div className="hero-in">
          <div>
            {kicker && <p className="eyebrow">{kicker}</p>}
            {/* Manchete em três linhas, a do meio recuada: é só diagramação, o texto lê corrido. */}
            <h1 id="hero-titulo" className="hero-h1">
              <span className="l1">O próximo filme</span> <span className="l2">que você vai amar</span>{" "}
              <span className="l3">está numa sala de rua.</span>
            </h1>
            <p className="lede">Descubra filmes em cartaz, explore cinemas independentes e encontre sessões pela cidade.</p>
            <div className="cta">
              <SmoothLink className="btn btn-primary" href="#mapa">
                Explorar cinemas e sessões
              </SmoothLink>
              <SmoothLink className="btn btn-ghost" href="#cartaz">
                Ver filmes em cartaz
              </SmoothLink>
            </div>
          </div>

          {film && featured && (
            <aside className="feat" aria-label="Filme em destaque">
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
                <p className="feat-k">Em destaque</p>
                <h2>{film.title}</h2>
                <p className="fm">{joinMeta([film.genre, film.minutes ? `${film.minutes} min` : null, languageLabel(film)])}</p>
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
