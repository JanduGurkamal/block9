"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { storyChapters } from "@/lib/data";

interface WhyStoryBackgroundProps {
  smoothProgress: MotionValue<number>;
  activeIndex: number;
}

export function WhyStoryBackground({
  smoothProgress,
  activeIndex,
}: WhyStoryBackgroundProps) {
  const chapter = storyChapters[activeIndex];
  const gridY = useTransform(smoothProgress, [0, 1], [0, 80]);
  const ambientX = useTransform(smoothProgress, [0, 1], ["65%", "35%"]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[#030305]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background/80" />

      <motion.div
        key={chapter.id}
        className="absolute inset-0 transition-opacity duration-700"
        initial={false}
        animate={{ opacity: 1 }}
        style={{
          background: useTransform(
            ambientX,
            (x) =>
              `radial-gradient(ellipse 70% 55% at ${x} 42%, ${chapter.accent}14, transparent 58%)`
          ),
        }}
      />

      <motion.div style={{ y: gridY }} className="absolute inset-0 opacity-45">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.045) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.045) 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 90% 70% at 55% 45%, black 0%, transparent 72%)",
          }}
        />
      </motion.div>

      <motion.div
        className="absolute top-1/3 right-[8%] h-[420px] w-[420px] rounded-full blur-[120px]"
        animate={{ opacity: [0.2, 0.38, 0.2] }}
        transition={{ duration: 7, repeat: Infinity }}
        style={{ backgroundColor: `${chapter.accent}18` }}
      />

      <div
        className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
        }}
      />

      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-0.5 w-0.5 rounded-full bg-blue-300/35"
          style={{ left: `${8 + (i * 7) % 88}%`, top: `${12 + (i * 9) % 78}%` }}
          animate={{ opacity: [0.08, 0.45, 0.08], y: [0, -16, 0] }}
          transition={{ duration: 4 + (i % 3), delay: i * 0.28, repeat: Infinity }}
        />
      ))}

      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
