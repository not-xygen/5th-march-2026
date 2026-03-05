"use client";

import { motion } from "framer-motion";
import { useState } from "react";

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
      setError(payload?.error ?? "Terjadi kesalahan. Coba lagi ya.");
    } catch {
      setError("Terjadi kesalahan jaringan. Coba lagi ya.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-rose-700 mb-4">
          Ada yang spesiallll nih!
        </h1>
        <p className="text-gray-600 mb-6">Masukin emailmu untuk kejutan!</p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 mb-4 text-stone-500 border-stone-200"
            required
            disabled={isSubmitting}
          />
          <button
            type="submit"
            className="w-full bg-rose-500 text-white p-3 rounded-md hover:bg-rose-600 transition disabled:opacity-60"
            disabled={isSubmitting}>
            {isSubmitting ? "Memeriksa..." : "Bukaaa"}
          </button>
        </form>
        {error && <p className="text-red-500 mt-4">{error}</p>}
      </motion.div>
    </section>
  );
}
