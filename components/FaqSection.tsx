"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-green">
                Dúvidas comuns
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
                Perguntas antes de abrir ou migrar sua empresa.
              </h2>
            </Reveal>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-hairline bg-linen/30 px-6 transition-colors hover:border-revoar-green/35"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-revoar-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-revoar-green"
                    >
                      <span className="font-display text-base font-bold text-ink sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-revoar-gold-soft text-base font-bold text-revoar-green tabular-nums"
                      >
                        {isOpen ? "-" : "+"}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-5 pr-8 text-sm leading-relaxed text-ink-muted sm:text-base"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
