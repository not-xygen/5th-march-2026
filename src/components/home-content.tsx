"use client";

import HeroSection from "@/components/hero-section";
import TimelineSection from "@/components/timeline-section";
import GallerySection from "@/components/gallery-section";
import LetterSection from "@/components/letter-section";
import FinalSurpriseSection from "@/components/final-surprise-section";

export default function HomeContent() {
  return (
    <main className="w-full relative bg-transparent selection:bg-primary-300 selection:text-foreground">
      {/* 
        We removed the strict snap point constraints to allow smooth
        parallax scrolling and better mobile experience. Fixed height
        snapping often breaks on mobile browsers with dynamic toolbars.
      */}
      <HeroSection />
      
      <TimelineSection />
      
      <GallerySection />
      
      <LetterSection />
      
      <FinalSurpriseSection />
    </main>
  );
}
