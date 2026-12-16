const NUMBERS: Record<string, string> = {
  "1": "um",
  "2": "dois",
  "3": "tres",
  "4": "quatro",
  "5": "cinco",
  "6": "seis",
  "7": "sete",
  "8": "oito",
  "9": "nove",
};
const STOPWORDS = new Set(["a", "o", "as", "os", "um", "uma", "de", "da", "do", "das", "dos", "em", "no", "na", "e"]);

/**
 * Chave para reconhecer o mesmo filme escrito de jeitos diferentes por cinemas diferentes: sem acento nem
 * pontuação, sem "pré-estreia", sem artigos e preposições, e com número igual ao número por extenso.
 * "Duna - Parte 3" = "Duna - Parte Três"; "O Covarde" = "Pré-estreia: Covarde"; "Behemoth: Uma Vida Composta
 * de Peças" = "Behemoth! Uma Vida Composta em Peças". Devolve "" quando sobra pouco para comparar com segurança.
 */
export function filmMergeKey(title: string): string {
  const words = title
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/^pre[- ]?estreia\s*[:\-–]?\s*/, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .map((w) => NUMBERS[w] ?? w)
    .filter((w) => w && !STOPWORDS.has(w));
  const key = words.join(" ");
  return key.length >= 5 ? key : "";
}
