import { fetchText } from "../http";
import { absoluteUrl, parseRating, parseTime, prettyTitle } from "../text";
import type { CinemaAdapter, ScrapeResult, ScrapedSession } from "../types";

/** Ingresso.com: a cidade do Rio de Janeiro é a de id 2 na API de conteúdo. */
const API = "https://api-content.ingresso.com/v0/sessions/city/2/theater";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

type ApiSession = {
  id?: string;
  time?: string;
  room?: string;
  siteURL?: string;
  types?: { alias?: string }[];
  realDate?: { localDate?: string };
};
type ApiMovie = {
  title?: string;
  duration?: string;
  contentRating?: string;
  genres?: string[];
  images?: { url?: string; type?: string }[];
  rooms?: { name?: string; sessions?: ApiSession[] }[];
};
type ApiDay = { date?: string; movies?: ApiMovie[] };

/**
 * Cinema que vende pelo Ingresso.com. Um GET por cinema devolve cerca de 8 dias: por filme, salas e sessões com
 * horário, tipo (2D/3D, legendado, dublado, nacional) e o link de compra da sessão exata (nível "session").
 * Sessões dubladas e em 3D ganham essa marca na sala ("Sala 1 · Dublado"), porque o idioma do filme, no site, é um
 * só ("Legendado" ou "Nacional").
 */
function ingressoAdapter(opts: { id: string; cinemaId: string; theaterId: number }): CinemaAdapter {
  return {
    id: opts.id,
    cinemaIds: [opts.cinemaId],

    async scrape() {
      await wait(1000);
      const days = JSON.parse(await fetchText(`${API}/${opts.theaterId}?partnership=`, "application/json")) as ApiDay[];
      if (!Array.isArray(days)) throw new Error("Resposta inesperada do Ingresso.com (a API pode ter mudado).");

      const out: ScrapeResult = [];
      const seen = new Set<string>();
      for (const d of days) {
        for (const movie of d.movies ?? []) {
          const title = prettyTitle(movie.title ?? "");
          if (!title) continue;
          const minutes = Number(movie.duration);
          const film: ScrapedSession["film"] = {
            minutes: Number.isFinite(minutes) && minutes > 0 ? minutes : undefined,
            rating: parseRating(movie.contentRating ?? ""),
            genre: movie.genres?.slice(0, 2).join(", ") || undefined,
            posterUrl: absoluteUrl(movie.images?.find((i) => i.type === "PosterPortrait")?.url, "https://www.ingresso.com"),
          };
          for (const room of movie.rooms ?? []) {
            for (const s of room.sessions ?? []) {
              const day = s.realDate?.localDate?.slice(0, 10) ?? d.date;
              const time = parseTime(s.time ?? "");
              if (!day || !/^\d{4}-\d{2}-\d{2}$/.test(day) || !time) continue;
              const key = s.id ?? `${title}|${day}|${time}|${room.name}`;
              if (seen.has(key)) continue;
              seen.add(key);

              const aliases = (s.types ?? []).map((t) => (t.alias ?? "").toUpperCase());
              const dubbed = aliases.includes("DUB");
              // O idioma do filme vem das sessões originais (legendadas ou nacionais), nunca das dubladas.
              if (!dubbed && !film.language) film.language = aliases.includes("LEG") ? "leg" : aliases.includes("NAC") ? "nac" : undefined;
              const label = [s.room || room.name, dubbed ? "Dublado" : null, aliases.includes("3D") ? "3D" : null].filter(Boolean).join(" · ");
              const ticketUrl = absoluteUrl(s.siteURL, "https://www.ingresso.com") ?? null;
              out.push({
                cinemaId: opts.cinemaId,
                title,
                day,
                time,
                room: label || null,
                ticketUrl,
                linkLevel: ticketUrl ? "session" : "cinema",
                film,
              });
            }
          }
        }
      }
      // A API respondeu direito e o cinema não tem sessões: vazio confirmado (não é falha de layout).
      if (!out.length) out.confirmedEmpty = true;
      return out;
    },
  };
}

/** Cinemas de rua do Rio de Janeiro (id do cinema no Ingresso.com). */
export const estacaoRioAdapter = ingressoAdapter({ id: "estacao-rio", cinemaId: "estacao-rio", theaterId: 34 });
export const cinesystemBotafogoAdapter = ingressoAdapter({ id: "cinesystem-botafogo", cinemaId: "cinesystem-botafogo", theaterId: 1606 });
export const cineSantaTeresaAdapter = ingressoAdapter({ id: "cine-santa-teresa", cinemaId: "cine-santa-teresa", theaterId: 1463 });
export const cinecariocaWilkerAdapter = ingressoAdapter({ id: "cinecarioca-wilker", cinemaId: "cinecarioca-wilker", theaterId: 1627 });
export const kinoplexSaoLuizAdapter = ingressoAdapter({ id: "kinoplex-saoluiz", cinemaId: "kinoplex-saoluiz", theaterId: 18 });
export const odeonAdapter = ingressoAdapter({ id: "odeon", cinemaId: "odeon", theaterId: 1304 });
export const cinecariocaMeierAdapter = ingressoAdapter({ id: "cinecarioca-meier", cinemaId: "cinecarioca-meier", theaterId: 1046 });
