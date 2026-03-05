"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const photos = [
  "/images/0841eec7-79a9-413e-b357-6f388ea498f0.JPG",
  "/images/0f9080d1-6d42-49d0-907f-cb80ef256bb5.JPG",
  "/images/12331248-1ca1-41ca-a39e-e6ea9e60da3b.JPG",
  "/images/9da944b5-4d97-47d8-a290-e29e22b108a6.JPG",
  "/images/IMG_1949.JPG",
  "/images/IMG_3152.jpg",
  "/images/IMG_3481.jpg",
  "/images/IMG_3520.jpg",
  "/images/IMG_3648.jpg",
  "/images/IMG_3839.jpg",
  "/images/IMG_3923.jpg",
  "/images/IMG_3983.jpg",
  "/images/IMG_4119.jpg",
  "/images/IMG_4318.jpg",
  "/images/IMG_4345.jpg",
  "/images/IMG_5299.jpg",
  "/images/IMG_5813.jpg",
  "/images/a159bdc8-7cf3-4370-a4c6-86ea71a487c6.JPG",
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="min-h-screen py-32 px-4 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="text-center mb-16"
        >
          <span className="text-primary-500 font-medium tracking-widest text-sm uppercase">Snapshots of Us</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mt-2">
            A Million Little Things
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="columns-2 md:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
          {photos.map((src, index) => (
            <motion.div
              // biome-ignore lint/suspicious/noArrayIndexKey: <intended>
              key={index}
              className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer break-inside-avoid shadow-lg group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedImage(src)}
            >
              <Image
                src={src}
                alt={`Memory ${index + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay" />
            </motion.div>
          ))}
        </div>

        {/* Image Preview Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="fixed inset-0 bg-background/90 backdrop-blur-xl flex items-center justify-center z-[110] p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                className="relative w-full max-w-5xl aspect-square md:aspect-video rounded-3xl overflow-hidden shadow-2xl glass-card border border-white/10 p-2"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-black/5 dark:bg-white/5">
                  <Image
                    src={selectedImage}
                    alt="Selected Memory"
                    fill
                    className="object-contain drop-shadow-2xl"
                  />
                </div>
                
                <button 
                  type="button"
                  className="absolute top-6 right-6 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors shadow-lg backdrop-blur-md"
                  onClick={() => setSelectedImage(null)}
                >
                  ✕
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
