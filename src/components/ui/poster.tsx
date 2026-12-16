import type { Film } from "@/types";

type Props = { film: Film; size?: "md" | "sm" };

/** Categoria principal do filme: "Ficção-científica, Drama, Ação" → "Ficção-científica". */
export function primaryGenre(film: Film): string | null {
  const first = film.genre?.split(",")[0]?.trim();
  return first || null;
}

/**
 * Cartaz do filme: só a imagem, sem etiquetas por cima (categoria, duração, classificação e nota ficam na legenda,
 * abaixo). Sem imagem, vira um cartaz tipográfico: título e categoria em tipografia de cartaz sobre papel.
 */
export function Poster({ film, size = "md" }: Props) {
  const sm = size === "sm";
  if (film.posterUrl) {
    return (
      <div className={`poster${sm ? " sm" : ""}`}>
        {/* Imagem de terceiros (cada cinema hospeda a sua); sem otimização do Next de propósito. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="poster-img"
          src={film.posterUrl}
          alt={sm ? "" : `Cartaz de ${film.title}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }
  const genre = primaryGenre(film);
  return (
    <div className={`poster tp${sm ? " sm" : ""}`} role={sm ? undefined : "img"} aria-label={sm ? undefined : `Cartaz de ${film.title}`} aria-hidden={sm ? true : undefined}>
      <span className="tp-k">{genre ?? "Filme"}</span>
      <span className="tp-t">{film.title}</span>
    </div>
  );
}

export function Rating({ rating }: { rating: Film["rating"] }) {
  if (!rating) return null;
  return (
    <span
      className={`rating r-${rating}`}
      title={rating === "L" ? "Livre para todos os públicos" : `Não recomendado para menores de ${rating} anos`}
    >
      {rating}
    </span>
  );
}
