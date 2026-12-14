import Link from "next/link";
import { SITE_CONFIG, WHATSAPP_LINKS } from "@/lib/site-data";
import { QuickContactWidget } from "./QuickContactWidget";

const HERO_INDICATORS = [
  {
    value: String(SITE_CONFIG.foundedYear),
    description: "escritório fundado no Litoral Catarinense",
  },
  {
    value: `${SITE_CONFIG.googleRating} / 5`,
    description: `${SITE_CONFIG.googleReviewCount} avaliações reais no Google`,
  },
  {
    value: "Presencial",
    description: "atendimento de Itajaí a Florianópolis",
  },
  {
    value: "Nibo",
    description: "Espaço do Empresário integrado à rotina",
  },
] as const;

export function HeroSection() {
  return (
    <section className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-14 lg:px-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-xl border border-champagne/60 bg-ivory px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-old-gold">
              <span>
                {SITE_CONFIG.googleRating} no Google (
                {SITE_CONFIG.googleReviewCount} avaliações)
              </span>
              <span aria-hidden="true" className="text-champagne">
                ·
              </span>
              <span className="text-revoar-green">Litoral Catarinense</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.5rem]">
              Contabilidade consultiva que atua{" "}
              <span className="font-editorial-italic font-normal text-revoar-green">
                dentro da sua empresa.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Atendimento presencial de Itajaí a Florianópolis para quem quer
              lucrar mais e deixar a burocracia de lado.
            </p>

            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
              <a
                href={WHATSAPP_LINKS.geral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-revoar-green px-7 py-4 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span>Falar com seu contador</span>
                <svg
                  width="16"
                  height="16"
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

              <Link
                href="/servicos"
                className="bg-ivory-veil rounded-xl border border-hairline px-5 py-4 text-sm font-medium text-ink transition-colors hover:border-champagne hover:text-revoar-green"
              >
                Conhecer as frentes de atuação
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuickContactWidget />
          </div>
        </div>

        {/* Indicadores no padrão do manual: filete champanhe acima, número DM Serif Display, descrição em IBM Plex */}
        <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
          {HERO_INDICATORS.map((item) => (
            <div key={item.value} className="pt-1">
              <div
                aria-hidden="true"
                className="mb-3.5 h-0.5 w-14 rounded-sm bg-champagne"
              />
              <p className="font-num text-2xl text-revoar-green tabular-nums sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
