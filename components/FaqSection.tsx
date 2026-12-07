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
              <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
                Perguntas antes de abrir ou migrar sua empresa.
              </h2>
            </Reveal>
          </div>

          <div className="border-t border-hairline lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div key={item.question} className="border-b border-hairline">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-revoar-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-revoar-green"
                    >
                      <span className="font-serif text-lg font-medium text-ink sm:text-xl">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-xl font-light text-revoar-green tabular-nums"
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
                      className="pb-6 pr-8 text-sm leading-relaxed text-ink-muted sm:text-base"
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
