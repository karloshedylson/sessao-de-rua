import type { CinemaAdapter } from "../types";
import { fundacaoAdapter } from "./fundacao";
import {
  cineSantaTeresaAdapter,
  cinecariocaMeierAdapter,
  cinecariocaWilkerAdapter,
  cinesystemBotafogoAdapter,
  estacaoRioAdapter,
  kinoplexSaoLuizAdapter,
  odeonAdapter,
} from "./ingresso-api";
import { marquiseAdapter } from "./marquise";
import { planilhaAdapter } from "./planilha";
import { reservaAdapter } from "./reserva";
import { spcineAdapter } from "./spcine";
import { belasAdapter, cinesalaAdapter, lt3Adapter, petrobrasAdapter } from "./velox-portal";

/** Adaptadores disponíveis. Novos cinemas entram aqui. */
export const ADAPTERS: CinemaAdapter[] = [
  belasAdapter,
  spcineAdapter,
  petrobrasAdapter,
  lt3Adapter,
  cinesalaAdapter,
  reservaAdapter,
  marquiseAdapter,
  fundacaoAdapter,
  planilhaAdapter,
  // Rio de Janeiro (Ingresso.com)
  estacaoRioAdapter,
  cinesystemBotafogoAdapter,
  cineSantaTeresaAdapter,
  cinecariocaWilkerAdapter,
  cinecariocaMeierAdapter,
  odeonAdapter,
  kinoplexSaoLuizAdapter,
];
