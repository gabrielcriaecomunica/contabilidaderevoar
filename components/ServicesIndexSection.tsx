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
                Quatro frentes diretas para tirar o peso fiscal e financeiro das
                suas costas.
              </p>
              <Link
                href="/servicos"
                className="mt-7 inline-flex items-center gap-2 border border-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <span>Detalhar todos os serviços</span>
                <span aria-hidden="true">-&gt;</span>
              </Link>
            </Reveal>
          </div>

          <div className="border-t border-hairline lg:col-span-8">
            {SERVICE_FRONTS.map((service, index) => (
              <Reveal key={service.code} delayMs={index * 60}>
                <div className="group grid grid-cols-1 gap-4 border-b border-hairline py-7 transition-colors hover:bg-linen/60 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-4">
                  <div className="sm:col-span-2">
                    <span className="text-xs font-semibold tracking-[0.14em] text-revoar-green tabular-nums">
                      {service.code}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-serif text-xl font-medium text-ink sm:text-2xl">
                      {service.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-6">
                    <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                      {service.summary}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
