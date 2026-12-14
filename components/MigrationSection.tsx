import { WHATSAPP_LINKS } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { RevoarWatermark } from "./RevoarWatermark";
import { SectionOpener } from "./SectionOpener";

export function MigrationSection() {
  return (
    <section
      id="migracao"
      className="bg-forest-diagonal relative overflow-hidden border-b border-forest text-ivory"
    >
      <RevoarWatermark className="absolute -right-12 -bottom-16 h-80 w-80 text-champagne/[0.05]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionOpener index="2" label="Troca de contador" dark />
              <h2 className="mt-4 font-display text-3xl leading-[1.12] font-semibold tracking-[-0.02em] text-ivory sm:text-4xl lg:text-[2.65rem]">
                Você não precisa cobrar nada do seu{" "}
                <span className="font-editorial-italic font-normal text-champagne-light">
                  contador atual.
                </span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/80">
                A Revoar assume a transição, busca os documentos com o
                escritório anterior e organiza sua rotina sem parar sua empresa.
              </p>

              <div className="mt-8">
                <a
                  href={WHATSAPP_LINKS.migracao}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-champagne-gradient inline-flex items-center gap-3 rounded-xl px-7 py-4 text-sm font-bold text-forest transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
                >
                  <span>Pedir migração pelo WhatsApp</span>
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
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delayMs={100}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-ivory/15 bg-ivory/[0.05] p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/65">
                    O que você faz
                  </p>
                  <p className="mt-3 font-display text-xl font-semibold text-ivory">
                    Autoriza a troca em uma conversa.
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/75">
                    Sem telefonemas constrangedores nem cobrança de arquivos.
                  </p>
                </div>

                <div className="rounded-2xl border border-champagne/60 bg-ivory/[0.08] p-6">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
                      Com a Revoar
                    </p>
                    <span className="rounded-lg bg-champagne px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-forest">
                      Assistida
                    </span>
                  </div>
                  <p className="mt-3 font-display text-xl font-semibold text-ivory">
                    Buscamos tudo e assumimos.
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/80">
                    Coletamos balancetes, folha, livros e acessos direto com o
                    escritório anterior.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
