import Image from "next/image";
import { WHATSAPP_LINKS } from "@/lib/site-data";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    title: "Fundada em 2021, ritmo atual",
    description:
      "Escritório jovem e próximo, com linguagem direta e zero burocracia nas respostas.",
  },
  {
    title: "Leitura diária da legislação",
    description:
      "Acompanhamos mudanças fiscais todos os dias para proteger o caixa da sua empresa.",
  },
  {
    title: "Aplicativo próprio para sua rotina",
    description:
      "Documentos, guias e indicadores organizados no nosso aplicativo para consulta imediata.",
  },
] as const;

export function AboutSection() {
  return (
    <section id="sobre" className="border-b border-hairline bg-ivory/75">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="font-display text-3xl leading-[1.12] font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.6rem]">
                Contabilidade que sai do papel e{" "}
                <span className="font-editorial-italic font-normal text-revoar-green">
                  senta na mesa
                </span>{" "}
                com você.
              </h2>

              <div className="mt-6">
                <a
                  href={WHATSAPP_LINKS.geral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-revoar-green px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-forest"
                >
                  <span>Agendar conversa com sócio</span>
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

              <div className="mt-8 overflow-hidden rounded-2xl border border-hairline bg-paper">
                <Image
                  src="/images/mesa-consultiva.jpg"
                  alt="Mesa de contabilidade consultiva com painel financeiro em verde e marfim no notebook, demonstrativos contábeis impressos, calculadora, caneta verde e dossiê"
                  width={1376}
                  height={768}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="space-y-4 lg:col-span-6">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 70}>
                <div className="rounded-2xl border border-hairline bg-paper p-6">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="bg-champagne-gradient h-2.5 w-2.5 shrink-0 rounded-sm"
                    />
                    <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 pl-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
