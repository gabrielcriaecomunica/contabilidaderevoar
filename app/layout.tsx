import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-data";

const playfairDisplay = localFont({
  src: "./fonts/playfair-display-latin.woff2",
  weight: "500 700",
  style: "normal",
  variable: "--font-playfair",
  display: "swap",
});

const playfairDisplayItalic = localFont({
  src: "./fonts/playfair-display-italic-latin.woff2",
  weight: "500 700",
  style: "italic",
  variable: "--font-playfair-italic",
  display: "swap",
});

const dmSerifDisplay = localFont({
  src: "./fonts/dm-serif-display-latin.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-dm-serif",
  display: "swap",
});

const ibmPlexSans = localFont({
  src: "./fonts/ibm-plex-sans-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-ibm-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default:
      "Contabilidade Revoar | Contabilidade Consultiva em Itajaí e Litoral Catarinense",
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
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+55-47-99134-0911",
        contactType: "customer service",
      },
      {
        "@type": "ContactPoint",
        telephone: "+55-47-99923-5465",
        contactType: "customer service",
      },
    ],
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
      SITE_CONFIG.social.instagramPersonal.url,
      SITE_CONFIG.social.linkedin.url,
      SITE_CONFIG.social.facebook.url,
    ],
  };

  return (
    <html
      lang="pt-BR"
      className={`${playfairDisplay.variable} ${playfairDisplayItalic.variable} ${dmSerifDisplay.variable} ${ibmPlexSans.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased selection:bg-champagne-light selection:text-forest">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
