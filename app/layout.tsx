import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-data";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 800",
  variable: "--font-plus-jakarta",
  display: "swap",
});

const ibmPlex = localFont({
  src: "./fonts/ibm-plex-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-ibm-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Contabilidade Revoar | Contabilidade Consultiva em Itajaí e Litoral Catarinense",
    template: "%s | Contabilidade Revoar",
  },
  description:
    "Contabilidade consultiva, presencial e personalizada em Itajaí, Navegantes, Balneário Camboriú, Itapema, Florianópolis e São José. Abertura de CNPJ, migração sem dor de cabeça e assessoria financeira.",
  keywords: [
    "contabilidade consultiva Itajaí",
    "contabilidade Litoral Catarinense",
    "escritório de contabilidade Balneário Camboriú",
    "abrir CNPJ Itajaí",
    "trocar de contador Itajaí",
    "contabilidade Florianópolis",
    "Contabilidade Revoar",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "Contabilidade Revoar | Contabilidade Consultiva no Litoral Catarinense",
    description:
      "Contabilidade consultiva e presencial que atua dentro da sua empresa. Itajaí, Navegantes, Balneário Camboriú, Itapema, Florianópolis e São José.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contabilidade Revoar | Contabilidade Consultiva no Litoral Catarinense",
    description:
      "Atendimento presencial e diário para empresários que querem vender mais, lucrar mais e deixar a burocracia para trás.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.url,
    telephone: "+55-47-99134-0911",
    email: SITE_CONFIG.email,
    foundingDate: "2021",
    taxID: SITE_CONFIG.cnpj,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: String(SITE_CONFIG.googleReviewCount),
    },
    areaServed: [
      { "@type": "City", name: "Itajaí" },
      { "@type": "City", name: "Navegantes" },
      { "@type": "City", name: "Balneário Camboriú" },
      { "@type": "City", name: "Itapema" },
      { "@type": "City", name: "Florianópolis" },
      { "@type": "City", name: "São José" },
    ],
    sameAs: [
      SITE_CONFIG.social.instagram.url,
      SITE_CONFIG.social.linkedin.url,
      SITE_CONFIG.social.facebook.url,
    ],
  };

  return (
    <html lang="pt-BR" className={`${plusJakarta.variable} ${ibmPlex.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased selection:bg-revoar-gold selection:text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
