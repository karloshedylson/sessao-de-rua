/**
 * Endereço público do site, usado em links absolutos (prévias de compartilhamento, sitemap, dados estruturados).
 * Vem de `NEXT_PUBLIC_SITE_URL`; sem ela, do domínio de produção que a Vercel informa no build; em desenvolvimento,
 * do endereço local.
 */
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? fromVercel ?? "http://localhost:3000").replace(/\/$/, "");

export const SITE_NAME = "Sessão de Rua";
export const SITE_DESCRIPTION =
  "Programação dos cinemas de rua de São Paulo e do Recife num só lugar: mapa, filmes em cartaz e horários de cada sala.";
