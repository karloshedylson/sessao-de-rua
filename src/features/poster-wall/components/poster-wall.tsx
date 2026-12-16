"use client";

import { Poster, Rating } from "@/components/ui/poster";
import { dayLabels } from "@/features/explorer/lib/derive";
import { useExplorer } from "@/features/explorer/components/explorer-provider";
import { scoreOf } from "@/features/film-detail/lib/info";
import { joinMeta, languageLabel } from "@/features/sessions/lib/labels";
import { pluralize } from "@/lib/format";

/**
 * Quantos filmes a página inicial mostra (os de mais sessões primeiro); o resto está em "Ver por filme".
 * Quinze fecham as linhas da grade de seis colunas: 1 destaque (2 colunas × 2 linhas) + 8 ao lado + 6 abaixo.
 */
const FILM_LIMIT = 15;

export function PosterWall() {
  const { data, state, view, patch, go } = useExplorer();
  const { long } = dayLabels(data.schedule.days[state.day], state.day);

  return (
    <section className="sec paper" id="cartaz" aria-labelledby="cartaz-titulo">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Em cartaz</p>
            <h2 id="cartaz-titulo">Filmes de {long}</h2>
          </div>
          <button type="button" className="sec-link" onClick={() => go("/sessoes", { selectedFilm: null })}>
            Ver todas as sessões →
          </button>
        </div>
        {view.filmStats.length === 0 ? (
          <div className="poster-empty">
            <p>Não há mais sessões neste dia.</p>
            {state.day < data.schedule.days.length - 1 && (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => patch({ day: state.day + 1 })}>
                Ver o próximo dia
              </button>
            )}
          </div>
        ) : (
          <div className="posters">
            {view.filmStats.slice(0, FILM_LIMIT).map(({ film, sessions, cinemas }) => {
              const meta = joinMeta([film.genre, film.minutes ? `${film.minutes} min` : null, languageLabel(film)]);
              const score = scoreOf(film);
              return (
                <article key={film.id} className="fcard">
                  <button
                    type="button"
                    className="fbtn"
                    aria-label={`Ver detalhes e sessões de ${film.title}`}
                    aria-haspopup="dialog"
                    onClick={() => patch({ detailFilm: film.id })}
                  >
                    <Poster film={film} />
                  </button>
                  {/* Nome e ficha são cortados no CSS; o `title` mostra o texto inteiro ao passar o mouse. */}
                  <h3 title={film.title}>{film.title}</h3>
                  <p className="fmeta">
                    <span title={meta}>{meta}</span>
                    <Rating rating={film.rating} />
                  </p>
                  <p className="fcount">
                    <span className="fc-n">
                      <b>{pluralize(sessions, "sessão", "sessões")}</b>
                      <small>em {pluralize(cinemas, "cinema", "cinemas")}</small>
                    </span>
                    {score && (
                      <span className="fscore" title={score.label}>
                        ★ {score.text}
                      </span>
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        )}
        {view.filmStats.length > FILM_LIMIT && (
          <div className="poster-more">
            <button
              type="button"
              className="btn btn-ink"
              onClick={() => go("/sessoes", { selectedFilm: null, groupBy: "filme" })}
            >
              Ver todos os {view.filmStats.length} filmes →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
