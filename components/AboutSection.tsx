import { SITE_CONFIG } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function AboutSection() {
  return (
    <section id="sobre" className="border-b border-hairline bg-linen/45">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex aspect-[4/5] flex-col justify-between border border-hairline bg-linen p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-green">
                  Equipe Contabilidade Revoar
                </span>
                <p className="font-serif text-lg text-ink-muted">
                  [INSERIR FOTO REAL DA EQUIPE E DO ESCRITÓRIO]
                </p>
                <div className="border-t border-hairline pt-4 text-xs text-ink-muted tabular-nums">
                  Fundada em {SITE_CONFIG.foundedYear} · Litoral Catarinense
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-green">
                Sobre o escritório
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.14] tracking-[-0.02em] text-ink sm:text-4xl">
                Espírito jovem no ritmo, rigor técnico na legislação.
              </h2>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
                <p>
                  Fundada em {SITE_CONFIG.foundedYear}, a Contabilidade Revoar
                  nasceu para substituir a contabilidade distante e burocrática
                  por uma atuação próxima do empresário.
                </p>
                <p>
                  Acompanhamos a legislação diariamente e usamos tecnologia no
                  dia a dia para estar dentro da sua empresa, apoiando decisões
                  que protegem o caixa e aumentam o lucro.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-hairline pt-8 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green">
                    Fundação
                  </p>
                  <p className="mt-2 font-serif text-2xl text-ink tabular-nums">
                    {SITE_CONFIG.foundedYear}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green">
                    Acompanhamento
                  </p>
                  <p className="mt-2 font-serif text-2xl text-ink">Diário</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green">
                    Sistema do cliente
                  </p>
                  <p className="mt-2 font-serif text-2xl text-ink">Nibo</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
