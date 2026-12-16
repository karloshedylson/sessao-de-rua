"use client";

import type { SVGProps } from "react";
import type { MapViewport } from "../hooks/use-map-viewport";

function Glyph(props: SVGProps<SVGSVGElement>) {
  return <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" {...props} />;
}

export function MapControls({ viewport }: { viewport: MapViewport }) {
  return (
    <div className="mapctl">
      <button type="button" onClick={viewport.zoomIn} aria-label="Aproximar" disabled={viewport.atMaxZoom}>
        <Glyph>
          <path d="M12 5v14M5 12h14" />
        </Glyph>
      </button>
      <button type="button" onClick={viewport.zoomOut} aria-label="Afastar" disabled={viewport.isFull}>
        <Glyph>
          <path d="M5 12h14" />
        </Glyph>
      </button>
      <button type="button" onClick={viewport.reset} aria-label="Ver o mapa inteiro" disabled={viewport.isFull}>
        <Glyph>
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </Glyph>
      </button>
    </div>
  );
}
