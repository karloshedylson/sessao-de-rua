import type { LinkLevel } from "@/types";

export type { LinkLevel };

/** Uma sessão como saiu do site, já normalizada (data ISO, hora "HH:mm"). */
export type ScrapedSession = {
  cinemaId: string;
  title: string;
  /** `yyyy-mm-dd` */
  day: string;
  /** `HH:mm` */
  time: string;
  room: string | null;
  ticketUrl: string | null;
  linkLevel: LinkLevel;
  film: {
    country?: string;
    year?: number;
    minutes?: number;
    /** "L" | "10" | "12" | "14" | "16" | "18" */
    rating?: string;
    /** "nac" | "leg" */
    language?: string;
    genre?: string;
    /** URL absoluta da imagem do cartaz. */
    posterUrl?: string;
    /** Id do filme no TMDB, quando alguém o informou (vence a busca automática). */
    tmdbId?: number;
  };
};

/**
 * Resultado de um adaptador. `confirmedEmpty` diz que a página foi lida direito e realmente não tem sessões
 * (ex.: o cinema está sem programação): aí a coleta limpa as sessões futuras em vez de tratar como falha.
 * Sem essa marca, zero sessões é tratado como "o layout do site pode ter mudado" e nada é apagado.
 */
export type ScrapeResult = ScrapedSession[] & { confirmedEmpty?: boolean };

export interface CinemaAdapter {
  /** Identificador usado na linha de comando (`npm run scrape -- belas`). */
  id: string;
  /** Cinemas (ids de `data/mock/cinemas.ts`) que esse adaptador cobre. */
  cinemaIds: string[];
  /** Variáveis de ambiente necessárias. Se faltarem, a coleta agendada pula o adaptador sem contar como falha. */
  requires?: string[];
  scrape(): Promise<ScrapedSession[]>;
}
