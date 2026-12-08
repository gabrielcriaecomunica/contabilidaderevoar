import { PROCESS_STEPS, WHATSAPP_LINKS } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function ProcessSection() {
  return (
    <section id="como-funciona" className="border-b border-hairline bg-linen/55">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-green">
                Como funciona
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
                Do primeiro contato à operação em três passos.
              </h2>
            </div>

            <a
              href={WHATSAPP_LINKS.geral}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-revoar-green/35 bg-paper px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-revoar-green transition-colors hover:bg-revoar-green hover:text-paper"
            >
              <span>Dar o passo 01 no WhatsApp</span>
              <svg
                width="14"
                height="14"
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
          </div>
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="hidden h-px w-full bg-hairline lg:block"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {PROCESS_STEPS.map((item, idx) => {
              const offsetClass =
                idx === 0
                  ? "lg:pt-14"
                  : idx === 1
                    ? "lg:pt-7"
                    : "lg:pt-0";

              return (
                <Reveal key={item.step} delayMs={idx * 90}>
                  <div className={`relative ${offsetClass}`}>
                    <div className="overflow-hidden rounded-2xl border border-hairline bg-paper">
                      <div
                        aria-hidden="true"
                        className={`h-1.5 w-full ${
                          idx === 2
                            ? "bg-gradient-to-r from-revoar-gold to-revoar-amber"
                            : "bg-revoar-green"
                        }`}
                      />
                      <div className="p-7 sm:p-8">
                        <div className="flex items-center justify-between border-b border-hairline pb-4">
                          <span className="text-xs font-bold uppercase tracking-[0.14em] text-revoar-green tabular-nums">
                            Etapa {item.step}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-2.5 w-2.5 rounded-sm ${
                              idx === 2 ? "bg-revoar-amber" : "bg-revoar-gold"
                            }`}
                          />
                        </div>

                        <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                          {item.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
