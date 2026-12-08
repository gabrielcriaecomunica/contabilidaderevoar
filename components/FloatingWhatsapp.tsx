import { WHATSAPP_LINKS } from "@/lib/site-data";

export function FloatingWhatsapp() {
  return (
    <a
      href={WHATSAPP_LINKS.geral}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Contabilidade Revoar no WhatsApp"
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-xl border border-ink/15 bg-revoar-green px-4 py-3 text-xs font-semibold tracking-wide text-paper transition-colors hover:bg-revoar-green-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:hidden"
    >
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 rounded-sm bg-revoar-gold"
      />
      <span>Falar no WhatsApp</span>
    </a>
  );
}
