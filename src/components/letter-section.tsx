"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { Flower } from "./flower";

export default function LetterSection() {
  const flowers = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: `letter-flower-${i}`,
        x: ((i * 137) % 1000) - 200,
        y: 500 + ((i * 91) % 300),
        scale: 0.5 + (((i * 29) % 100) / 100),
        rotate: ((i * 13) % 40) - 20,
        delay: (i % 7) * 0.3,
      })),
    []
  );

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 800">
        <title>Flower</title>
        <defs>
          <radialGradient id="petalGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="cyan" />
            <stop offset="100%" stopColor="lightcyan" />
          </radialGradient>
          <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="darkcyan" />
            <stop offset="100%" stopColor="cyan" />
          </linearGradient>
        </defs>

        {/* Banyak bunga di bawah layar */}
        {flowers.map((flower) => (
          <motion.g
            key={flower.id}
            initial={{ scale: 0, opacity: 0, rotate: 0 }}
            animate={{ scale: flower.scale, opacity: 1, rotate: flower.rotate }}
            transition={{ duration: 1, delay: flower.delay }}>
            <Flower x={flower.x} y={flower.y} />
          </motion.g>
        ))}
      </svg>

      {/* Surat Ulang Tahun */}
      <motion.div
        className="absolute w-11/12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 bg-white p-8 rounded-lg shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2 }}>
        <h1 className="text-5xl md:text-7xl font-bold text-rose-700 drop-shadow-lg">
          Happy Birthday Sayangkuuuu Ayadipaa!
        </h1>
        <p className="mt-4 text-xl md:text-lg text-gray-800">
          Ayadipa sayangku! <br /> Hari ini aku bikin bouquet digital ini khusus
          buat kamu, si kecil imut yang selalu bikin aku gemes setiap hari. Kamu
          itu spesial banget, tau nggak? Auramu selalu gede dan hot banget,
          bikin aku nggak bisa berhenti kagum sama kamu. Kadang gamau dengerin
          aku, tapi justru itu yang bikin aku tambah sayang—karena di balik
          sifatmu yang kuat itu, aku tau kamu sayang banget sama aku. 22 tahun
          ini adalah bukti kamu tumbuh jadi cewek yang nggak cuma cantik luar
          dalam, tapi juga penuh cinta dan keunikan. Semoga di umur baru ini,
          semua mimpi-mimpi dipa jadi nyata, dan i will always be here with you,
          ngingetin kamu kalo lupa, dan pelukin kamu kalo lagi ngambek. I love
          you so muchhhh, Ayadipa, selamat ulang tahun dari aku yang selalu jadi
          orang nomor satuu kamuuu, Dapa Kentang!
        </p>
      </motion.div>
    </div>
  );
}
