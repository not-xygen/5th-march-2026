"use client";

import { motion } from "framer-motion";

export default function BackgroundEffects() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(244,114,182,0.1),rgba(255,255,255,0))]" />
      
      {/* Animated soft glowing orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] min-w-[300px] min-h-[300px] bg-primary-200/20 dark:bg-primary-900/20 rounded-full blur-[100px]"
        animate={{
          x: [0, 50, 0, -50, 0],
          y: [0, 30, -30, 0, 0],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] min-w-[400px] min-h-[400px] bg-purple-200/20 dark:bg-purple-900/20 rounded-full blur-[120px]"
        animate={{
          x: [0, -40, 0, 40, 0],
          y: [0, -50, 50, 0, 0],
        }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
    </div>
  );
}
