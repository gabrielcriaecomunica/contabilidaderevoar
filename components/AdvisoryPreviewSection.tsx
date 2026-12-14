import { WHATSAPP_LINKS } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { SectionOpener } from "./SectionOpener";

const DAS_BREAKDOWN = [
  { label: "CPP", share: "33%", colorClass: "bg-revoar-green" },
  { label: "PIS e Cofins", share: "31%", colorClass: "bg-moss" },
  { label: "IRPJ e CSLL", share: "23%", colorClass: "bg-sage" },
  { label: "ISS", share: "13%", colorClass: "bg-champagne" },
] as const;

const MONTHLY_BARS = [
  { month: "Jul", heightClass: "h-12", active: false },
  { month: "Ago", heightClass: "h-14", active: false },
  { month: "Set", heightClass: "h-16", active: false },
  { month: "Out", heightClass: "h-14", active: false },
  { month: "Nov", heightClass: "h-20", active: false },
  { month: "Dez", heightClass: "h-24", active: true },
] as const;

const REGIMES_COMPARISON = [
  {
    name: "Simples Nacional",
    value: "R$ 132,4 mil",
    widthClass: "w-[77%]",
    barClass: "bg-revoar-green",
    highlight: true,
  },
  {
    name: "Regime híbrido",
    value: "R$ 148,9 mil",
    widthClass: "w-[87%]",
    barClass: "bg-sage",
    highlight: false,
  },
  {
    name: "Lucro Presumido",
    value: "R$ 171,3 mil",
    widthClass: "w-full",
    barClass: "bg-mist",
    highlight: false,
  },
] as const;

const CALENDAR_DEADLINES = [
  {
    day: "14",
    weekday: "EFD",
    title: "EFD-Contribuições",
    subtitle: "Lucro Presumido",
  },
  {
    day: "15",
    weekday: "REINF",
    title: "EFD-Reinf",
    subtitle: "Competência mensal",
  },
  {
    day: "20",
    weekday: "DAS",
    title: "Guia do Simples",
    subtitle: "Apuração conferida",
  },
] as const;

