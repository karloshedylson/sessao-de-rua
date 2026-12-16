import { todayInSaoPaulo } from "@/lib/time";
import { fetchHtml } from "../http";
import { absoluteUrl, parseRating, parseTime, prettyTitle } from "../text";
import type { CinemaAdapter, ScrapedSession } from "../types";

const BASE = "https://www.veloxtickets.com";
const PORTAL = `${BASE}/Portal/Local/Cinema/Sao-Paulo`;
const MAX_DAYS = 14;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

type VeloxSchedule = { startTime?: string; url?: string; id?: string; disable?: boolean };
type VeloxRoom = { roomName?: string; filters?: { fCod?: string }[]; schedules?: VeloxSchedule[] };
type VeloxFilm = {
  event?: { eventTitle?: string; posterImageURL?: string; duration?: number; genre?: string; typeRating?: string };
  rooms?: VeloxRoom[];
};

/** Lê `var nome = [...]` (ou `{...}`) de dentro do HTML, respeitando aspas e colchetes aninhados. */
export function readJsVar<T>(html: string, name: string): T | null {
  const at = html.indexOf(`var ${name}`);
  if (at < 0) return null;
  let i = html.indexOf("=", at) + 1;
  while (/\s/.test(html[i] ?? "")) i++;
  const open = html[i];
  if (open !== "[" && open !== "{") return null;
  const close = open === "[" ? "]" : "}";
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let k = i; k < html.length; k++) {
    const c = html[k];
    if (inString) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === '"') inString = false;
    } else if (c === '"') inString = true;
    else if (c === open) depth++;
    else if (c === close && --depth === 0) return JSON.parse(html.slice(i, k + 1)) as T;
  }
  return null;
}

/** "Belas Artes - Sala 05" → "Sala 05"; sala com o nome do próprio cinema (sala única) não é sala. */
function roomLabel(roomName: string, cinemaName: string): string | null {
  const name = roomName.replace(/\s+/g, " ").trim();
  const sameAsCinema = (s: string) => s.toLowerCase() === cinemaName.toLowerCase();
  if (!name || sameAsCinema(name)) return null;
  const tail = name.split(/\s+-\s+/).pop() ?? name;
  return sameAsCinema(tail) ? null : tail;
}

/**
 * Adaptador de um cinema que vende pela Velox Tickets (Portal). Cada página de dia traz, embutida no HTML, a
 * lista de filmes com sala, horários e o link de compra exato da sessão (nível "session"). A Velox é a bilheteria
 * do cinema, então é a fonte mais fiel do que realmente está à venda: títulos de programação semanal dos sites
 * dos cinemas, que valem para "a semana toda", davam sessões que não existem.
 */
function veloxPortalAdapter(opts: { id: string; cinemaId: string; cinemaName: string; path: string }): CinemaAdapter {
  const page = (day?: string) => `${PORTAL}/${opts.path}${day ? `/${day}` : ""}`;
  return {
    id: opts.id,
    cinemaIds: [opts.cinemaId],

    async scrape() {
      const today = todayInSaoPaulo();
      const dates = readJsVar<{ date?: string; disabled?: boolean }[]>(await fetchHtml(page(today)), "eventDatesData");
      if (!dates) throw new Error("Lista de dias não encontrada na página da Velox (o layout pode ter mudado).");
      const days = dates
        .filter((d) => d.date && /^\d{4}-\d{2}-\d{2}$/.test(d.date) && !d.disabled && d.date >= today)
        .map((d) => d.date!)
        .slice(0, MAX_DAYS);
      if (!days.length) throw new Error("A Velox não lista nenhum dia com programação.");

      const out: ScrapedSession[] = [];
      const seen = new Set<string>();
      for (const day of days) {
        await wait(400);
        const films = readJsVar<VeloxFilm[]>(await fetchHtml(page(day)), "placeEventsDetailData");
        if (!films) throw new Error(`Programação de ${day} não encontrada na página da Velox.`);
        for (const f of films) {
          const title = prettyTitle(f.event?.eventTitle ?? "");
          if (!title) continue;
          for (const room of f.rooms ?? []) {
            const codes = (room.filters ?? []).map((x) => (x.fCod ?? "").toUpperCase());
            const language = codes.includes("LEG") ? "leg" : codes.some((c) => c.startsWith("NAC")) ? "nac" : undefined;
            for (const s of room.schedules ?? []) {
              const time = parseTime(s.startTime ?? "");
              if (!time || s.disable) continue;
              const key = s.id ?? `${title}|${day}|${time}|${room.roomName}`;
              if (seen.has(key)) continue;
              seen.add(key);
              const ticketUrl = absoluteUrl(s.url, BASE) ?? null;
              out.push({
                cinemaId: opts.cinemaId,
                title,
                day,
                time,
                room: roomLabel(room.roomName ?? "", opts.cinemaName),
                ticketUrl,
                linkLevel: ticketUrl ? "session" : "cinema",
                film: {
                  minutes: f.event?.duration && f.event.duration > 0 ? f.event.duration : undefined,
                  genre: f.event?.genre || undefined,
                  rating: parseRating(f.event?.typeRating ?? ""),
                  posterUrl: absoluteUrl(f.event?.posterImageURL, BASE),
                  language,
                },
              });
            }
          }
        }
      }
      if (!out.length) throw new Error("Nenhuma sessão encontrada na Velox.");
      return out;
    },
  };
}

/** Cinemas de São Paulo que vendem pela Velox (código do local no endereço). */
export const belasAdapter = veloxPortalAdapter({ id: "belas", cinemaId: "belas", cinemaName: "Belas Artes", path: "Cine-Belas-Artes/BLT" });
export const petrobrasAdapter = veloxPortalAdapter({
  id: "petrobras",
  cinemaId: "augusta",
  cinemaName: "Espaço Petrobras de Cinema",
  path: "Espaco-Petrobras-de-Cinema/AG1",
});
export const lt3Adapter = veloxPortalAdapter({ id: "lt3", cinemaId: "lt3", cinemaName: "Cine LT3", path: "Cine-LT3/CLT" });
export const cinesalaAdapter = veloxPortalAdapter({ id: "cinesala", cinemaId: "cinesala", cinemaName: "CINESALA", path: "CINESALA/CSL" });
