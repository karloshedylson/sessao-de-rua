"use client";

import { useExplorer } from "@/features/explorer/components/explorer-provider";
import { pluralize } from "@/lib/format";

/** Índice dos cinemas, com a contagem de sessões do dia. Cinema sem sessão no dia não é listado. */
export function CinemaList({ onSelect }: { onSelect: (id: string) => void }) {
  const { map, view, state } = useExplorer();
  // Cinema sem sessão no dia (ou fora do filtro) não aparece; só se já estiver selecionado.
  const rows = view.dayRows.filter((r) => r.total > 0 || r.cinema.id === state.selectedCinema);
  return (
    <>
      <ul className="clist">
        {rows.map(({ cinema, total }, i) => (
          <li key={cinema.id}>
            <button
              type="button"
              className={`citem${total ? "" : " zero"}${view.inRoute(cinema.id) ? "" : " dim"}`}
              onClick={() => onSelect(cinema.id)}
              aria-label={`${cinema.name}, ${pluralize(total, "sessão", "sessões")}, mostrar no mapa`}
            >
              <span className="c-i" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="c-main">
                <b>{cinema.short}</b>
                <small>
                  {cinema.bairro}
                  {map.nearest[cinema.id] ? ` · Metrô ${map.nearest[cinema.id].name}` : ""}
                </small>
              </span>
              <span className="c-num">{total}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
