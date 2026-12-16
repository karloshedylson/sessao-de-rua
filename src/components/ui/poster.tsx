import { scoreOf } from "@/features/film-detail/lib/info";
import type { Film } from "@/types";

type Props = { film: Film; size?: "md" | "sm" };

/** Categoria principal do filme: "Ficção-científica, Drama, Ação" → "Ficção-científica". */
export function primaryGenre(film: Film): string | null {
  const first = film.genre?.split(",")[0]?.trim();
  return first || null;
}

/**
 * Cartaz do filme, com as informações curtas dentro da capa: a nota (canto superior direito), a categoria e a
 * classificação indicativa (embaixo). O resto fica na legenda, abaixo. Sem imagem, vira um cartaz tipográfico:
 * categoria e título em tipografia de cartaz sobre papel. A versão pequena (`sm`) é só a imagem.
 */
export function Poster({ film, size = "md" }: Props) {
  const sm = size === "sm";
  const genre = primaryGenre(film);
  const score = sm ? null : scoreOf(film);
  const badges = (withGenre: boolean) =>
    sm ? null : (
      <>
        {score && (
          <span className="p-score" title={score.label}>
            ★ {score.text}
          </span>
        )}
        {((withGenre && genre) || film.rating) && (
          <span className="p-foot">
            {withGenre && genre ? <span className="p-genre">{genre}</span> : <span />}
            <Rating rating={film.rating} />
          </span>
        )}
      </>
    );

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
        {badges(true)}
      </div>
    );
  }
  return (
    <div
      className={`poster tp${sm ? " sm" : ""}`}
      role={sm ? undefined : "img"}
      aria-label={sm ? undefined : `Cartaz de ${film.title}`}
      aria-hidden={sm ? true : undefined}
    >
      <span className="tp-k">{genre ?? "Filme"}</span>
      <span className="tp-t">{film.title}</span>
      {badges(false)}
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
