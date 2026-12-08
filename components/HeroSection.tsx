import Link from "next/link";
import { SITE_CONFIG, WHATSAPP_LINKS } from "@/lib/site-data";
import { QuickContactWidget } from "./QuickContactWidget";

const HERO_CREDENTIALS = [
  { label: "Fundada em", value: String(SITE_CONFIG.foundedYear) },
  {
    label: "Avaliação no Google",
    value: `${SITE_CONFIG.googleRating} (${SITE_CONFIG.googleReviewCount})`,
  },
  { label: "Atuação presencial", value: "Litoral Catarinense" },
  { label: "Sistema do cliente", value: "Nibo" },
] as const;

export function HeroSection() {
  return (
    <section className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-14 lg:px-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-xl border border-revoar-gold/50 bg-revoar-gold-soft px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-revoar-green">
              <span>
                {SITE_CONFIG.googleRating} no Google (
                {SITE_CONFIG.googleReviewCount} avaliações)
              </span>
              <span aria-hidden="true" className="text-revoar-amber">
                ·
              </span>
              <span>Litoral Catarinense</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.55rem]">
              Contabilidade consultiva que atua dentro da sua empresa.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Atendimento presencial de Itajaí a Florianópolis para quem quer
              lucrar mais e deixar a burocracia de lado.
            </p>

            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={WHATSAPP_LINKS.geral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-revoar-green px-7 py-4 text-sm font-bold tracking-wide text-paper transition-colors hover:bg-revoar-green-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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
                className="rounded-xl border border-hairline bg-linen/50 px-5 py-4 text-sm font-semibold text-ink transition-colors hover:border-revoar-green hover:bg-linen"
              >
                Conhecer as frentes de atuação
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuickContactWidget />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {HERO_CREDENTIALS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-hairline bg-linen/50 px-5 py-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-revoar-green">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-ink tabular-nums sm:text-xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
