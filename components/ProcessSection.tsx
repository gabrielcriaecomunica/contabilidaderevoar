import { PROCESS_STEPS, WHATSAPP_LINKS } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { SectionOpener } from "./SectionOpener";

export function ProcessSection() {
  return (
    <section id="como-funciona" className="border-b border-hairline bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionOpener index="3" label="Como funciona" />
              <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
                Do primeiro contato à operação em{" "}
                <span className="font-editorial-italic font-normal text-revoar-green">
                  três passos.
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Processo enxuto e conduzido por nossa equipe do início ao fim.
              </p>
            </div>

            <a
              href={WHATSAPP_LINKS.geral}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 self-start rounded-xl bg-revoar-green px-5 py-3.5 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-forest lg:self-auto"
            >
              <span>Começar pela etapa 01</span>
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

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
          {PROCESS_STEPS.map((item, idx) => {
            const isFinalStep = idx === PROCESS_STEPS.length - 1;
            const progressWidth =
              idx === 0 ? "w-1/3" : idx === 1 ? "w-2/3" : "w-full";

            return (
              <Reveal key={item.step} delayMs={idx * 70} className="h-full">
                <div
                  className={`flex h-full flex-col justify-between rounded-3xl border p-7 sm:p-8 ${
                    isFinalStep
                      ? "bg-forest-diagonal border-forest text-ivory"
                      : "border-hairline bg-paper text-ink"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums ${
                          isFinalStep
                            ? "border-champagne/60 bg-champagne text-forest"
                            : "border-champagne/60 bg-ivory text-old-gold"
                        }`}
                      >
                        Etapa {item.step}
                      </span>
                      <span
                        className={`font-num text-lg tabular-nums ${
                          isFinalStep ? "text-champagne-light" : "text-old-gold"
                        }`}
                      >
                        {idx + 1} / 3
                      </span>
                    </div>

                    <div
                      aria-hidden="true"
                      className={`mt-5 h-1 w-full overflow-hidden rounded-md ${
                        isFinalStep ? "bg-ivory/15" : "bg-mist"
                      }`}
                    >
                      <div
                        className={`h-full rounded-md ${progressWidth} ${
                          isFinalStep
                            ? "bg-champagne-gradient"
                            : "bg-revoar-green"
                        }`}
                      />
                    </div>

                    <h3
                      className={`mt-6 font-display text-2xl font-semibold tracking-[-0.015em] ${
                        isFinalStep ? "text-ivory" : "text-ink"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed sm:text-base ${
                        isFinalStep ? "text-ivory/80" : "text-ink-muted"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`mt-8 border-t pt-4 text-xs font-semibold ${
                      isFinalStep
                        ? "border-ivory/15 text-champagne"
                        : "border-hairline text-revoar-green"
                    }`}
                  >
                    {idx === 0 && (
                      <a
                        href={WHATSAPP_LINKS.geral}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:underline"
                      >
                        <span>Iniciar conversa no WhatsApp</span>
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
                      </a>
                    )}
                    {idx === 1 && (
                      <span>
                        Coleta com você ou direto com seu contador atual
                      </span>
                    )}
                    {idx === 2 && (
                      <span>
                        Espaço do Empresário no Nibo + consultoria diária
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
