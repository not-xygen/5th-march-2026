"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const timelineEvents = [
  {
    date: "A moment to remember",
    title: "Beautiful Memories",
    description: "Every second with you is a blessing that I cherish deeply.",
    image: "/images/0841eec7-79a9-413e-b357-6f388ea498f0.JPG",
    align: "left",
  },
  {
    date: "Unforgettable smiles",
    title: "Always Together",
    description: "Your smile is the brightest thing in my world.",
    image: "/images/0f9080d1-6d42-49d0-907f-cb80ef256bb5.JPG",
    align: "right",
  },
  {
    date: "Cherished days",
    title: "Endless Love",
    description: "Just looking at you makes me realize how lucky I am.",
    image: "/images/12331248-1ca1-41ca-a39e-e6ea9e60da3b.JPG",
    align: "left",
  },
  {
    date: "Adventures",
    title: "Journey with you",
    description: "Growing together and sharing our little adventures.",
    image: "/images/9da944b5-4d97-47d8-a290-e29e22b108a6.JPG",
    align: "right",
  },
  {
    date: "Today and Tomorrow",
    title: "Happy Birthday",
    description: "I can't wait for all the beautiful tomorrows we'll share.",
    image: "/images/IMG_1949.JPG",
    align: "left",
  },
];

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  image: string;
  align: string;
}

const TimelineCard = ({ event }: { event: TimelineEvent }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["0 1", "1.2 1"],
  });

  const xPos = event.align === "left" ? -50 : 50;
  const x = useTransform(scrollYProgress, [0, 1], [xPos, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  // Mobile always slides from bottom
  const yMobile = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <div ref={cardRef} className={`w-full flex items-center justify-center md:justify-${event.align === "left" ? "start" : "end"} mb-24 relative`}>
      {/* Center line connector (desktop only) */}
      <div className="hidden md:block absolute left-1/2 top-1/2 w-8 border-t-2 border-dashed border-primary-300 dark:border-primary-700 -translate-y-1/2 z-0">
        <div className={`absolute w-3 h-3 bg-primary-500 rounded-full top-1/2 -translate-y-1/2 ${event.align === "left" ? "-right-1.5" : "-left-1.5"}`} />
      </div>

      <motion.div
        style={{ opacity, scale }}
        className="w-[90%] md:w-[45%] relative z-10 md:hidden"
      >
        <motion.div style={{ y: yMobile, opacity }} className="glass-card p-6 md:p-8 rounded-2xl flex flex-col shadow-xl">
           <InnerCardContent event={event} />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x, opacity, scale }}
        className="w-[90%] md:w-[45%] relative z-10 hidden md:block"
      >
        <div className="glass-card p-6 md:p-8 rounded-2xl flex flex-col shadow-xl origin-bottom transition-transform duration-500 hover:rotate-1 hover:scale-[1.02]">
          <InnerCardContent event={event} />
        </div>
      </motion.div>
    </div>
  );
};

const InnerCardContent = ({ event }: { event: TimelineEvent }) => (
  <>
    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-6 shadow-inner bg-white/50">
      <Image
        src={event.image}
        alt={event.title}
        fill
        className="object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
      />
    </div>
    <span className="text-primary-500 font-medium tracking-wider text-sm mb-2">{event.date}</span>
    <h3 className="text-2xl font-serif font-bold text-foreground mb-3">{event.title}</h3>
    <p className="text-foreground/70 leading-relaxed font-sans">{event.description}</p>
  </>
);

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="timeline" className="relative w-full py-32 px-4 md:px-0 overflow-hidden">
      <div className="max-w-6xl mx-auto relative" ref={containerRef}>
        
        {/* Title */}
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-700 dark:text-primary-300 mb-4 inline-block">
            Our Journey
          </h2>
          <div className="h-1 w-24 bg-primary-300 mx-auto rounded-full" />
        </div>

        {/* Center Line (Desktop) */}
        <div className="absolute left-1/2 top-48 bottom-0 w-0.5 bg-primary-200 dark:bg-primary-900/50 hidden md:block -translate-x-1/2">
          <motion.div 
            style={{ height }} 
            className="w-full bg-gradient-to-b from-primary-400 to-primary-600 rounded-full" 
          />
        </div>

        {/* Timeline Events */}
        <div className="relative z-10 w-full">
          {timelineEvents.map((event) => (
            <TimelineCard key={event.title} event={event} />
          ))}
        </div>
        
      </div>
    </section>
  );
}
