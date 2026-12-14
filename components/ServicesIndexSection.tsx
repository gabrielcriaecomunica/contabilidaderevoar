import Link from "next/link";
import { SERVICE_FRONTS } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { SectionOpener } from "./SectionOpener";

export function ServicesIndexSection() {
  return (
    <section id="servicos" className="border-b border-hairline bg-ivory/65">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionOpener index="1" label="O que a Revoar resolve" />
              <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
                Menos papelada,{" "}
                <span className="font-editorial-italic font-normal text-revoar-green">
                  mais margem
                </span>{" "}
                no fim do mês.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                Escolha uma frente ao lado para conversar direto pelo WhatsApp
                ou veja o escopo completo.
              </p>
              <Link
                href="/servicos"
                className="mt-7 inline-flex items-center gap-3 rounded-xl border border-revoar-green/35 bg-paper px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green transition-colors hover:bg-revoar-green hover:text-ivory"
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

          <div className="space-y-3 lg:col-span-8">
            {SERVICE_FRONTS.map((service, index) => (
              <Reveal key={service.code} delayMs={index * 60}>
                <a
                  href={service.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-paper p-6 transition-colors hover:border-champagne hover:bg-ivory sm:grid-cols-12 sm:items-center sm:gap-5"
                >
                  <div className="sm:col-span-1">
                    <span className="font-num text-xl text-old-gold tabular-nums">
                      {service.code}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-revoar-green sm:text-xl">
                      {service.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {service.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green sm:col-span-2 sm:justify-end">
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
