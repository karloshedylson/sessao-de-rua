"use client";

import { Poster } from "@/components/ui/poster";
import { dayLabels } from "@/features/explorer/lib/derive";
import { useExplorer } from "@/features/explorer/components/explorer-provider";
import { joinMeta, languageLabel } from "@/features/sessions/lib/labels";
import { pluralize } from "@/lib/format";

/**
 * A página inicial mostra 12 filmes em grade (os de mais sessões primeiro); os demais vão na fita de cartazes
 * pequenos logo abaixo. Os 6 primeiros formam o bloco de destaque (2 grandes + 4 pequenos em 2 × 2, com a mesma
 * altura dos dois lados) e os outros 6 seguem numa grade de 6 colunas.
 */
const FEATURE_COUNT = 6;
const FILM_LIMIT = 12;

type Stat = ReturnType<typeof useExplorer>["view"]["filmStats"][number];

/** Cartaz (com categoria, classificação e nota dentro da capa) e uma legenda curta, alinhada pela base. */
function FilmCard({ stat }: { stat: Stat }) {
  const { patch } = useExplorer();
  const { film, sessions, cinemas } = stat;
  const meta = joinMeta([film.minutes ? `${film.minutes} min` : null, languageLabel(film)]);
  return (
    <article className="fcard">
      <button
        type="button"
        className="fbtn"
        aria-label={`Ver detalhes e sessões de ${film.title}`}
        aria-haspopup="dialog"
        onClick={() => patch({ detailFilm: film.id })}
      >
        <Poster film={film} />
      </button>
      {/* Nome cortado no CSS; o `title` mostra o texto inteiro ao passar o mouse. */}
      <h3 title={film.title}>{film.title}</h3>
      <p className="fmeta">{meta}</p>
      <p className="fcount">
        <b>{pluralize(sessions, "sessão", "sessões")}</b>
        <small>em {pluralize(cinemas, "cinema", "cinemas")}</small>
      </p>
    </article>
  );
}

export function PosterWall() {
  const { data, state, view, patch, go } = useExplorer();
  const { long } = dayLabels(data.schedule.days[state.day], state.day);
  const shown = view.filmStats.slice(0, FILM_LIMIT);
  const rest = view.filmStats.slice(FILM_LIMIT);

  return (
    <section className="sec paper" id="cartaz" aria-labelledby="cartaz-titulo">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">{long.charAt(0).toUpperCase() + long.slice(1)}</p>
            <h2 id="cartaz-titulo">
              Filmes em <mark className="hl">cartaz</mark>
            </h2>
          </div>
          <button type="button" className="sec-link" onClick={() => go("/sessoes", { selectedFilm: null })}>
            Ver todas as sessões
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
          <>
            <div className="posters posters-feature">
              {shown.slice(0, FEATURE_COUNT).map((s) => (
                <FilmCard key={s.film.id} stat={s} />
              ))}
            </div>
            {shown.length > FEATURE_COUNT && (
              <div className="posters">
                {shown.slice(FEATURE_COUNT).map((s) => (
                  <FilmCard key={s.film.id} stat={s} />
                ))}
              </div>
            )}
          </>
        )}

        {rest.length > 0 && (
          <div className="ribbon-wrap">
            <div className="ribbon-head">
              <p className="eyebrow">Mais {rest.length} em cartaz</p>
              <button type="button" className="sec-link" onClick={() => go("/sessoes", { selectedFilm: null, groupBy: "filme" })}>
                Ver todos por filme
              </button>
            </div>
            <ul className="ribbon">
              {rest.map(({ film }) => (
                <li key={film.id}>
                  <button
                    type="button"
                    className="rib"
                    aria-label={`Ver detalhes e sessões de ${film.title}`}
                    aria-haspopup="dialog"
                    title={film.title}
                    onClick={() => patch({ detailFilm: film.id })}
                  >
                    <Poster film={film} size="sm" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
