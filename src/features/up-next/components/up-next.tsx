"use client";

import { Rating } from "@/components/ui/poster";
import { useExplorer } from "@/features/explorer/components/explorer-provider";
import { findSessionLink, joinMeta, languageLabel, sessionTarget, targetLabel } from "@/features/sessions/lib/labels";
import { isoToDate, toMinutes } from "@/lib/time";

const LIMIT = 6;

/**
 * Próximas sessões do dia escolhido, em ordem de horário, em todos os cinemas da cidade. Cada linha leva direto
 * ao link mais específico que o cinema oferece (sessão > filme > site do cinema), em nova aba.
 */
export function UpNext() {
  const { data, state, view, go } = useExplorer();
  const iso = data.schedule.days[state.day];

  // Lê a programação do dia direto, SEM os filtros da tela (filme, busca, bairro, horário, idioma): esta lista é
  // sempre "o que passa em seguida", e não há controle aqui para desfazer um filtro.
  const filmById = new Map(data.films.map((f) => [f.id, f]));
  const entries = data.cinemas
    .flatMap((cinema) =>
      (data.schedule.byDay[state.day]?.[cinema.id] ?? []).flatMap((s) => {
        const film = filmById.get(s.filmId);
        return film ? s.times.filter((t) => !view.isPast(t)).map((time) => ({ cinema, film, time })) : [];
      }),
    )
    .sort((a, b) => toMinutes(a.time) - toMinutes(b.time) || a.cinema.short.localeCompare(b.cinema.short, "pt-BR"))
    .slice(0, LIMIT);
  if (!entries.length) return null;

  return (
    <section className="sec paper upn" id="proximas" aria-labelledby="proximas-titulo">
      {/* O dia do mês, enorme e cortado na borda: a mesma informação do título, como numeral de revista. */}
      <span className="upn-num" aria-hidden="true">
        {isoToDate(iso).getDate()}
      </span>
      <div className="wrap">
        <div className="sec-head">
          <h2 id="proximas-titulo">
            Próximas <mark className="hl">sessões</mark>
          </h2>
          <button type="button" className="sec-link" onClick={() => go("/sessoes", { selectedFilm: null, selectedCinema: null })}>
            Todas as {view.daySessions} sessões
          </button>
        </div>

        <div className="upn-rows">
          {entries.map(({ cinema, film, time }) => {
            const { href, level } = sessionTarget(cinema, findSessionLink(data, state.day, cinema.id, film.id, time));
            return (
              <a
                key={`${cinema.id}-${film.id}-${time}`}
                className="upn-row"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${time}, ${film.title}, ${cinema.short}. ${targetLabel(level)}`}
              >
                <span className="upn-t">{time}</span>
                <span className="upn-f">
                  <b>{film.title}</b>
                  <small>{joinMeta([languageLabel(film), film.minutes ? `${film.minutes} min` : null])}</small>
                </span>
                <span className="upn-c">
                  {cinema.short}
                  <small>{cinema.bairro}</small>
                </span>
                <span className="upn-r">
                  <Rating rating={film.rating} />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
