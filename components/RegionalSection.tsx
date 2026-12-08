import { buildWhatsappUrl, CITIES } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function RegionalSection() {
  return (
    <section id="atuacao" className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-green">
                Atuação regional
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
                Presença real no Litoral Catarinense.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                Visitamos sua empresa, conhecemos o mercado da região e sentamos
                na mesa com você.
              </p>
              <div className="mt-6 inline-block rounded-xl border border-revoar-gold/45 bg-revoar-gold-soft px-4 py-2.5 text-xs font-semibold text-revoar-green">
                Clique na sua cidade para agendar um atendimento presencial
              </div>
            </Reveal>
          </div>

          <div className="space-y-2.5 lg:col-span-7">
            {CITIES.map((city, idx) => {
              const cityWhatsapp = buildWhatsappUrl(
                `Olá! Minha empresa fica em ${city.name} e gostaria de agendar um atendimento presencial com a Contabilidade Revoar.`
              );
              return (
                <Reveal key={city.name} delayMs={idx * 45}>
                  <a
                    href={cityWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between gap-2 rounded-2xl border border-hairline bg-linen/30 px-5 py-4 transition-colors hover:border-revoar-green/40 hover:bg-linen sm:flex-row sm:items-center"
                  >
                    <span className="font-display text-lg font-bold text-ink transition-colors group-hover:text-revoar-green sm:text-xl">
                      {city.name}
                    </span>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-ink-muted uppercase group-hover:text-revoar-green">
                      <span>{city.note}</span>
                      <svg
                        width="13"
                        height="13"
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
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
