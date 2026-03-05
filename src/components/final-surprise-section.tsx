"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useMemo } from "react";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";

export default function FinalSurpriseSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ['#fbcfe8', '#fce7f3', '#f472b6', '#a855f7']
        }));
        confetti(Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ['#fbcfe8', '#db2777', '#f472b6', '#c084fc']
        }));
      }, 250);
    }
  }, [isInView]);

  const hearts = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      xStart: Math.random() * 100,
      scale: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 2,
      xOffset: Math.random() > 0.5 ? 50 : -50
    }));
  }, []);

  return (
    <section ref={containerRef} className="min-h-screen py-32 px-4 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative Floating Hearts */}
      {isInView && (
        <>
          {hearts.map((heart: { id: number; xStart: number; scale: number; duration: number; delay: number; xOffset: number }) => (
            <motion.div
              key={heart.id}
              className="absolute pointer-events-none"
              initial={{ 
                y: "100vh", 
                x: `${heart.xStart}vw`,
                opacity: 0,
                scale: heart.scale
              }}
              animate={{ 
                y: "-10vh",
                opacity: [0, 1, 1, 0],
                x: `calc(${heart.xStart}vw + ${heart.xOffset}px)`
              }}
              transition={{ 
                duration: heart.duration,
                ease: "linear",
                delay: heart.delay,
                repeat: Number.POSITIVE_INFINITY
              }}
            >
              <Heart className="text-primary-400 fill-primary-400 opacity-30 w-8 h-8" />
            </motion.div>
          ))}
        </>
      )}

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="text-center z-10 glass-card p-12 md:p-20 rounded-full flex flex-col items-center justify-center relative border-[8px] border-white/20 dark:border-white/5"
      >
        <div className="absolute inset-0 bg-primary-100/50 dark:bg-primary-900/30 rounded-full blur-xl -z-10" />
        
        <h2 className="text-5xl md:text-8xl font-serif text-primary-600 dark:text-primary-400 font-bold drop-shadow-lg mb-6 leading-tight">
          Forever Yours
        </h2>
        <p className="text-xl md:text-2xl text-foreground/80 font-sans font-medium tracking-wide">
          I Love You! ✨
        </p>
      </motion.div>
    </section>
  );
}
