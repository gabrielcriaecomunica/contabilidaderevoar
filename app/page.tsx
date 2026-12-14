import { AboutSection } from "@/components/AboutSection";
import { AdvisoryPreviewSection } from "@/components/AdvisoryPreviewSection";
import { FaqSection } from "@/components/FaqSection";
import { FloatingWhatsapp } from "@/components/FloatingWhatsapp";
import { FooterCtaSection } from "@/components/FooterCtaSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MigrationSection } from "@/components/MigrationSection";
import { ProcessSection } from "@/components/ProcessSection";
import { RegionalSection } from "@/components/RegionalSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ServicesIndexSection } from "@/components/ServicesIndexSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesIndexSection />
        <AdvisoryPreviewSection />
        <MigrationSection />
        <ProcessSection />
        <RegionalSection />
        <AboutSection />
        <ReviewsSection />
        <FaqSection />
      </main>
      <FooterCtaSection />
      <FloatingWhatsapp />
    </>
  );
}
