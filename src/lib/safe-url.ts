/** Devolve a URL só se for http(s) válida; senão null (bloqueia `javascript:`, `data:` e vazio). */
export function httpUrlOrNull(url: string | null | undefined): string | null {
  if (!url?.trim()) return null;
  try {
    const u = new URL(url.trim());
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}
