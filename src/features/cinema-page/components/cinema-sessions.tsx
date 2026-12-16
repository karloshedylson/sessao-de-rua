"use client";

import { Poster, Rating } from "@/components/ui/poster";
import { useExplorer } from "@/features/explorer/components/explorer-provider";
import { dayLabels } from "@/features/explorer/lib/derive";
import { SessionTime } from "@/features/sessions/components/session-time";
import { cinemaHref, filmMeta, joinMeta } from "@/features/sessions/lib/labels";
import { pluralize } from "@/lib/format";

/** Sessões do cinema no dia escolhido na barra de dias (ao vivo, como no resto do site). */
export function CinemaSessions({ cinemaId }: { cinemaId: string }) {
  const { data, state, view } = useExplorer();
  const cinema = data.cinemas.find((c) => c.id === cinemaId);
  const row = view.dayRowById[cinemaId];
  if (!cinema || !row) return null;
  const { long } = dayLabels(data.schedule.days[state.day], state.day);

  return (
    <div>
      <p className="summary" aria-live="polite">
        {pluralize(row.total, "sessão", "sessões")} <span>· {long}</span>
      </p>
      {row.items.length > 0 ? (
        <article className="scard">
          {row.items.map(({ film, times, room }) => (
            <div key={`${film.id}-${room}`} className="srow">
              <Poster film={film} size="sm" />
              <div className="srow-b">
                <div className="srow-t">
                  <h3>{film.title}</h3>
                  <Rating rating={film.rating} />
                </div>
                <p>{joinMeta([filmMeta(film), room])}</p>
                <div className="times">
                  {times.map((t) => (
                    <SessionTime key={t} cinema={cinema} film={film} time={t} past={view.isPast(t)} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </article>
      ) : (
        <div className="empty">
          <h3>Nenhuma sessão neste dia</h3>
          <p>
            Escolha outro dia na barra acima ou{" "}
            <a href={cinemaHref(cinema)} target="_blank" rel="noopener noreferrer">
              veja a programação no site do cinema
            </a>
            .
          </p>
        </div>
      )}
    </div>
  );
}
