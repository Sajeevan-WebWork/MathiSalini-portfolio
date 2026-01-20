import { Toaster } from "@/app/components/ui/sonner";
import { Header } from "@/app/components/Header";
import { HeroSection } from "@/app/components/HeroSection";
import { ServicesSection } from "@/app/components/ServicesSection";
import { PortfolioSection } from "@/app/components/PortfolioSection";
import { ProcessSection } from "@/app/components/ProcessSection";
import { ToolsSection } from "@/app/components/ToolsSection";
import { TestimonialsSection } from "@/app/components/TestimonialsSection";
import { PricingSection } from "@/app/components/PricingSection";
import { CTASection } from "@/app/components/CTASection";
import { ContactSection } from "@/app/components/ContactSection";
import { Footer } from "@/app/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <ProcessSection />
        <ToolsSection />
        <TestimonialsSection />
        <PricingSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
