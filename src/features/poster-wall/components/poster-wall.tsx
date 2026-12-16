"use client";

import { TicketIcon } from "@/components/shared/icons";
import { Rating, primaryGenre } from "@/components/ui/poster";
import { useExplorer } from "@/features/explorer/components/explorer-provider";
import { isBlockbuster } from "@/features/explorer/lib/derive";
import { scoreOf } from "@/features/film-detail/lib/info";
import { joinMeta, languageLabel } from "@/features/sessions/lib/labels";
import { pluralize } from "@/lib/format";
import type { Film } from "@/types";

/**
 * Filmes em cartaz, no formato de blocos horizontais (imagem de cena, título e direção sobre a imagem). Os 2
 * primeiros (com mais sessões) são destaques e ocupam metade da largura cada; os demais seguem em 4 colunas.
 * Ao passar o mouse, o bloco abre num cartão com sinopse e o botão para ver os horários. A página inicial mostra
 * esses 14 (2 + até 12); os demais filmes estão na página de sessões.
 */
const FEATURED = 2;
const COLUMNS = 4;
/** Depois dos destaques: filmes brasileiros (até 4) e estrangeiros (até o que sobrar de 12), em fileiras separadas. */
const SMALL_LIMIT = 12;
const BRAZILIAN_LIMIT = 4;

const isBrazilian = (f: Film) => f.language === "nac" || /brasil/i.test(f.country ?? "");

type Stat = ReturnType<typeof useExplorer>["view"]["filmStats"][number];

/** Direção e país/ano em maiúsculas pequenas, como na legenda do bloco. */
function Credits({ film }: { film: Film }) {
  const rest = joinMeta([film.country, film.year]).replace(/ · /g, " ");
  if (!film.director && !rest) return null;
  return (
    <span className="mt-sub">
      {film.director && <b>{film.director}</b>} {rest}
    </span>
  );
}

/** Imagem do bloco: cena do TMDB; sem ela, o cartaz recortado; sem nada, uma capa tipográfica. */
function Art({ film }: { film: Film }) {
  const src = film.backdropUrl ?? film.posterUrl;
  if (src) {
    return (
      <>
        {/* Imagem de terceiros; sem otimização do Next de propósito. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={`mt-img${film.backdropUrl ? "" : " from-poster"}`}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
      </>
    );
  }
  return <span className="mt-img mt-tp" aria-hidden="true">{primaryGenre(film) ?? "Filme"}</span>;
}

function Tile({ stat, big = false, col = 0 }: { stat: Stat; big?: boolean; col?: number }) {
  const { go } = useExplorer();
  const { film, sessions, cinemas } = stat;
  // Onde o cartão aberto cresce: nos blocos da ponta ele não passa da borda da página.
  const edge = big ? (col === 0 ? "l" : "r") : col === 0 ? "l" : col === COLUMNS - 1 ? "r" : "m";
  const score = scoreOf(film);
  const facts = joinMeta([film.minutes ? `${film.minutes} min` : null, languageLabel(film), film.genre?.split(",")[0]?.trim()]);
  // Clicar no filme leva direto às sessões dele.
  const open = () => go("/sessoes", { selectedFilm: film.id, selectedCinema: null, route: null, detailFilm: null });

  return (
    <article className={`mt${big ? " big" : ""}`} data-edge={edge}>
      <button type="button" className="mt-btn" aria-label={`Ver horários de ${film.title}`} onClick={open}>
        <Art film={film} />
        <span className="mt-cap">
          <span className="mt-title">{film.title}</span>
          <Credits film={film} />
        </span>
      </button>

      {/* Cartão que abre ao passar o mouse ou focar (só em telas com mouse). */}
      <div className="mt-pop">
        <button type="button" className="mt-pimg" tabIndex={-1} aria-hidden="true" onClick={open}>
          <Art film={film} />
          <span className="mt-cap">
            <span className="mt-title">{film.title}</span>
            <Credits film={film} />
          </span>
        </button>
        <div className="mt-body">
          <p className="mt-avail">
            <b>{pluralize(sessions, "sessão", "sessões")}</b> em {pluralize(cinemas, "cinema", "cinemas")}
          </p>
          {film.synopsis && <p className="mt-syn">{film.synopsis}</p>}
          <div className="mt-act">
            <button
              type="button"
              className="btn btn-primary mt-cta"
              onClick={open}
            >
              <TicketIcon aria-hidden="true" />
              Ver horários
            </button>
            <Rating rating={film.rating} />
            {score && (
              <span className="mt-score" title={score.label}>
                ★ {score.text}
              </span>
            )}
          </div>
          {facts && <p className="mt-facts">{facts}</p>}
        </div>
      </div>
    </article>
  );
}

export function PosterWall() {
  const { data, state, view, patch, go } = useExplorer();
  // Os blocos grandes (destaques) são os 2 filmes independentes com mais sessões; blockbusters ficam nos blocos menores.
  const ranked = [...view.filmStats].sort((a, b) => b.sessions - a.sessions);
  const featured = ranked.filter((s) => !isBlockbuster(s.film)).slice(0, FEATURED);
  const rest = ranked.filter((s) => !featured.includes(s));
  const brazilian = rest.filter((s) => isBrazilian(s.film)).slice(0, BRAZILIAN_LIMIT);
  const foreign = rest.filter((s) => !isBrazilian(s.film)).slice(0, SMALL_LIMIT - brazilian.length);
  const groups = [
    { label: "Nacionais", items: brazilian },
    { label: "Estrangeiros", items: foreign },
  ].filter((g) => g.items.length > 0);

  return (
    <section className="sec paper" id="cartaz" aria-labelledby="cartaz-titulo">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="cartaz-titulo">
            Filmes em <mark className="hl">cartaz</mark>
          </h2>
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
            <div className="mtiles">
              {featured.map((s, i) => (
                <Tile key={s.film.id} stat={s} big col={i} />
              ))}
            </div>
            {groups.map((g) => (
              <div key={g.label} className="mgroup">
                <h3 className="mgroup-t">{g.label}</h3>
                <div className="mtiles">
                  {g.items.map((s, i) => (
                    <Tile key={s.film.id} stat={s} col={i % COLUMNS} />
                  ))}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </section>
  );
}
