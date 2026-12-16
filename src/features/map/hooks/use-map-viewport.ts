"use client";

import { useCallback, useRef, useState } from "react";
import type * as maplibregl from "maplibre-gl";
import type { MapRef } from "react-map-gl/maplibre";
import type { Bounds } from "@/features/cities/config";
import type { LngLat } from "../lib/model";

export const MAX_ZOOM = 17;
const FIT_PADDING = 24;
const LIST_PANEL = 340; // lista de cinemas que flutua sobre o mapa (telas largas)

/** Borda direita (em px, no mapa de largura total) do painel de cinemas que flutua sobre ele; 0 sem painel. */
export function panelEdge(): number {
  if (typeof window === "undefined" || window.innerWidth <= 960) return 0;
  return Math.max(0, (window.innerWidth - 1280) / 2) + 32 + LIST_PANEL;
}

/**
 * Margem do enquadramento. Em telas largas a lista cobre o lado esquerdo do mapa; a margem esquerda a desconta
 * para os pinos ficarem na parte visível.
 */
export function mapPadding(base: number) {
  if (typeof window === "undefined" || window.innerWidth <= 960) return base;
  const left = Math.max(0, (window.innerWidth - 1280) / 2) + 32 + LIST_PANEL + 24;
  return { top: base, bottom: base, right: base, left: base + left - 24 };
}

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const anim = () => ({ duration: reducedMotion() ? 0 : 400 });

/**
 * Controle de zoom e enquadramento do mapa real (MapLibre). `bounds` é o enquadramento inicial da cidade
 * ativa; `focusOn` e `fitPoints` recebem posições `[lng, lat]`.
 */
export function useMapViewport(bounds: Bounds) {
  const mapRef = useRef<MapRef | null>(null);
  const fullZoom = useRef<number | null>(null);
  const [flags, setFlags] = useState({ isFull: true, atMaxZoom: false });

  /** Recalcula `isFull`/`atMaxZoom`; só re-renderiza quando algum valor muda. */
  const sync = useCallback(() => {
    const m = mapRef.current;
    if (!m || fullZoom.current === null) return;
    const z = m.getZoom();
    const next = { isFull: z <= fullZoom.current + 0.05, atMaxZoom: z >= MAX_ZOOM - 0.05 };
    setFlags((prev) => (prev.isFull === next.isFull && prev.atMaxZoom === next.atMaxZoom ? prev : next));
  }, []);

  /**
   * Enquadra a cidade e fixa o zoom do "mapa inteiro". Só vale com o mapa visível (com tamanho): criado numa área
   * escondida ou ainda sem medida, o enquadramento inicial sai errado e os pinos ficam fora da tela. Por isso é
   * chamado ao carregar e a cada mudança de tamanho, e só age enquanto ainda não conseguiu enquadrar.
   */
  const fitted = useRef(false);
  const ensureFit = useCallback(
    (m: maplibregl.Map) => {
      if (fitted.current) return;
      const el = m.getContainer();
      if (el.clientWidth < 50 || el.clientHeight < 50) return;
      // Marcado antes de mexer na câmera: fitBounds dispara eventos do mapa que chamariam esta função de novo.
      fitted.current = true;
      m.fitBounds(bounds, { padding: mapPadding(FIT_PADDING), duration: 0 });
      fullZoom.current = m.getZoom();
      m.setMinZoom(Math.max(8, fullZoom.current - 0.3));
      sync();
    },
    [bounds, sync],
  );

  const reset = useCallback(() => {
    mapRef.current?.fitBounds(bounds, { padding: mapPadding(FIT_PADDING), ...anim() });
  }, [bounds]);

  const focusOn = useCallback(([lng, lat]: LngLat) => {
    const m = mapRef.current;
    if (!m) return;
    const min = (fullZoom.current ?? 12) + 1.6;
    m.easeTo({ center: [lng, lat], zoom: Math.max(m.getZoom(), min), padding: mapPadding(0), ...anim() });
  }, []);

  const fitPoints = useCallback((pts: LngLat[]) => {
    const m = mapRef.current;
    if (!m || !pts.length) return;
    const lngs = pts.map((p) => p[0]);
    const lats = pts.map((p) => p[1]);
    m.fitBounds(
      [
        [Math.min(...lngs), Math.min(...lats)],
        [Math.max(...lngs), Math.max(...lats)],
      ],
      { padding: mapPadding(70), maxZoom: 16, ...anim() },
    );
  }, []);

  /** Callback de `ref` do componente do mapa: guarda a instância para os controles. */
  const attachMap = useCallback((instance: MapRef | null) => {
    mapRef.current = instance;
  }, []);

  return {
    attachMap,
    ensureFit,
    onMove: sync,
    isFull: flags.isFull,
    atMaxZoom: flags.atMaxZoom,
    zoomIn: () => mapRef.current?.zoomIn(anim()),
    zoomOut: () => mapRef.current?.zoomOut(anim()),
    reset,
    focusOn,
    fitPoints,
  };
}

export type MapViewport = ReturnType<typeof useMapViewport>;
