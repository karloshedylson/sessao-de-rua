"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { FilmIcon, PinIcon, TicketIcon } from "@/components/shared/icons";
import { homeBase, isHomePath } from "@/lib/routes";
import { smoothScrollToId } from "@/lib/smooth-scroll";

/** Os três destinos do site. `anchor` = seção da página inicial; sem ele, é uma página. */
const ITEMS = [
  { href: "/#cartaz", anchor: "cartaz", label: "Filmes", icon: FilmIcon },
  { href: "/#mapa", anchor: "mapa", label: "Cinemas", icon: PinIcon },
  { href: "/sessoes", anchor: null, label: "Sessões", icon: TicketIcon },
] as const;

/** Clique simples com o botão principal (Ctrl/Cmd/clique do meio seguem o comportamento normal do link). */
const isPlainClick = (e: MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

/** Na página inicial, qual seção está no meio da tela (para marcar o item do menu). */
function useActiveSection(enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = ITEMS.flatMap((i) => (i.anchor ? [document.getElementById(i.anchor)] : [])).filter(
      (e): e is HTMLElement => !!e,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

function useGo() {
  const pathname = usePathname();
  return (anchor: string | null) => (e: MouseEvent) => {
    if (anchor && isHomePath(pathname) && isPlainClick(e)) {
      e.preventDefault();
      smoothScrollToId(anchor);
    }
  };
}

/** Menu principal do computador. Na página inicial os atalhos rolam suavemente; de outra página, levam à seção. */
export function NavLinks() {
  const pathname = usePathname();
  const active = useActiveSection(isHomePath(pathname));
  const base = homeBase(pathname);
  const go = useGo();
  return (
    <nav className="nav-links" aria-label="Principal">
      {ITEMS.map((l) => {
        const current = l.anchor ? active === l.anchor : pathname === l.href;
        return (
          <Link key={l.href} href={l.anchor ? `${base}#${l.anchor}` : l.href} aria-current={current ? "page" : undefined} onClick={go(l.anchor)}>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Barra inferior do celular: só ícones (o nome fica no rótulo de acessibilidade e na dica). */
export function TabBar() {
  const pathname = usePathname();
  const active = useActiveSection(isHomePath(pathname));
  const base = homeBase(pathname);
  const go = useGo();
  return (
    <nav className="tabbar" aria-label="Principal">
      {ITEMS.map((l) => {
        const current = l.anchor ? active === l.anchor : pathname === l.href;
        const Icon = l.icon;
        return (
          <Link key={l.href} href={l.anchor ? `${base}#${l.anchor}` : l.href} aria-label={l.label} title={l.label} aria-current={current ? "page" : undefined} onClick={go(l.anchor)}>
            <Icon />
          </Link>
        );
      })}
    </nav>
  );
}

/** Logo: volta ao início (e ao topo, com rolagem suave, se já estiver nele). */
export function LogoLink({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <Link
      className="logo"
      href={homeBase(pathname)}
      aria-label="Sessão de Rua, início"
      onClick={(e) => {
        if (isHomePath(pathname) && isPlainClick(e)) {
          e.preventDefault();
          smoothScrollToId("topo");
        }
      }}
    >
      {children}
    </Link>
  );
}
