interface SectionOpenerProps {
  index: string;
  label: string;
  dark?: boolean;
}

export function SectionOpener({
  index,
  label,
  dark = false,
}: SectionOpenerProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-lg border text-[11px] font-semibold tabular-nums ${
          dark
            ? "border-champagne/60 text-champagne"
            : "border-champagne text-old-gold"
        }`}
      >
        {index}
      </span>
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
          dark ? "text-champagne" : "text-old-gold"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
