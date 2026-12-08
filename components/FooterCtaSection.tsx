import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, WHATSAPP_LINKS } from "@/lib/site-data";

export function FooterCtaSection() {
  return (
    <footer id="contato" className="bg-ink pb-16 text-paper lg:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-10 rounded-3xl border border-paper/15 bg-paper/[0.04] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-gold">
              Próximo passo
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-paper sm:text-4xl lg:text-5xl">
              Pronto para ter uma contabilidade que anda junto com a sua
              empresa?
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <a
              href={WHATSAPP_LINKS.geral}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-revoar-gold to-revoar-amber px-7 py-4 text-sm font-bold text-ink transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
            >
              <span>Falar com seu contador</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-sm text-paper/75 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-paper"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 pt-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/images/logo-revoar-light.png"
              alt="Contabilidade Revoar"
              width={170}
              height={58}
              className="h-11 w-auto"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/70">
              Contabilidade consultiva, presencial e personalizada no Litoral
              Catarinense desde {SITE_CONFIG.foundedYear}.
            </p>
            <p className="mt-4 text-xs tracking-wide text-paper/55 tabular-nums">
              CNPJ {SITE_CONFIG.cnpj}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-gold">
              Navegação
            </p>
            <ul className="mt-4 space-y-3 text-sm text-paper/80">
              <li>
                <Link href="/servicos" className="hover:text-paper">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/#como-funciona" className="hover:text-paper">
                  Como funciona
                </Link>
              </li>
              <li>
                <Link href="/#sobre" className="hover:text-paper">
                  Sobre a Revoar
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.niboUrl}
                  title={
                    SITE_CONFIG.niboUrlIsPlaceholder
                      ? "[INSERIR URL DO ESPAÇO DO EMPRESÁRIO NO NIBO]"
                      : "Espaço do Empresário"
                  }
                  className="hover:text-paper"
                >
                  Espaço do Empresário (Nibo)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-gold">
              Contato e redes
            </p>
            <ul className="mt-4 space-y-3 text-sm text-paper/80">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="tabular-nums hover:text-paper"
                >
                  WhatsApp e telefone: {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-paper"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex flex-wrap gap-x-4 gap-y-2 pt-2 text-xs text-paper/65">
                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  Instagram {SITE_CONFIG.social.instagram.label}
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-paper/15 pt-6 text-xs text-paper/50 sm:flex-row">
          <span>
            {SITE_CONFIG.name} · {SITE_CONFIG.regionSummary}
          </span>
          <span>
            Copyright {new Date().getFullYear()} Contabilidade Revoar. Todos os
            direitos reservados.
          </span>
        </div>
      </div>
    </footer>
  );
}
