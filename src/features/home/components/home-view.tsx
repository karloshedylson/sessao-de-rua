import { DayBar } from "@/components/layout/day-bar";
import { Hero } from "@/features/hero/components/hero";
import { MapSection } from "@/features/map/components/map-section";
import { PosterWall } from "@/features/poster-wall/components/poster-wall";
import { UpNext } from "@/features/up-next/components/up-next";

/** Composição do início, igual no `/` e nas páginas de cidade (a cidade vem do endereço). */
export function HomeView({ children }: { children?: React.ReactNode }) {
  return (
    <main id="conteudo">
      <Hero />
      <DayBar />
      <UpNext />
      <MapSection />
      <PosterWall />
      {children}
    </main>
  );
}
