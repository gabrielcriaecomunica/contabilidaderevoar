import type { Metadata } from "next";
import Link from "next/link";
import { FloatingWhatsapp } from "@/components/FloatingWhatsapp";
import { FooterCtaSection } from "@/components/FooterCtaSection";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { RevoarWatermark } from "@/components/RevoarWatermark";
import { SERVICE_FRONTS, WHATSAPP_LINKS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Serviços de Contabilidade Consultiva no Litoral Catarinense",
  description:
    "Contabilidade consultiva, assessoria financeira, abertura de CNPJ, consultoria diária e migração assistida de contador em Itajaí, Balneário Camboriú, Florianópolis e região.",
  alternates: {
    canonical: "/servicos",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="bg-paper">
        <section className="border-b border-hairline bg-ivory/50">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-champagne/60 bg-paper px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green transition-colors hover:border-revoar-green hover:bg-ivory"
            >
              &lt;- Voltar para a página inicial
            </Link>

            <h1 className="mt-8 max-w-4xl font-display text-4xl leading-[1.1] font-semibold tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">
              Serviços pensados para quem decide os rumos da empresa{" "}
              <span className="font-editorial-italic font-normal text-revoar-green">
                todo dia.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Sem listas genéricas nem pacotes engessados. Cada frente abaixo
              é conduzida por gente que acompanha a legislação diariamente e
              conhece sua operação de perto.
            </p>
          </div>
        </section>

        <section className="border-b border-hairline">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-20 lg:px-12">
            <div className="space-y-6">
              {SERVICE_FRONTS.map((service, idx) => (
                <Reveal key={service.code} delayMs={idx * 50}>
                  <article className="bg-ivory-veil grid grid-cols-1 gap-8 rounded-3xl border border-hairline p-7 sm:p-10 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-4">
                      <span className="font-num text-2xl text-old-gold tabular-nums">
                        {service.code}
                      </span>
                      <h2 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {service.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-old-gold">
                        Para quem é
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink sm:text-base">
                        {service.forWho}
                      </p>

                      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-old-gold">
                        O que entregamos
                      </p>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="border-l-2 border-champagne pl-4"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between lg:col-span-3 lg:items-end">
                      <a
                        href={service.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-revoar-green px-5 py-3.5 text-left text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-forest"
                      >
                        <span>{service.ctaLabel}</span>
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
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-forest-diagonal relative overflow-hidden text-ivory">
          <RevoarWatermark className="absolute -right-12 -bottom-12 h-72 w-72 text-champagne/[0.05]" />

          <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
            <div className="grid grid-cols-1 gap-8 rounded-3xl border border-champagne/30 bg-ivory/[0.04] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
                  Migração assistida
                </p>
                <h2 className="mt-3 font-display text-3xl leading-tight font-semibold text-ivory sm:text-4xl">
                  Já tem contador hoje? A Revoar faz a troca inteira por você.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory/80 sm:text-base">
                  Solicitamos toda a documentação contábil, fiscal e trabalhista
                  diretamente ao escritório anterior, sem desgaste nem pausa na
                  sua operação.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <a
                  href={WHATSAPP_LINKS.migracao}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-champagne-gradient inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-bold text-forest transition-opacity hover:opacity-95"
                >
                  <span>Iniciar migração pelo WhatsApp</span>
                  <svg
                    width="15"
                    height="15"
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
            </div>
          </div>
        </section>
      </main>
      <FooterCtaSection />
      <FloatingWhatsapp />
    </>
  );
}
