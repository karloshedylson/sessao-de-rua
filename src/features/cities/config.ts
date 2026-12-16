import type { CityId } from "@/types";

export type Bounds = [[west: number, south: number], [east: number, north: number]];

export type CityConfig = {
  id: CityId;
  /** Trecho do endereço da página da cidade (`/sao-paulo`). */
  slug: string;
  /** Nome para títulos e buscas ("São Paulo"). */
  name: string;
  /** Com preposição, para frases: "em São Paulo", "no Recife". */
  at: string;
  /** Enquadramento inicial do mapa. */
  bounds: Bounds;
  /** Limite de navegação: a área coberta pelo arquivo de tiles ([oeste, sul, leste, norte]). */
  maxBounds: [number, number, number, number];
  /** Arquivo PMTiles da cidade (em `public/`). */
  tiles: string;
  /** Se a cidade tem metrô (estações próximas aparecem na ficha de cada cinema). */
  hasMetro: boolean;
  /** Se o mapa desenha as linhas e estações de metrô e oferece os roteiros sugeridos. */
  showTransit: boolean;
  /** Bairros com cinema, na ordem do filtro. */
  bairros: string[];
  mapAriaLabel: string;
};

export const CITIES: Record<CityId, CityConfig> = {
  sp: {
    id: "sp",
    slug: "sao-paulo",
    name: "São Paulo",
    at: "em São Paulo",
    bounds: [
      [-46.7, -23.58],
      [-46.626, -23.527],
    ],
    maxBounds: [-46.74, -23.61, -46.6, -23.5],
    tiles: "/tiles/sp-centro.pmtiles",
    hasMetro: true,
    showTransit: false, // teste: mapa sem as linhas de metrô e sem os roteiros (volte para true para reativar)
    bairros: ["Bela Vista", "Cerqueira César", "Consolação", "Paraíso", "Perdizes", "Pinheiros", "República"],
    mapAriaLabel:
      "Mapa do centro expandido de São Paulo com os cinemas de rua, as linhas de metrô e os caminhos a pé entre as salas",
  },
  recife: {
    id: "recife",
    slug: "recife",
    name: "Recife",
    at: "no Recife",
    bounds: [
      [-34.965, -8.072],
      [-34.862, -8.016],
    ],
    maxBounds: [-34.99, -8.1, -34.84, -7.99],
    tiles: "/tiles/recife-centro.pmtiles",
    hasMetro: false,
    showTransit: false,
    bairros: ["Apipucos", "Boa Vista", "Casa Forte", "Cidade Universitária", "Derby", "Recife"],
    mapAriaLabel: "Mapa do Recife com os cinemas de rua e salas de cinema públicas",
  },
  rj: {
    id: "rj",
    slug: "rio-de-janeiro",
    name: "Rio de Janeiro",
    at: "no Rio de Janeiro",
    // Do Méier (norte) a Botafogo e ao Centro; a Gávea fica dentro do recorte.
    bounds: [
      [-43.3, -22.96],
      [-43.165, -22.895],
    ],
    // Folga a oeste: a lista de cinemas cobre o lado esquerdo do mapa, e o enquadramento precisa de espaço para deslocar os pinos.
    maxBounds: [-43.5, -23.0, -43.12, -22.86],
    tiles: "/tiles/rj-centro.pmtiles",
    hasMetro: false,
    showTransit: false,
    bairros: ["Botafogo", "Catete", "Centro", "Laranjeiras", "Méier", "Santa Teresa"],
    mapAriaLabel: "Mapa do Rio de Janeiro com os cinemas de rua",
  },
};

export const CITY_IDS = Object.keys(CITIES) as CityId[];
export const DEFAULT_CITY: CityId = "sp";

export function isCityId(value: string | null | undefined): value is CityId {
  return !!value && value in CITIES;
}
