"use client";

import { useState, useRef, useEffect } from "react";
import { Music, Music2 } from "lucide-react";
import { motion } from "framer-motion";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element on client side
    audioRef.current = new Audio("/music/bg-music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play().catch((e) => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      onClick={togglePlay}
      className="fixed bottom-6 left-6 z-50 p-3 rounded-full glass-card hover:bg-white/60 dark:hover:bg-black/60 transition-colors duration-300 flex items-center justify-center group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle Music"
    >
      {isPlaying ? (
        <Music className="w-6 h-6 text-primary-600 dark:text-primary-300 animate-pulse" />
      ) : (
        <Music2 className="w-6 h-6 text-gray-400 dark:text-gray-500" />
      )}
      
      {/* Tooltip */}
      <span className="absolute left-14 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 dark:bg-black/80 px-2 py-1 rounded text-sm text-foreground whitespace-nowrap pointer-events-none">
        {isPlaying ? "Pause Music" : "Play Music"}
      </span>
    </motion.button>
  );
}
