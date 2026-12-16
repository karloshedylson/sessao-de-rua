"use client";

import Link from "next/link";
import { ReelIcon } from "@/components/shared/icons";
import { useExplorer } from "@/features/explorer/components/explorer-provider";
import { CINEMAS } from "@/data/mock/cinemas";
import { CITIES, CITY_IDS } from "@/features/cities/config";
import { cinemaPath, cityPath } from "@/lib/routes";
import { LogoLink } from "./nav-links";

/** "2026-12-15T13:42:00Z" → "15/12 · 10:42" (horário de Brasília). Absoluto de propósito: igual no servidor e no navegador. */
function formatUpdate(iso: string): string {
  const d = new Date(iso);
  const opts = { timeZone: "America/Sao_Paulo" } as const;
  const day = d.toLocaleDateString("pt-BR", { ...opts, day: "2-digit", month: "2-digit" });
  const time = d.toLocaleTimeString("pt-BR", { ...opts, hour: "2-digit", minute: "2-digit", hour12: false });
  return `${day} · ${time}`;
}

export function SiteFooter() {
  const { state, data } = useExplorer();
  const links = CINEMAS.filter((c) => c.city === state.city);
  // Uma única data: a coleta mais recente entre os cinemas da cidade. Sem nenhuma coleta registrada, não aparece.
  const times = data.cinemas.map((c) => data.updates[c.id]).filter(Boolean).map((iso) => new Date(iso).getTime());
  const lastUpdate = times.length ? formatUpdate(new Date(Math.max(...times)).toISOString()) : null;

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <LogoLink>
            <span className="logo-mark" aria-hidden="true">
              <ReelIcon />
            </span>
            <span className="logo-txt">
              <b>Sessão de Rua</b>
            </span>
          </LogoLink>
        </div>

        <div className="foot-cols">
          <div className="foot-about">
            <p>
              Um guia para quem prefere a sala da esquina. Cinemas independentes reunidos num só lugar, com a
              programação lida dos sites oficiais.
            </p>
            <p>O Sessão de Rua não vende ingressos: a compra acontece no site do cinema.</p>
          </div>

          <nav aria-label="Páginas">
            <h2>Navegar</h2>
            <ul>
              <li>
                <Link href="/#cartaz">Filmes</Link>
              </li>
              <li>
                <Link href="/#mapa">Cinemas</Link>
              </li>
              <li>
                <Link href="/sessoes">Sessões</Link>
              </li>
              <li>
                <Link href="/cinemas">Todos os cinemas</Link>
              </li>
              {CITY_IDS.map((id) => (
                <li key={id}>
                  <Link href={cityPath(id)}>{CITIES[id].name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Cinemas">
            <h2>Cinemas</h2>
            <ul>
              {links.map((c) => (
                <li key={c.id}>
                  <Link href={cinemaPath(c.id)}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="foot-data">
            <h2>Dados e imagens</h2>
            <p>Cartazes, sinopses e notas: TMDB. Mapa: OpenStreetMap e Protomaps.</p>
            <p className="foot-tmdb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/tmdb.svg" alt="TMDB" loading="lazy" decoding="async" />
              <span>Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.</span>
            </p>
          </div>

          {lastUpdate && (
            <div>
              <h2>Última atualização</h2>
              <p className="foot-updated">{lastUpdate}</p>
            </div>
          )}
        </div>

        <p className="foot-copy">© 2026 Sessão de Rua</p>
      </div>
    </footer>
  );
}
