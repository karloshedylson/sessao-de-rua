import type { Metadata } from "next";
import { DayBar } from "@/components/layout/day-bar";
import { SessionsSection } from "@/features/sessions/components/sessions-section";

const TITLE = "Sessões";
const DESCRIPTION = "Horários de todos os cinemas de rua, por dia: filtre por filme, bairro, horário e idioma.";

export const metadata: Metadata = {
  title: TITLE, // vira "Sessões - Sessão de Rua" pelo modelo do layout
  description: DESCRIPTION,
  alternates: { canonical: "/sessoes" }, // os filtros (?cidade, ?dia, ?filme) não geram páginas separadas
  openGraph: { title: `${TITLE} - Sessão de Rua`, description: DESCRIPTION, siteName: "Sessão de Rua", locale: "pt_BR", type: "website", url: "/sessoes" },
};

export default function SessionsPage() {
  return (
    <main id="conteudo">
      <DayBar />
      <SessionsSection />
    </main>
  );
}
