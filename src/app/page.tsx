"use client";

import React from "react";
import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { StudentFeatures } from "@/components/landing/student-features";
import { DeveloperFeatures } from "@/components/landing/developer-features";
import { ProductivityFeatures } from "@/components/landing/productivity-features";
import { WhyNexus } from "@/components/landing/why-nexus";
import { Testimonials } from "@/components/landing/testimonials";
import { FAQ } from "@/components/landing/faq";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";
import { AnimatedBackground } from "@/components/background/animated-background";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-ivory text-text overflow-hidden">
      {/* Immersive background layer */}
      <AnimatedBackground />

      {/* Main landing container */}
      <div className="relative z-10 flex flex-col w-full">
        {/* Navigation */}
        <Navbar />

        {/* Hero Section */}
        <Hero />

        {/* Core feature cards */}
        <Features />

        {/* Simple workflow pipeline */}
        <HowItWorks />

        {/* Dedicated Student Module */}
        <StudentFeatures />

        {/* Dedicated Engineering Module */}
        <DeveloperFeatures />

        {/* Integrated Productivity Widgets */}
        <ProductivityFeatures />

        {/* Why Nexus Values */}
        <WhyNexus />

        {/* Reviews Carousel */}
        <Testimonials />

        {/* FAQs Accordion */}
        <FAQ />

        {/* Beautiful CTA Banner */}
        <CTASection />

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}
