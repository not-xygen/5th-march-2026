"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const photos = [
  "/images/image1.jpg",
  "/images/image2.jpg",
  "/images/image3.jpg",
  "/images/image4.jpg",
  "/images/image6.jpg",
  "/images/image5.jpg",
  "/images/image7.jpg",
  "/images/image9.jpg",
  "/images/image10.jpg",
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="min-h-screen rounded-2xl bg-gray-100 flex flex-col items-center justify-center py-12">
      <h2 className="text-4xl font-bold text-gray-800 mb-8">
        💖 Our Memories 💖
      </h2>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 px-4 md:px-12">
        {photos.map((src, index) => (
          <motion.div
            // biome-ignore lint/suspicious/noArrayIndexKey: <intended>
            key={index}
            className="relative w-40 h-40 md:w-52 md:h-52 overflow-hidden rounded-lg cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedImage(src)}>
            <Image
              src={src}
              alt={`Memory ${index + 1}`}
              fill
              className="object-cover"
            />
          </motion.div>
        ))}
      </div>

      {/* Image Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}>
            <motion.div
              className="relative w-[90%] md:w-[60%] h-[70%] md:h-[80%] rounded-lg overflow-hidden"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}>
              <Image
                src={selectedImage}
                alt="Selected Memory"
                fill
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
