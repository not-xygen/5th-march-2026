"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "6281251810907"; // Ganti dengan nomor kamu tanpa '+'

export default function ContactSection() {
  const [request, setRequest] = useState("");

  const handleWhatsAppRedirect = () => {
    const message = encodeURIComponent(`Emmm, ${request}`);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-purple-200 to-pink-200 px-6">
      <motion.div
        className="bg-white p-6 md:p-10 rounded-lg shadow-lg text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Dipaaaa sayangg terakhir niii! 😊
        </h2>
        <p className="text-gray-600 mb-6">
          Dapa gasempet buat pertanyaan-pertanyaan HAHAHA. Gomen Dapa lambat 😅.
          Tapi tulis aja permintaan dipa apah dibawah, nanti langsung pencet
          kirimmmmm
        </p>
        <input
          type="text"
          className="w-full p-3 border rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-rose-500 mb-4"
          placeholder="Mau kentang 😘"
          value={request}
          onChange={(e) => setRequest(e.target.value)}
        />

        <motion.button
          className="w-full flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-lg text-lg font-semibold hover:bg-green-600 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleWhatsAppRedirect}>
          <FaWhatsapp size={24} />
          Kirimmm
        </motion.button>
      </motion.div>
    </section>
  );
}
