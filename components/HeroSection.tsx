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
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12 lg:px-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <div className="mb-7 inline-flex items-center gap-3 border-b border-revoar-gold pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green">
              <span>Avaliação 5 estrelas no Google</span>
              <span aria-hidden="true" className="text-ink-muted">
                /
              </span>
              <span className="text-ink-muted">Litoral Catarinense</span>
            </div>

            <h1 className="font-serif text-4xl leading-[1.06] font-normal tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.75rem]">
              Contabilidade consultiva que atua dentro da sua empresa.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Atendimento presencial de Itajaí a Florianópolis para quem quer
              lucrar mais e deixar a burocracia de lado.
            </p>

            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
              <a
                href={WHATSAPP_LINKS.geral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-revoar-green px-7 py-4 text-sm font-bold tracking-wide text-paper transition-colors hover:bg-revoar-green-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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
                className="text-sm font-semibold text-ink underline decoration-hairline underline-offset-8 transition-colors hover:text-revoar-green hover:decoration-revoar-green"
              >
                Conhecer as frentes de atuação
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuickContactWidget />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-hairline pt-8 sm:grid-cols-4">
          {HERO_CREDENTIALS.map((item) => (
            <div key={item.label} className="border-l border-revoar-gold pl-4">
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                {item.label}
              </p>
              <p className="mt-1 font-serif text-xl text-ink tabular-nums sm:text-2xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
