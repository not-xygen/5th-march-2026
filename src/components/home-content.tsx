"use client";

import FlowerSection from "@/components/flower-section";
import LetterSection from "@/components/letter-section";
import GallerySection from "@/components/gallery-section";
import ContactSection from "@/components/contact-section";

export default function HomeContent() {
  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory">
      <section className="h-screen snap-start bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200 flex items-center justify-center overflow-hidden relative">
        <LetterSection />
      </section>

      <section className="h-screen snap-start flex items-center justify-center">
        <FlowerSection />
      </section>

      <section className="h-screen snap-start bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200 flex items-center justify-center overflow-hidden relative">
        <GallerySection />
      </section>

      <section className="h-screen snap-start bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200 flex items-center justify-center overflow-hidden relative">
        <ContactSection />
      </section>
    </div>
  );
}
