"use client";

import { ArrowUpRightIcon } from "@/components/shared/icons";
import { Rating } from "@/components/ui/poster";
import { dayLabels } from "@/features/explorer/lib/derive";
import { useExplorer } from "@/features/explorer/components/explorer-provider";
import { findSessionLink, joinMeta, languageLabel, sessionTarget, targetLabel } from "@/features/sessions/lib/labels";
import { toMinutes } from "@/lib/time";

const LIMIT = 6;

/**
 * Próximas sessões do dia escolhido, em ordem de horário, em todos os cinemas da cidade. Cada linha leva direto
 * ao link mais específico que o cinema oferece (sessão > filme > site do cinema), em nova aba.
 */
export function UpNext() {
  const { data, state, view, go } = useExplorer();
  const { long } = dayLabels(data.schedule.days[state.day], state.day);

  const entries = view.rows
    .flatMap(({ cinema, items }) => items.flatMap(({ film, times }) => times.map((time) => ({ cinema, film, time }))))
    .sort((a, b) => toMinutes(a.time) - toMinutes(b.time) || a.cinema.short.localeCompare(b.cinema.short, "pt-BR"))
    .slice(0, LIMIT);
  if (!entries.length) return null;

  return (
    <section className="sec paper upn" id="proximas" aria-labelledby="proximas-titulo">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">{long.charAt(0).toUpperCase() + long.slice(1)}</p>
            <h2 id="proximas-titulo">Próximas sessões</h2>
          </div>
          <button type="button" className="sec-link" onClick={() => go("/sessoes")}>
            Todas as {view.totalSessions} sessões →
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
                <ArrowUpRightIcon className="ic upn-go" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
