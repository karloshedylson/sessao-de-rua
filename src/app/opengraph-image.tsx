import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = "Sessão de Rua: cinemas de rua pelo Brasil";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Prévia de compartilhamento (Google, X/Twitter, WhatsApp...): fundo escuro, título em caixa alta e o amarelo do site. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#111110",
          color: "#ecebe5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 56, height: 56, borderRadius: 56, background: "#e3262e" }} />
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase" }}>{SITE_NAME}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 900, lineHeight: 1.02, textTransform: "uppercase" }}>
          <div>O próximo filme que</div>
          <div style={{ display: "flex" }}>
            <span style={{ background: "#f6c500", color: "#111110", padding: "0 20px" }}>você vai amar</span>
          </div>
          <div>está numa sala de rua.</div>
        </div>
        <div style={{ fontSize: 30, color: "#a8a39a", textTransform: "uppercase", letterSpacing: 2 }}>Cinemas de rua pelo Brasil</div>
      </div>
    ),
    size,
  );
}
