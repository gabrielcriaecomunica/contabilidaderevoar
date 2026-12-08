"use client";

import { useState } from "react";
import { buildWhatsappUrl, SITE_CONFIG } from "@/lib/site-data";

const TOPICS = [
  {
    id: "migracao",
    label: "Trocar de contador",
    hint: "A Revoar busca os documentos com seu contador atual.",
  },
  {
    id: "abertura",
    label: "Abrir meu CNPJ",
    hint: "Estrutura e regime tributário corretos desde o início.",
  },
  {
    id: "consultiva",
    label: "Contabilidade consultiva",
    hint: "Acompanhamento diário de impostos e resultados.",
  },
  {
    id: "financeira",
    label: "Assessoria financeira",
    hint: "Visão real de caixa, margens e lucro da operação.",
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
    <div className="border border-ink bg-ink p-7 text-paper sm:p-9">
      <div className="flex items-center justify-between border-b border-paper/15 pb-4">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-gold">
          Atendimento direto
        </span>
        <span className="text-xs text-paper/65 tabular-nums">
          {SITE_CONFIG.phoneDisplay}
        </span>
      </div>

      <h2 className="mt-5 font-serif text-2xl leading-snug text-paper sm:text-[1.65rem]">
        Como podemos ajudar sua empresa hoje?
      </h2>

      <div
        role="radiogroup"
        aria-label="Escolha o assunto da conversa"
        className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2"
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
              className={`border px-3.5 py-3 text-left text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-revoar-gold ${
                isSelected
                  ? "border-revoar-gold bg-revoar-gold text-ink"
                  : "border-paper/20 bg-transparent text-paper/85 hover:border-paper/50 hover:text-paper"
              }`}
            >
              {topic.label}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-paper/75">
        {activeTopic.hint}
      </p>

      <div className="mt-5 border-t border-paper/15 pt-5">
        <label
          htmlFor="hero-city-select"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-paper/70"
        >
          Cidade da empresa
        </label>
        <select
          id="hero-city-select"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="mt-2 w-full border border-paper/25 bg-ink px-3.5 py-2.5 text-sm text-paper transition-colors focus:border-revoar-gold focus:outline-none"
        >
          {CITY_OPTIONS.map((city) => (
            <option key={city} value={city} className="bg-ink text-paper">
              {city}
            </option>
          ))}
        </select>
      </div>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex w-full items-center justify-between bg-revoar-gold px-5 py-4 text-sm font-bold text-ink transition-colors hover:bg-revoar-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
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

      <p className="mt-3 text-center text-xs text-paper/60">
        Ou escreva para{" "}
        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="underline decoration-paper/30 underline-offset-4 hover:text-paper"
        >
          {SITE_CONFIG.email}
        </a>
      </p>
    </div>
  );
}
