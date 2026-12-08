import { WHATSAPP_LINKS } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function MigrationSection() {
  return (
    <section id="migracao" className="border-b border-ink bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-gold">
                Troca de contador
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-paper sm:text-4xl lg:text-[2.65rem]">
                Você não precisa cobrar nada do seu contador atual.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/80">
                A Revoar assume a transição, busca os documentos com o
                escritório anterior e organiza sua rotina sem parar sua empresa.
              </p>

              <div className="mt-8">
                <a
                  href={WHATSAPP_LINKS.migracao}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-revoar-gold to-revoar-amber px-7 py-4 text-sm font-bold text-ink transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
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
                <div className="rounded-2xl border border-paper/15 bg-paper/[0.04] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/65">
                    O que você faz
                  </p>
                  <p className="mt-3 font-display text-xl font-semibold text-paper">
                    Autoriza a troca em uma conversa.
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-paper/75">
                    Sem telefonemas constrangedores nem cobrança de arquivos.
                  </p>
                </div>

                <div className="rounded-2xl border border-revoar-gold/50 bg-paper/[0.07] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-gold">
                    O que a Revoar faz
                  </p>
                  <p className="mt-3 font-display text-xl font-semibold text-paper">
                    Busca tudo e assume a operação.
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-paper/80">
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
