import { REVIEWS_PLACEHOLDER, SITE_CONFIG } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function ReviewsSection() {
  return (
    <section id="avaliacoes" className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-green">
              Prova social
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
              Avaliação 5 estrelas no Google.
            </h2>
          </Reveal>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <p className="text-sm text-ink-muted">
              [INSERIR QUANTIDADE DE AVALIAÇÕES REAIS NO GOOGLE]
            </p>
            <a
              href={SITE_CONFIG.googleReviewsUrl}
              className="text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green underline decoration-hairline underline-offset-4 hover:decoration-revoar-green"
            >
              [INSERIR LINK DO GOOGLE MEU NEGÓCIO]
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {REVIEWS_PLACEHOLDER.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article className="flex h-full flex-col justify-between border-l border-revoar-gold pl-6">
                <blockquote className="font-serif text-lg leading-relaxed text-ink">
                  {item.quote}
                </blockquote>
                <footer className="mt-6 border-t border-hairline pt-4">
                  <p className="text-sm font-semibold text-ink">
                    {item.author}
                  </p>
                  <p className="text-xs text-ink-muted">{item.company}</p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
