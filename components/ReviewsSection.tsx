import { GOOGLE_REVIEWS, SITE_CONFIG } from "@/lib/site-data";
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
              Nota {SITE_CONFIG.googleRating} no Google com{" "}
              <span className="tabular-nums">
                {SITE_CONFIG.googleReviewCount}
              </span>{" "}
              avaliações.
            </h2>
          </Reveal>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <p className="text-sm text-ink-muted">
              Relatos reais de empresários atendidos pela Contabilidade Revoar.
            </p>
            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green underline decoration-hairline underline-offset-4 transition-colors hover:decoration-revoar-green"
            >
              <span>Ver todas as avaliações no Google</span>
              <svg
                width="13"
                height="13"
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

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {GOOGLE_REVIEWS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article className="flex h-full flex-col justify-between border-l-2 border-revoar-gold pl-6">
                <blockquote className="font-serif text-base leading-relaxed text-ink sm:text-lg">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <footer className="mt-6 border-t border-hairline pt-4">
                  <p className="text-sm font-semibold text-ink">
                    {item.author}
                  </p>
                  <p className="text-xs text-ink-muted">{item.meta}</p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
