import Link from "next/link";
import { SERVICE_FRONTS } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function ServicesIndexSection() {
  return (
    <section id="servicos" className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-green">
                O que a Revoar resolve
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
                Menos papelada, mais margem no fim do mês.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                Escolha uma frente ao lado para conversar direto pelo WhatsApp
                ou veja o escopo completo.
              </p>
              <Link
                href="/servicos"
                className="mt-7 inline-flex items-center gap-3 border border-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <span>Detalhar todos os serviços</span>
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
              </Link>
            </Reveal>
          </div>

          <div className="border-t border-hairline lg:col-span-8">
            {SERVICE_FRONTS.map((service, index) => (
              <Reveal key={service.code} delayMs={index * 60}>
                <a
                  href={service.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 gap-3 border-b border-hairline py-7 transition-colors hover:bg-linen/70 sm:grid-cols-12 sm:items-center sm:gap-5 sm:px-4"
                >
                  <div className="sm:col-span-1">
                    <span className="text-xs font-semibold tracking-[0.14em] text-revoar-green tabular-nums">
                      {service.code}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-serif text-xl font-medium text-ink transition-colors group-hover:text-revoar-green sm:text-2xl">
                      {service.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {service.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-revoar-green sm:col-span-2 sm:justify-end">
                    <span>Falar</span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <path
                        d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                    </svg>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
