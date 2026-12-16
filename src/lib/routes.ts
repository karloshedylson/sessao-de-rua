import { CINEMAS } from "@/data/mock/cinemas";
import { CITIES, CITY_IDS } from "@/features/cities/config";
import type { CityId } from "@/types";

/** Endereços do site: início (`/`), sessões (`/sessoes`), uma página por cidade e uma por cinema. */
export const cityPath = (id: CityId) => `/${CITIES[id].slug}`;
export const cinemaPath = (id: string) => `/cinemas/${id}`;

/** Cidade a que uma página pertence (página da cidade ou de um cinema); `null` nas demais. */
export function cityFromPath(pathname: string): CityId | null {
  const [a, b, ...rest] = pathname.split("/").filter(Boolean);
  if (a && !b) return CITY_IDS.find((id) => CITIES[id].slug === a) ?? null;
  if (a === "cinemas" && b && !rest.length) return CINEMAS.find((c) => c.id === b)?.city ?? null;
  return null;
}

/** Páginas com as seções do início (cartaz, mapa): o início e as páginas de cidade. */
export function isHomePath(pathname: string): boolean {
  return pathname === "/" || (cityFromPath(pathname) !== null && !pathname.startsWith("/cinemas/"));
}

/** Para onde levam os atalhos "Filmes" e "Cinemas": a página da cidade quando se está numa; senão, o início. */
export function homeBase(pathname: string): string {
  const city = cityFromPath(pathname);
  return city ? cityPath(city) : "/";
}
