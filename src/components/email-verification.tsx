"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Lock, Heart, ArrowRight } from "lucide-react";

export default function EmailVerification() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        window.location.reload();
        return;
      }

      const payload = (await response.json().catch(() => null)) as
        | { error?: string }
        | null;
      setError(payload?.error ?? "Oops, kayaknya ada yang salah. Coba lagi ya sayang.");
    } catch {
      setError("Duh, jaringannya lagi ngambek nih. Coba lagi ya.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-background">
      {/* Soft Ambient Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] min-w-[300px] min-h-[300px] rounded-full bg-primary-200/30 blur-[100px]" />
        <div className="absolute top-[40%] -right-[10%] w-[40vw] h-[40vw] min-w-[300px] min-h-[300px] rounded-full bg-purple-200/30 blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-[90%] max-w-md p-8 sm:p-10 rounded-3xl backdrop-blur-xl bg-white/70 dark:bg-black/50 border border-white/40 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(236,72,153,0.15)] group"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary-400 to-purple-500 p-1 shadow-xl flex items-center justify-center">
            <div className="w-full h-full bg-white dark:bg-black rounded-full flex items-center justify-center">
              <Lock className="w-6 h-6 text-primary-500" />
            </div>
          </div>
        </div>

        <div className="text-center mt-6 mb-8">
          <h1 className="text-3xl font-serif font-bold text-foreground mb-3 text-glow transition-all">
            Special Delivery <Heart className="inline w-6 h-6 text-primary-500 fill-primary-500 animate-pulse ml-1" />
          </h1>
          <p className="text-sm font-sans text-foreground/70 leading-relaxed px-4">
            Cuma buat Dipa. Masukin email kamu buat buka kejutannya ya!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group/input">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukin email kamu..."
              className="w-full px-5 py-4 bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400 transition-all text-foreground placeholder:text-gray-400 font-sans"
              required
              disabled={isSubmitting}
            />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-400 to-purple-500 opacity-0 group-focus-within/input:opacity-20 blur-md -z-10 transition-opacity duration-500" />
          </div>

          <motion.button
            type="submit"
            className="w-full relative overflow-hidden bg-primary-500 hover:bg-primary-600 text-white font-medium py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-primary-500/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group/btn"
            disabled={isSubmitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 flex items-center gap-2 tracking-wide">
              {isSubmitting ? "Lagi jalan bentar..." : "Buka Kejutannya"}
              {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />}
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />
          </motion.button>
        </form>

        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: error ? 1 : 0, height: error ? "auto" : 0 }}
          className="mt-4 overflow-hidden"
        >
          <p className="text-sm font-sans text-center text-red-500 bg-red-50 dark:bg-red-950/30 py-2 px-3 rounded-lg border border-red-100 dark:border-red-900/50">
            {error}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