export function AdvisoryPreviewSection() {
  return (
    <section
      id="relatorios"
      className="border-b border-hairline bg-paper"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionOpener index="2" label="Visão consultiva" />
              <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
                Números claros para{" "}
                <span className="font-editorial-italic font-normal text-revoar-green">
                  decidir com segurança.
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Em vez de guias soltas por e-mail, você enxerga composição de
                impostos, Fator R, faturamento e prazos no mesmo padrão visual.
              </p>
            </div>

            <a
              href={WHATSAPP_LINKS.consultiva}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 self-start rounded-xl border border-revoar-green/35 bg-ivory px-5 py-3 text-xs font-semibold tracking-wide text-revoar-green transition-colors hover:bg-revoar-green hover:text-ivory lg:self-auto"
            >
              <span>Quero esse acompanhamento</span>
              <svg
                width="14"
                height="14"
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

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Gráfico 1: Composição do DAS (Manual página 10) */}
          <Reveal delayMs={40} className="h-full">
            <article className="bg-sage-veil flex h-full flex-col justify-between rounded-2xl border border-hairline p-6 sm:p-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-old-gold">
                  Composição do DAS
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                  CPP é o maior peso da guia
                </h3>

                <div className="mt-6 flex flex-wrap items-center gap-6">
                  <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                    <svg
                      viewBox="0 0 100 100"
                      className="h-28 w-28 -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="36"
                        fill="none"
                        stroke="#12402f"
                        strokeWidth="14"
                        strokeDasharray="72 226.2"
                        strokeDashoffset="0"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="36"
                        fill="none"
                        stroke="#2f5a48"
                        strokeWidth="14"
                        strokeDasharray="68 226.2"
                        strokeDashoffset="-74.6"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="36"
                        fill="none"
                        stroke="#a9bcb1"
                        strokeWidth="14"
                        strokeDasharray="50 226.2"
                        strokeDashoffset="-144.7"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="36"
                        fill="none"
                        stroke="#c8a96a"
                        strokeWidth="14"
                        strokeDasharray="27 226.2"
                        strokeDashoffset="-196.7"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-num text-lg leading-none text-ink tabular-nums">
                        6,11%
                      </span>
                      <span className="mt-1 text-[9px] font-medium uppercase tracking-wider text-ink-muted">
                        efetiva
                      </span>
                    </div>
                  </div>

                  <ul className="min-w-[140px] flex-1 space-y-2 text-xs">
                    {DAS_BREAKDOWN.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="flex items-center gap-2 text-ink-muted">
                          <span
                            aria-hidden="true"
                            className={`h-2.5 w-2.5 rounded-sm ${item.colorClass}`}
                          />
                          <span>{item.label}</span>
                        </span>
                        <span className="font-semibold text-ink tabular-nums">
                          {item.share}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 border-t border-hairline pt-3 text-[11px] text-ink-muted">
                Leitura mensal para identificar onde reduzir carga tributária.
              </p>
            </article>
          </Reveal>

          {/* Gráfico 2: Fator R + Evolução em Sálvia/Verde Revoar (Manual página 10) */}
          <Reveal delayMs={100} className="h-full">
            <article className="bg-sage-veil flex h-full flex-col justify-between rounded-2xl border border-hairline p-6 sm:p-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-old-gold">
                  Fator R em 12 meses
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                  Folha acima de 28%: Anexo III garantido
                </h3>

                <div className="mt-5">
                  <svg
                    viewBox="0 0 280 96"
                    className="h-24 w-full"
                    aria-hidden="true"
                  >
                    <line
                      x1="6"
                      y1="40"
                      x2="274"
                      y2="40"
                      stroke="#c8a96a"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <text
                      x="8"
                      y="34"
                      fill="#a8874b"
                      fontSize="9"
                      fontWeight="600"
                    >
                      Mínimo 28%
                    </text>
                    <polyline
                      fill="none"
                      stroke="#12402f"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points="12,72 56,64 100,48 144,50 188,34 232,28 264,22"
                    />
                    <circle cx="264" cy="22" r="4" fill="#12402f" />
                    <text
                      x="244"
                      y="14"
                      fill="#12402f"
                      fontSize="10"
                      fontWeight="700"
                    >
                      31,2%
                    </text>
                  </svg>
                </div>

                <div className="mt-3 flex items-end justify-between gap-2 border-t border-hairline pt-4">
                  {MONTHLY_BARS.map((bar) => (
                    <div
                      key={bar.month}
                      className="flex flex-1 flex-col items-center gap-1.5"
                    >
                      <div className="flex h-24 w-full items-end">
                        <div
                          className={`w-full rounded-t-md ${bar.heightClass} ${
                            bar.active ? "bg-revoar-green" : "bg-sage/75"
                          }`}
                        />
                      </div>
                      <span
                        className={`text-[10px] tabular-nums ${
                          bar.active
                            ? "font-bold text-revoar-green"
                            : "text-ink-muted"
                        }`}
                      >
                        {bar.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-hairline pt-3 text-[11px] text-ink-muted">
                Monitoramento antes do fechamento para evitar alíquota maior.
              </p>
            </article>
          </Reveal>

          {/* Gráfico 3: Comparativo de Regimes + Nota Champanhe (Manual páginas 7, 10 e 11) */}
          <Reveal delayMs={160} className="h-full">
            <article className="bg-ivory-veil flex h-full flex-col justify-between rounded-2xl border border-hairline p-6 sm:p-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-old-gold">
                  Planejamento tributário
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                  Simples segue mais vantajoso
                </h3>

                <div className="mt-6 space-y-4">
                  {REGIMES_COMPARISON.map((regime) => (
                    <div key={regime.name}>
                      <div className="flex items-baseline justify-between text-xs">
                        <span
                          className={
                            regime.highlight
                              ? "font-semibold text-revoar-green"
                              : "text-ink-muted"
                          }
                        >
                          {regime.name}
                        </span>
                        <span className="font-semibold text-ink tabular-nums">
                          {regime.value}
                        </span>
                      </div>
                      <div className="mt-1.5 h-3 w-full overflow-hidden rounded-md bg-paper">
                        <div
                          className={`h-full rounded-md ${regime.widthClass} ${regime.barClass}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-hairline border-l-2 border-l-champagne bg-paper px-4 py-3 text-xs leading-relaxed text-ink-muted">
                A recomendação considera o perfil real da empresa, e não apenas
                a alíquota nominal.
              </div>
            </article>
          </Reveal>
        </div>

        {/* Faixa de Calendário de Prazos e Nota (Manual página 11) */}
        <Reveal delayMs={190}>
          <div className="mt-6 grid grid-cols-1 gap-6 rounded-2xl border border-hairline bg-ivory/70 p-6 lg:grid-cols-12 lg:items-center lg:p-7">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-old-gold">
                Calendário de obrigações
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-ink">
                Prazos acompanhados antes do vencimento
              </p>
              <p className="mt-1.5 text-xs text-ink-muted">
                Exemplos ilustrativos dos relatórios e boletins mensais.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-8">
              {CALENDAR_DEADLINES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-hairline bg-paper px-4 py-3.5"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-num text-2xl text-revoar-green tabular-nums">
                      {item.day}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-old-gold">
                      {item.weekday}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-ink">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-ink-muted">{item.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
