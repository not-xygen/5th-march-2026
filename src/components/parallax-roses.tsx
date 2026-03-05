"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function ParallaxRoses() {
  const { scrollY } = useScroll();
  const [windowHeight, setWindowHeight] = useState(1000); // Default to avoid SSR issues

  useEffect(() => {
    setWindowHeight(document.documentElement.scrollHeight);
    const handleResize = () => setWindowHeight(document.documentElement.scrollHeight);
    
    // Slight delay to ensure content is loaded
    setTimeout(handleResize, 500);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Generate deterministic petals to prevent hydration mismatch
  const petals = Array.from({ length: 25 }).map((_, i) => {
    // We use seeded pseudo-random values based on index to keep it consistent 
    // between server and client rendering while still looking random
    const xPositions = [10, 85, 25, 60, 40, 95, 15, 75, 5, 50, 80, 20, 90, 30, 70, 45, 65, 35, 55, 100, 12, 88, 22, 66, 42];
    const initialRotations = [45, -20, 110, -60, 15, 80, -45, 30, -90, 120, -10, 65, -35, 100, -75, 50, -5, 130, -50, 25, 95, -85, 40, -15, 70];
    const scales = [0.8, 1.2, 0.6, 1.0, 0.9, 1.1, 0.7, 1.3, 0.8, 1.05, 0.95, 1.15, 0.65, 1.25, 0.85, 0.75, 1.4, 0.5, 0.8, 1.5, 0.9, 1.1, 1.0, 0.7, 1.2];
    
    // Spread them unevenly across the total document height
    const topPositionPercent = (i / 25) * 90 + (i % 3) * 2; 

    return {
      id: i,
      left: xPositions[i],
      top: topPositionPercent,
      rotation: initialRotations[i],
      scale: scales[i],
      speed: 1 + (i % 4) * 0.5, // Parallax speed multiplier
    };
  });

  return (
    <div className="absolute top-0 left-0 w-full z-[1] pointer-events-none overflow-hidden" style={{ height: `${windowHeight}px` }}>
      {petals.map((petal) => {
        // Calculate the absolute top pixel value dynamically
        const topPx = (petal.top / 100) * windowHeight;
        
        // Each petal moves at a slightly different speed relative to scroll
        const yOffset = useTransform(
          scrollY, 
          [0, windowHeight], 
          [0, windowHeight * 0.3 * petal.speed] // The rose moves up to 30% faster/slower than scroll
        );
        
        // Add a gentle rotation based on scroll distance
        const rotationTransform = useTransform(
          scrollY, 
          [0, windowHeight], 
          [petal.rotation, petal.rotation + (petal.speed * 300)]
        );

        return (
          <motion.div
            key={petal.id}
            className="absolute drop-shadow-2xl mix-blend-multiply opacity-80 dark:opacity-60 dark:mix-blend-normal"
            style={{
              left: `${petal.left}%`,
              top: `${topPx}px`,
              y: yOffset,
              rotate: rotationTransform,
              scale: petal.scale,
              // Apply a CSS blur filter to make the green blend out perfectly if edges exist
              filter: `blur(${petal.scale < 0.9 ? '4px' : '0px'})`, 
            }}
          >
            <div className="relative w-16 h-16 md:w-24 md:h-24">
              <Image
                src="/images/red_rose_petal.png"
                alt="Floating Rose Petal"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 64px, 96px"
                // Adding a hue-rotate helps cut out the green entirely via CSS if needed, 
                // but setting priority helps load the asset early.
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
