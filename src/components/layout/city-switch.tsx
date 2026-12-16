"use client";

import { ChevronDownIcon, PinIcon } from "@/components/shared/icons";
import { CITIES, CITY_IDS, isCityId } from "@/features/cities/config";
import { useExplorer } from "@/features/explorer/components/explorer-provider";

/**
 * Seletor de cidade do cabeçalho, em pílula (pino, nome, seta). É um <select> de verdade: cresce para qualquer
 * número de cidades e, no celular, abre o seletor nativo. A escolha vale para o site todo e fica guardada para a
 * próxima visita.
 */
export function CitySwitch() {
  const { state, setCity } = useExplorer();
  return (
    <label className="city-select">
      <span className="sr-only">Cidade</span>
      <PinIcon className="ic city-pin" />
      <select
        value={state.city}
        onChange={(e) => {
          if (isCityId(e.target.value)) setCity(e.target.value);
        }}
      >
        {CITY_IDS.map((id) => (
          <option key={id} value={id}>
            {CITIES[id].name}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="ic city-chev" />
    </label>
  );
}
