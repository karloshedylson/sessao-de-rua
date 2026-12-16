"use client";

import Link from "next/link";
import { ReelIcon } from "@/components/shared/icons";
import { CINEMAS } from "@/data/mock/cinemas";
import { useExplorer } from "@/features/explorer/components/explorer-provider";
import type { CityId } from "@/types";
import { LogoLink } from "./nav-links";

type Partner = {
  name: string;
  /** Id do cinema em `data/mock/cinemas.ts`, de onde vem o link do site. */
  cinemaId: string;
};

/** Cada nome leva ao site (ou Instagram) oficial. O Circuito Spcine reúne Olido e CCSP; a Fundação, as três salas. */
const PARTNERS: Record<CityId, Partner[]> = {
  sp: [
    { name: "Cine Belas Artes", cinemaId: "belas" },
    { name: "Espaço Petrobras de Cinema", cinemaId: "augusta" },
    { name: "Reserva Cultural", cinemaId: "reserva" },
    { name: "CineSala", cinemaId: "cinesala" },
    { name: "Cine LT3", cinemaId: "lt3" },
    { name: "Circuito Spcine", cinemaId: "olido" },
  ],
  recife: [
    { name: "Cinema São Luiz", cinemaId: "saoluiz" },
    { name: "Cinema da Fundação", cinemaId: "fundacao-derby" },
    { name: "Cineteatro do Parque", cinemaId: "teatro-parque" },
    { name: "Cine Apipucos", cinemaId: "apipucos" },
    { name: "Cine UFPE", cinemaId: "ufpe" },
  ],
};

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
  const links = PARTNERS[state.city].map((p) => ({
    ...p,
    href: CINEMAS.find((c) => c.id === p.cinemaId)?.website ?? null,
  }));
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
            </ul>
          </nav>

          <nav aria-label="Sites dos cinemas">
            <h2>Cinemas</h2>
            <ul>
              {links.map((p) => (
                <li key={p.cinemaId}>
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} (abre o site em nova aba)`}>
                      {p.name}
                    </a>
                  ) : (
                    <span>{p.name}</span>
                  )}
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
              <span>
                Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB. Parte dos cartazes e
                dos dados dos filmes vem de lá.
              </span>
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
