import { WHATSAPP_LINKS } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function MigrationSection() {
  return (
    <section
      id="migracao"
      className="border-b border-ink bg-ink text-paper"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-gold">
                Troca de contador
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.12] tracking-[-0.02em] text-paper sm:text-4xl lg:text-[2.75rem]">
                Você não precisa cobrar nada do seu contador atual.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delayMs={100}>
              <div className="border-l border-revoar-gold/60 pl-6">
                <p className="text-base leading-relaxed text-paper/85 sm:text-lg">
                  A Revoar assume a transição, busca os documentos com o
                  escritório anterior e organiza sua rotina sem parar sua
                  empresa.
                </p>

                <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
                  <a
                    href={WHATSAPP_LINKS.migracao}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-revoar-gold px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-revoar-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
                  >
                    <span>Quero migrar minha contabilidade</span>
                    <span aria-hidden="true">-&gt;</span>
                  </a>
                  <span className="text-xs tracking-wide text-paper/65">
                    Você autoriza uma vez. Nós resolvemos o resto.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
