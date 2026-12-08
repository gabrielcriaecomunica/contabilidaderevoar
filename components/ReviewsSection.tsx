"use client";

import { useState } from "react";
import { GOOGLE_REVIEWS, SITE_CONFIG } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function ReviewsSection() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="avaliacoes"
      className="overflow-hidden border-b border-hairline bg-paper py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-lg bg-revoar-gold-soft px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-revoar-green">
              <span>Prova social real</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
              Nota {SITE_CONFIG.googleRating} no Google com{" "}
              <span className="tabular-nums">
                {SITE_CONFIG.googleReviewCount}
              </span>{" "}
              avaliações.
            </h2>
          </Reveal>

          <div className="flex flex-wrap items-center gap-4 lg:justify-end">
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              className="rounded-xl border border-hairline bg-linen/50 px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-revoar-green hover:bg-linen"
            >
              {paused ? "Retomar rolagem" : "Pausar rolagem"}
            </button>

            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-revoar-green px-4 py-2.5 text-xs font-semibold text-paper transition-colors hover:bg-revoar-green-hover"
            >
              <span>Ver todas no Google</span>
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
      </div>

      <div className="reviews-marquee-wrapper relative mt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-paper to-transparent sm:block lg:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-paper to-transparent sm:block lg:w-24"
        />

        <div className="overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div
            className="reviews-marquee-track gap-5 px-5 sm:px-8"
            style={paused ? { animationPlayState: "paused" } : undefined}
          >
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 gap-5"
              >
                {GOOGLE_REVIEWS.map((item) => (
                  <article
                    key={`${dupIndex}-${item.id}`}
                    className="flex w-[300px] shrink-0 flex-col justify-between rounded-2xl border border-hairline bg-linen/55 p-6 transition-colors hover:border-revoar-gold sm:w-[370px] sm:p-7"
                  >
                    <div>
                      <div
                        aria-hidden="true"
                        className="mb-5 h-1 w-10 rounded-md bg-gradient-to-r from-revoar-gold to-revoar-amber"
                      />
                      <blockquote className="text-sm leading-relaxed text-ink sm:text-base">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>

                    <footer className="mt-6 border-t border-hairline pt-4">
                      <p className="font-display text-sm font-bold text-ink">
                        {item.author}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-revoar-green">
                        {item.meta}
                      </p>
                    </footer>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
