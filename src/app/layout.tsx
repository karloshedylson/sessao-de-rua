import type { Metadata, Viewport } from "next";
import { Anton, Archivo, IBM_Plex_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// Archivo variável com eixo de largura: títulos em largura expandida (font-stretch), texto em largura normal.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
// Serifa itálica para textos de apoio e sinopses; mono para horários e dados.
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
// Anton: fonte original do logotipo.
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const TITLE = "Sessão de Rua - buscando filmes em cinemas de rua do Brasil";
const DESCRIPTION =
  "Programação dos cinemas de rua de São Paulo e do Recife num só lugar: mapa, filmes em cartaz e horários de cada sala.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, locale: "pt_BR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#111110" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${anton.variable} ${archivo.variable} ${newsreader.variable} ${plexMono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
