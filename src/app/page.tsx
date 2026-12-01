import React from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutAndSystemSection } from "@/components/AboutAndSystemSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AdvantagesSection } from "@/components/AdvantagesSection";
import { FeaturedWorkSection } from "@/components/FeaturedWorkSection";
import { QuoteSection } from "@/components/QuoteSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <AboutAndSystemSection />
        <ServicesSection />
        <AdvantagesSection />
        <FeaturedWorkSection />
        <QuoteSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
