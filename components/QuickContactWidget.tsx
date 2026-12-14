"use client";

import { useState } from "react";
import { buildWhatsappUrl, SITE_CONFIG } from "@/lib/site-data";

const TOPICS = [
  {
    id: "migracao",
    label: "Trocar de contador",
    hint: "A Revoar busca os documentos direto com seu contador atual.",
  },
  {
    id: "abertura",
    label: "Abrir meu CNPJ",
    hint: "Estrutura societária e regime tributário certos desde o início.",
  },
  {
    id: "consultiva",
    label: "Contabilidade consultiva",
    hint: "Acompanhamento diário da legislação e dos resultados.",
  },
  {
    id: "financeira",
    label: "Assessoria financeira",
    hint: "Visão clara de caixa, margens e lucro da operação.",
  },
] as const;

const CITY_OPTIONS = [
  "Itajaí",
  "Navegantes",
  "Balneário Camboriú",
  "Itapema",
  "Florianópolis",
  "São José e região",
] as const;

export function QuickContactWidget() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>("migracao");
  const [selectedCity, setSelectedCity] = useState<string>("Itajaí");

  const activeTopic =
    TOPICS.find((item) => item.id === selectedTopicId) ?? TOPICS[0];

  const whatsappHref = buildWhatsappUrl(
    `Olá! Vim pelo site da Contabilidade Revoar. Minha empresa está em ${selectedCity} e gostaria de conversar sobre: ${activeTopic.label}.`
  );

  return (
    <div className="bg-ivory-veil relative overflow-hidden rounded-3xl border border-champagne/55 text-ink">
      <div
        aria-hidden="true"
        className="bg-champagne-gradient h-1.5 w-full"
      />

      <div className="p-7 sm:p-9">
        <div className="flex items-center justify-between border-b border-hairline pb-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-old-gold">
            Atendimento direto
          </span>
          <span className="text-xs font-medium text-ink-muted tabular-nums">
            {SITE_CONFIG.phoneDisplay}
          </span>
        </div>

        <h2 className="mt-5 font-display text-2xl leading-snug font-semibold tracking-[-0.015em] text-ink sm:text-[1.65rem]">
          Como podemos ajudar sua{" "}
          <span className="font-editorial-italic font-normal text-revoar-green">
            empresa hoje?
          </span>
        </h2>

        <div
          role="radiogroup"
          aria-label="Escolha o assunto da conversa"
          className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
        >
          {TOPICS.map((topic) => {
            const isSelected = topic.id === selectedTopicId;
            return (
              <button
                key={topic.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedTopicId(topic.id)}
                className={`rounded-xl border px-3.5 py-3 text-left text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-revoar-green ${
                  isSelected
                    ? "border-revoar-green bg-revoar-green text-ivory"
                    : "border-hairline bg-paper text-ink hover:border-champagne hover:bg-ivory"
                }`}
              >
                {topic.label}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-ink-muted">
          {activeTopic.hint}
        </p>

        <div className="mt-5 border-t border-hairline pt-5">
          <label
            htmlFor="hero-city-select"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-old-gold"
          >
            Cidade da empresa
          </label>
          <select
            id="hero-city-select"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="mt-2 w-full rounded-xl border border-hairline bg-paper px-3.5 py-3 text-sm text-ink transition-colors focus:border-revoar-green focus:outline-none"
          >
            {CITY_OPTIONS.map((city) => (
              <option key={city} value={city} className="bg-paper text-ink">
                {city}
              </option>
            ))}
          </select>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex w-full items-center justify-between rounded-xl bg-revoar-green px-5 py-4 text-sm font-bold text-ivory transition-colors hover:bg-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <span>Iniciar conversa no WhatsApp</span>
          <svg
            width="16"
            height="16"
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

        <p className="mt-3.5 text-center text-xs text-ink-muted">
          Ou escreva para{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-medium text-revoar-green underline decoration-champagne underline-offset-4 hover:text-forest"
          >
            {SITE_CONFIG.email}
          </a>
        </p>
      </div>
    </div>
  );
}
