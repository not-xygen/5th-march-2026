 "use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { Flower } from "./flower";

export default function FlowerSection() {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 15 }, (_, i) => ({
        id: `sparkle-${i}`,
        cx: ((i * 73) % 300) + 0.5,
        cy: ((i * 109) % 500) + 0.5,
        delay: (i % 10) * 0.2,
      })),
    []
  );

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center relative bg-gradient-to-b from-purple-100 to-pink-200 overflow-hidden">
      {/* SVG Bunga */}
      <svg width="300" height="500" viewBox="0 0 300 500" className="z-10">
        <title>Flower Bouquet</title>
        <defs>
          <linearGradient id="stemGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="darkgreen" />
            <stop offset="100%" stopColor="lightgreen" />
          </linearGradient>
        </defs>

        {/* Bunga (Di tengah) */}
        <Flower x={150} y={160} />

        {/* Sparkles */}
        {sparkles.map((sparkle) => (
          <motion.circle
            key={sparkle.id}
            cx={sparkle.cx}
            cy={sparkle.cy}
            r="3"
            fill="yellow"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 2,
              delay: sparkle.delay,
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
        ))}
      </svg>

      {/* Teks Romantis */}
      <motion.div
        className="absolute bottom-12 text-center text-gray-900 text-lg md:text-xl font-semibold bg-white px-6 py-3 rounded-lg shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2 }}>
        Ini bunga buat kamu, Dipa 💐
      </motion.div>
    </div>
  );
}
