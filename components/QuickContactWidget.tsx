"use client";

import { useState } from "react";
import { buildWhatsappUrl, SITE_CONFIG } from "@/lib/site-data";
import { RevoarWatermark } from "./RevoarWatermark";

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
    <div className="bg-forest-diagonal relative overflow-hidden rounded-3xl border border-revoar-green text-ivory">
      <RevoarWatermark className="absolute -right-8 -bottom-10 h-56 w-56 text-champagne/[0.06]" />

      <div
        aria-hidden="true"
        className="bg-champagne-gradient h-1 w-full"
      />

      <div className="relative z-10 p-7 sm:p-9">
        <div className="flex items-center justify-between border-b border-ivory/15 pb-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
            Atendimento direto
          </span>
          <span className="text-xs text-ivory/75 tabular-nums">
            {SITE_CONFIG.phoneDisplay}
          </span>
        </div>

        <h2 className="mt-5 font-display text-2xl leading-snug font-semibold tracking-[-0.015em] text-ivory sm:text-[1.65rem]">
          Como podemos ajudar sua{" "}
          <span className="font-editorial-italic font-normal text-champagne-light">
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
                className={`rounded-xl border px-3.5 py-3 text-left text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne ${
                  isSelected
                    ? "border-champagne bg-champagne text-forest"
                    : "border-ivory/20 bg-ivory/[0.04] text-ivory/90 hover:border-champagne/50 hover:bg-ivory/[0.08]"
                }`}
              >
                {topic.label}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-ivory/75">
          {activeTopic.hint}
        </p>

        <div className="mt-5 border-t border-ivory/15 pt-5">
          <label
            htmlFor="hero-city-select"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne-light"
          >
            Cidade da empresa
          </label>
          <select
            id="hero-city-select"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="mt-2 w-full rounded-xl border border-ivory/25 bg-forest px-3.5 py-3 text-sm text-ivory transition-colors focus:border-champagne focus:outline-none"
          >
            {CITY_OPTIONS.map((city) => (
              <option key={city} value={city} className="bg-forest text-ivory">
                {city}
              </option>
            ))}
          </select>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-champagne-gradient mt-6 flex w-full items-center justify-between rounded-xl px-5 py-4 text-sm font-bold text-forest transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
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

        <p className="mt-3.5 text-center text-xs text-ivory/70">
          Ou escreva para{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="underline decoration-champagne/40 underline-offset-4 hover:text-ivory"
          >
            {SITE_CONFIG.email}
          </a>
        </p>
      </div>
    </div>
  );
}
