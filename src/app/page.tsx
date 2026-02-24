"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PerformanceSection from "@/components/PerformanceSection";
import WhyElectricSection from "@/components/WhyElectricSection";
import VehicleShowcase from "@/components/VehicleShowcase";
import ChargingNetwork from "@/components/ChargingNetwork";
import SmartTechnology from "@/components/SmartTechnology";
import SustainabilityImpact from "@/components/SustainabilityImpact";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { ScrollSection, useGSAPScrollSetup } from "@/components/ScrollAnimations";

export default function Home() {
  useGSAPScrollSetup();

  return (
    <main className="overflow-hidden">
      <Navbar />

      <div id="hero-section">
        <HeroSection />
      </div>

      <ScrollSection animation="fade-up">
        <div className="gsap-section">
          <PerformanceSection />
        </div>
      </ScrollSection>

      <ScrollSection animation="fade-left">
        <div className="gsap-section">
          <WhyElectricSection />
        </div>
      </ScrollSection>

      <ScrollSection animation="scale-up">
        <div className="gsap-section">
          <VehicleShowcase />
        </div>
      </ScrollSection>

      <ScrollSection animation="clip-reveal">
        <div className="gsap-section">
          <ChargingNetwork />
        </div>
      </ScrollSection>

      <ScrollSection animation="fade-right">
        <div className="gsap-section">
          <SmartTechnology />
        </div>
      </ScrollSection>

      <ScrollSection animation="parallax-up">
        <div className="gsap-section">
          <SustainabilityImpact />
        </div>
      </ScrollSection>

      <ScrollSection animation="scale-up">
        <div className="gsap-section">
          <CTASection />
        </div>
      </ScrollSection>

      <Footer />
    </main>
  );
}
