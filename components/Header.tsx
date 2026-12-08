"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SITE_CONFIG, WHATSAPP_LINKS } from "@/lib/site-data";

const NAV_LINKS = [
  { label: "Serviços", href: "/servicos" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Avaliações", href: "/#avaliacoes" },
  { label: "Contato", href: "/#contato" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            aria-label="Contabilidade Revoar, página inicial"
            className="flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-revoar-green"
          >
            <Image
              src="/images/logo-revoar-dark.png"
              alt="Contabilidade Revoar"
              width={160}
              height={54}
              priority
              className="h-10 w-auto sm:h-11"
            />
          </Link>

          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden border-l border-hairline pl-6 text-xs font-medium tracking-wide text-ink-muted tabular-nums transition-colors hover:text-revoar-green xl:inline-block"
          >
            {SITE_CONFIG.phoneDisplay}
          </a>
        </div>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-1 text-sm font-medium text-ink transition-colors hover:text-revoar-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-revoar-green"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE_CONFIG.niboUrl}
            title={
              SITE_CONFIG.niboUrlIsPlaceholder
                ? "[INSERIR URL DO ESPAÇO DO EMPRESÁRIO NO NIBO]"
                : "Acessar Espaço do Empresário no Nibo"
            }
            className="rounded-xl border border-hairline bg-linen/50 px-4 py-2.5 text-xs font-semibold tracking-wide text-ink transition-colors hover:border-revoar-green hover:bg-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-revoar-green"
          >
            Espaço do Empresário
          </a>
          <a
            href={WHATSAPP_LINKS.geral}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-revoar-green px-5 py-2.5 text-xs font-semibold tracking-wide text-paper transition-colors hover:bg-revoar-green-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Fale com seu contador
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={WHATSAPP_LINKS.geral}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-revoar-green px-3.5 py-2 text-xs font-semibold text-paper transition-colors hover:bg-revoar-green-hover"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-hairline text-ink transition-colors hover:bg-linen"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  d="M4 4L14 14M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              ) : (
                <path
                  d="M2.5 5.5H15.5M2.5 9H15.5M2.5 12.5H15.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-hairline bg-paper px-5 py-6 lg:hidden"
        >
          <nav aria-label="Menu móvel" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border border-hairline/70 px-4 py-3 text-base font-medium text-ink transition-colors hover:bg-linen"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE_CONFIG.niboUrl}
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-xl border border-hairline bg-linen/60 px-4 py-3 text-center text-sm font-semibold text-ink"
            >
              Espaço do Empresário (Nibo)
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="pt-2 text-sm font-medium text-ink-muted tabular-nums"
            >
              Telefone: {SITE_CONFIG.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
