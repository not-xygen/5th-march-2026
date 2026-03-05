"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const letterContent = `Halo Ayadipa sayangku!
Bouquet digital ini aku bikin spesial banget buat ngerayain hari lahir kamu. Gemes banget ngeliat kamu yang selalu sukses bikin aku kagum setiap harinya. Aura kamu tuh luar biasa, selalu cantik dan keren banget yang bikin aku makin jatuh cinta.

Walaupun kadang suka bawel dan susah dibilangin, anehnya itu yang justru bikin aku tambah sayang—karena aku tau di balik ketegasan kamu, ada hati yang super lembut dan penuh sayang buat aku. Perjalanan 23 tahun ini bener-bener ngebuktiin kalo kamu udah tumbuh jadi wanita hebat yang nggak cantiknya aja yang nambah, tapi juga penuh keunikan dan rasa peduli.

Aku juga mau minta maaf ya sayang, belakangan ini lagi banyak kesulitan dan mungkin aku keliatannya kayak cuek atau nggak peduli. Padahal aslinya, aku peduli banget sama kamu dan selalu mikirin kamu. 

Di umur yang baru ini, aku cuma berdoa semoga semua impian Dipa pelan-pelan terwujud. Ingat ya, I will always be here with you—bakal terus ngingetin kalau kamu lagi lupa, dan selalu siap sedia kasih pelukan paling hangat tiap kamu lagi ngambek.

I love you so muchhhh, Ayadipa! Selamat ulang tahun yang ke-23 dari aku, orang nomor satumu yang paling ganteng, Dapa Kentang!`;

const TypewriterText = ({ text, start }: { text: string; start: boolean }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (!start) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 40); // Slightly slower for better reading

    return () => clearInterval(interval);
  }, [text, start]);

  return (
    <p className="font-sans whitespace-pre-wrap text-foreground/80 leading-relaxed text-base md:text-lg">
      {displayedText}
      {start && displayedText.length < text.length && (
        <span className="animate-pulse shadow-glow">|</span>
      )}
    </p>
  );
};

export default function LetterSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-200px" });

  return (
    <section className="min-h-screen py-32 px-4 flex items-center justify-center relative z-10">
      <div className="absolute inset-0 bg-gradient-to-t from-primary-200/50 to-background/0 dark:from-primary-900/20 -z-10" />
      
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, scale: 0.95, y: 50 }}
        animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full max-w-3xl glass-card rounded-3xl p-8 md:p-14 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 to-purple-500" />
        
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mb-10"
        >
          <span className="text-primary-500 font-medium tracking-widest text-sm uppercase mb-3 block">A Letter For You</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Happy 23rd Birthday ❤️
          </h2>
        </motion.div>

        <div className="relative z-10 bg-white/40 dark:bg-black/40 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-white/20">
          <TypewriterText text={letterContent} start={isInView} />
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-10 -right-10 text-primary-200 dark:text-primary-800/30 w-40 h-40 blur-3xl pointer-events-none" />
      </motion.div>
    </section>
  );
}
