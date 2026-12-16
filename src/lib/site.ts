/**
 * Endereço público do site, usado em links absolutos (canonical, prévias de compartilhamento, sitemap, dados
 * estruturados). `NEXT_PUBLIC_SITE_URL` pode trocá-lo; em desenvolvimento vale o endereço local.
 */
const PRODUCTION_URL = "https://www.sessaoderua.com.br";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Sessão de Rua";
export const SITE_DESCRIPTION =
  "Programação dos cinemas de rua de São Paulo e do Recife num só lugar: mapa, filmes em cartaz e horários de cada sala.";
