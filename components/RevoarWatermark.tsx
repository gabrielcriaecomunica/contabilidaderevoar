import Image from "next/image";

export function RevoarWatermark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/simbolo-revoar-champagne.png"
      alt=""
      width={395}
      height={380}
      aria-hidden="true"
      className={`pointer-events-none select-none object-contain ${className}`}
    />
  );
}
