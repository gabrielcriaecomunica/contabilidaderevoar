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
    <header className="sticky top-0 z-40 bg-forest">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label="Contabilidade Revoar, página inicial"
          className="flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
        >
          <Image
            src="/images/logo-revoar-light.png"
            alt="Contabilidade Revoar"
            width={160}
            height={54}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-1 text-sm font-medium text-ivory/85 transition-colors hover:text-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE_CONFIG.niboUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Acessar Espaço do Empresário no aplicativo próprio"
            className="rounded-xl border border-champagne/55 bg-ivory/[0.06] px-4 py-2.5 text-xs font-semibold tracking-wide text-champagne-light transition-colors hover:border-champagne hover:bg-ivory/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
          >
            Espaço do Empresário
          </a>
          <a
            href={WHATSAPP_LINKS.geral}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-champagne-gradient rounded-xl px-5 py-2.5 text-xs font-bold tracking-wide text-forest transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
          >
            Fale com seu contador
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={WHATSAPP_LINKS.geral}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-champagne-gradient rounded-xl px-3.5 py-2 text-xs font-bold text-forest transition-opacity hover:opacity-95"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-ivory/25 text-ivory transition-colors hover:bg-ivory/10"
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

      <div aria-hidden="true" className="hairline-champagne" />

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-b border-champagne/25 bg-forest px-5 py-6 lg:hidden"
        >
          <nav aria-label="Menu móvel" className="flex flex-col gap-2.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border border-ivory/15 bg-ivory/[0.04] px-4 py-3 text-base font-medium text-ivory transition-colors hover:bg-ivory/10"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE_CONFIG.niboUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-xl border border-champagne/60 bg-ivory/[0.06] px-4 py-3 text-center text-sm font-semibold text-champagne-light"
            >
              Espaço do Empresário (App)
            </a>
            <div className="flex flex-col gap-1 pt-2 text-sm font-medium text-ivory/75 tabular-nums">
              <a href={SITE_CONFIG.phoneHref} className="hover:text-ivory">
                WhatsApp: {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={SITE_CONFIG.secondaryPhoneHref}
                className="hover:text-ivory"
              >
                Telefone: {SITE_CONFIG.secondaryPhoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
