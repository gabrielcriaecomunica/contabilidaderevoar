import Link from "next/link";
import { SITE_CONFIG, WHATSAPP_LINKS } from "@/lib/site-data";

export function HeroSection() {
  return (
    <section className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-7">
            <div className="mb-8 inline-flex items-center gap-3 border-b border-revoar-gold pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green">
              <span>Avaliação 5 estrelas no Google</span>
              <span aria-hidden="true" className="text-ink-muted">
                /
              </span>
              <span className="text-ink-muted">Litoral Catarinense</span>
            </div>

            <h1 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.75rem]">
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
                className="inline-flex items-center gap-3 bg-revoar-gold px-7 py-4 text-sm font-bold tracking-wide text-ink transition-colors hover:bg-revoar-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span>Fale com seu contador</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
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
                className="text-sm font-semibold text-revoar-green underline decoration-hairline underline-offset-8 transition-colors hover:decoration-revoar-green"
              >
                Ver frentes de atuação
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative flex min-h-[300px] flex-col justify-between bg-ink p-8 text-paper sm:min-h-[360px] sm:p-10">
              <div className="flex items-center justify-between border-b border-paper/15 pb-4 text-xs uppercase tracking-[0.14em] text-paper/70">
                <span>Desde {SITE_CONFIG.foundedYear}</span>
                <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
              </div>

              <div className="my-8 border-l-2 border-revoar-gold pl-5">
                <p className="font-serif text-xl leading-snug text-paper sm:text-2xl">
                  Leitura diária da legislação e presença real no seu negócio.
                </p>
                <p className="mt-3 text-xs tracking-wide text-paper/65">
                  [INSERIR FOTO REAL DO ESCRITÓRIO OU DOS SÓCIOS]
                </p>
              </div>

              <div className="flex items-center justify-between pt-4">
                <span className="text-xs font-medium text-revoar-gold">
                  Itajaí · Balneário Camboriú · Florianópolis
                </span>
                <div
                  aria-hidden="true"
                  className="h-px w-12 bg-gradient-to-r from-revoar-gold to-revoar-amber"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
