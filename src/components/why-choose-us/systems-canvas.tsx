"use client";

import {
  motion,
  useMotionTemplate,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { chapterVisualOpacity } from "@/components/why-choose-us/use-story-progress";
import { EngineeringDashboard } from "@/components/why-choose-us/engineering-dashboard";
import { storyChapters } from "@/lib/data";

interface SystemsCanvasProps {
  smoothProgress: MotionValue<number>;
  activeIndex: number;
}

export function SystemsCanvas({
  smoothProgress,
  activeIndex,
}: SystemsCanvasProps) {
  const chapter = storyChapters[activeIndex];

  return (
    <div className="w-full lg:w-[26rem] lg:max-w-[26rem] lg:shrink-0">
      <div className="relative mx-auto h-[280px] w-full max-w-[26rem] sm:h-[300px] lg:mx-0 lg:h-[320px]">
        <motion.div
          key={chapter.id}
          className="pointer-events-none absolute -inset-3 -z-10 rounded-2xl blur-[50px]"
          initial={false}
          animate={{ opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 6, repeat: Infinity }}
          style={{
            background: `radial-gradient(ellipse at 50% 50%, ${chapter.glow}, transparent 70%)`,
          }}
        />

        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#07070c]/95 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.75)]">
          <div className="flex shrink-0 items-center justify-between border-b border-white/[0.06] px-4 py-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/28">
              Systems · {chapter.label}
            </span>
            <motion.span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: chapter.accent }}
              animate={{ opacity: [0.35, 0.9, 0.35] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </div>

          <div
            className="relative min-h-0 flex-1"
            style={{
              backgroundImage: `
                linear-gradient(rgba(59,130,246,0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px)
              `,
              backgroundSize: "20px 20px",
            }}
          >
            {storyChapters.map((ch, index) => (
              <VisualStep
                key={ch.id}
                index={index}
                smoothProgress={smoothProgress}
                visual={ch.visual}
                accent={ch.accent}
                isActive={activeIndex === index}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function VisualStep({
  index,
  smoothProgress,
  visual,
  accent,
  isActive,
}: {
  index: number;
  smoothProgress: MotionValue<number>;
  visual: (typeof storyChapters)[0]["visual"];
  accent: string;
  isActive: boolean;
}) {
  const { input, output } = chapterVisualOpacity(index);
  const opacity = useTransform(smoothProgress, input, output);
  const scale = useTransform(smoothProgress, input, output.map((o) => 0.96 + o * 0.04));
  const y = useTransform(smoothProgress, input, output.map((o) => (1 - o) * 16));
  const blur = useTransform(smoothProgress, input, output.map((o) => (1 - o) * 4));
  const filterBlur = useMotionTemplate`blur(${blur}px)`;

  return (
    <motion.div
      className="absolute inset-0 p-3 will-change-transform"
      style={{
        opacity,
        scale,
        y,
        filter: filterBlur,
        zIndex: isActive ? 10 : index,
      }}
    >
      <div
        className="h-full w-full rounded-lg"
        style={{ boxShadow: `inset 0 0 48px ${accent}12` }}
      >
        <EngineeringDashboard type={visual} active={isActive} />
      </div>
    </motion.div>
  );
}
