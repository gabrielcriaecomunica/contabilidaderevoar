import { buildWhatsappUrl, CITIES } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { SectionOpener } from "./SectionOpener";

export function RegionalSection() {
  return (
    <section id="atuacao" className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionOpener index="4" label="Atuação regional" />
              <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
                Presença real no{" "}
                <span className="font-editorial-italic font-normal text-revoar-green">
                  Litoral Catarinense.
                </span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                Visitamos sua empresa, conhecemos o mercado da região e sentamos
                na mesa com você.
              </p>
              <div className="bg-ivory-veil mt-6 rounded-2xl border border-hairline border-l-2 border-l-champagne px-5 py-4 text-xs font-medium text-ink">
                Clique na sua cidade ao lado para agendar um atendimento
                presencial.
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
                    className="bg-sage-veil group flex flex-col justify-between gap-2 rounded-2xl border border-hairline px-5 py-4 transition-colors hover:border-champagne sm:flex-row sm:items-center"
                  >
                    <span className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-revoar-green sm:text-xl">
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
