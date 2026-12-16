export type Rating = "L" | "10" | "12" | "14" | "16" | "18";
export type FilmLanguage = "nac" | "leg";
export type PosterMotif = "sun" | "bars" | "rings" | "grid";

export type Film = {
  id: string;
  title: string;
  /** Campos que dependem do site de origem: `null` quando a fonte não informa. */
  country: string | null;
  year: number | null;
  minutes: number | null;
  rating: Rating | null;
  /** `nac` = nacional, `leg` = legendado. */
  language: FilmLanguage;
  genre: string | null;
  /** Cartaz ilustrado, usado quando não há imagem real. */
  poster: { bg: string; fg: string; motif: PosterMotif };
  /** Imagem real do cartaz, quando o cinema de origem a publica. */
  posterUrl?: string | null;
  /** Imagem horizontal de cena (TMDB), para os destaques; sem ela o destaque usa o cartaz. */
  backdropUrl?: string | null;
  /** Dados do TMDB (opcionais: só existem quando o filme foi identificado lá). */
  synopsis?: string | null;
  director?: string | null;
  /** Nota média dos usuários do TMDB (0–10) e número de votos. */
  tmdbScore?: number | null;
  tmdbVotes?: number | null;
};
