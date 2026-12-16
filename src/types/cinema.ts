/** Cidades atendidas pelo site. A configuração de cada uma fica em `features/cities/config.ts`. */
export type CityId = "sp" | "recife" | "rj";

export type Cinema = {
  id: string;
  /** Cidade em que o cinema fica. */
  city: CityId;
  /** Nome completo, usado em títulos e rótulos de acessibilidade. */
  name: string;
  /** Nome curto, usado em pinos e listas compactas. */
  short: string;
  bairro: string;
  addr: string;
  lat: number;
  lng: number;
  /** Classificação editorial exibida na etiqueta vermelha. */
  tag: string; // vazio = sem etiqueta
  /** Preço da inteira em reais (0 = gratuito). Não é exibido hoje. */
  fullPrice: number;
  /** Lado preferido do rótulo do pino no mapa (1 = direita, -1 = esquerda); se colidir, o mapa escolhe outro lado. */
  labelSide: 1 | -1;
  /** Site oficial do cinema (ou Instagram, quando não há site), destino do clique numa sessão. `null` = não mapeado. */
  website: string | null;
  /**
   * Sala de rua com grade majoritariamente comercial (blockbusters). Aparece no mapa, nas listas e nas sessões, mas
   * os filmes que só passam nela não entram em "Filmes em cartaz" nem no destaque da página inicial.
   */
  mainstream?: boolean;
};
