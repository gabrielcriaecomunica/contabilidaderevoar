import { CITIES } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function RegionalSection() {
  return (
    <section id="atuacao" className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-revoar-green">
                Atuação regional
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
                Presença real no Litoral Catarinense.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                Visitamos sua empresa, conhecemos o mercado da região e sentamos
                na mesa com você.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-hairline">
              {CITIES.map((city, idx) => (
                <Reveal key={city.name} delayMs={idx * 45}>
                  <div className="flex flex-col justify-between gap-1 border-b border-hairline py-4 sm:flex-row sm:items-baseline">
                    <span className="font-serif text-xl text-ink sm:text-2xl">
                      {city.name}
                    </span>
                    <span className="text-xs font-medium tracking-wide text-ink-muted uppercase">
                      {city.note}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
