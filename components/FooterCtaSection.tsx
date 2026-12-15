import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, WHATSAPP_LINKS } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { RevoarWatermark } from "./RevoarWatermark";

export function FooterCtaSection() {
  return (
    <footer
      id="contato"
      className="bg-forest-diagonal relative overflow-hidden pb-16 text-ivory lg:pb-0"
    >
      <RevoarWatermark className="absolute -right-14 -bottom-12 h-96 w-96 opacity-[0.07]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 rounded-3xl border border-champagne/30 bg-ivory/[0.04] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Próximo passo
              </p>
              <h2 className="mt-4 font-display text-3xl leading-[1.12] font-semibold tracking-[-0.02em] text-ivory sm:text-4xl lg:text-5xl">
                Pronto para ter uma contabilidade que{" "}
                <span className="font-editorial-italic font-normal text-champagne-light">
                  anda junto
                </span>{" "}
                com a sua empresa?
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <a
                href={WHATSAPP_LINKS.geral}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-champagne-gradient inline-flex items-center gap-3 rounded-xl px-7 py-4 text-sm font-bold text-forest transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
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
                className="text-sm text-ivory/75 underline decoration-champagne/35 underline-offset-4 transition-colors hover:text-ivory"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 pt-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/images/logo-revoar-light.png"
              alt="Contabilidade Revoar"
              width={170}
              height={58}
              className="h-11 w-auto"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/75">
              Contabilidade consultiva, presencial e personalizada no Litoral
              Catarinense desde {SITE_CONFIG.foundedYear}.
            </p>
            <p className="mt-4 text-xs tracking-wide text-ivory/55 tabular-nums">
              CNPJ {SITE_CONFIG.cnpj}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
              Navegação
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li>
                <Link href="/servicos" className="hover:text-ivory">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/#como-funciona" className="hover:text-ivory">
                  Como funciona
                </Link>
              </li>
              <li>
                <Link href="/#sobre" className="hover:text-ivory">
                  Sobre a Revoar
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.niboUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Acessar Espaço do Empresário no aplicativo próprio"
                  className="hover:text-ivory"
                >
                  Espaço do Empresário (App)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
              Contato e redes
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="tabular-nums hover:text-ivory"
                >
                  WhatsApp: {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.secondaryPhoneHref}
                  className="tabular-nums hover:text-ivory"
                >
                  Telefone: {SITE_CONFIG.secondaryPhoneDisplay}
                </a>
              </li>
              <li className="flex flex-wrap gap-x-4 gap-y-2 pt-2 text-xs text-ivory/70">
                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  Instagram {SITE_CONFIG.social.instagram.label}
                </a>
                <a
                  href={SITE_CONFIG.social.instagramPersonal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  Instagram {SITE_CONFIG.social.instagramPersonal.label}
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div aria-hidden="true" className="hairline-champagne mt-14" />

        <div className="flex flex-col justify-between gap-2 pt-6 text-xs text-ivory/55 sm:flex-row">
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
