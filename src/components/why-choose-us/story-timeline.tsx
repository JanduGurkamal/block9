"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { storyChapters } from "@/lib/data";
import { cn } from "@/lib/utils";

interface StoryTimelineProps {
  smoothProgress: MotionValue<number>;
  onSelect: (index: number) => void;
}

export function StoryTimeline({ smoothProgress, onSelect }: StoryTimelineProps) {
  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <nav
      aria-label="Story progress"
      className="flex h-[min(300px,42vh)] w-16 flex-col items-center justify-center"
    >
      <div className="relative flex h-full w-8 flex-col items-center">
        {/* Track */}
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/[0.07]" />

        {/* Fill */}
        <motion.div
          className="absolute top-0 left-1/2 w-px -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-indigo-500/80 via-cyan-500/70 to-violet-500/80"
          style={{ height: lineHeight }}
        />

        {/* Bullets */}
        <div className="relative flex h-full w-full flex-col justify-between py-1">
          {storyChapters.map((chapter, i) => (
            <TimelineBullet
              key={chapter.id}
              index={i}
              chapter={chapter}
              total={storyChapters.length}
              smoothProgress={smoothProgress}
              onSelect={() => onSelect(i)}
            />
          ))}
        </div>
      </div>
    </nav>
  );
}

function TimelineBullet({
  index,
  chapter,
  total,
  smoothProgress,
  onSelect,
}: {
  index: number;
  chapter: (typeof storyChapters)[0];
  total: number;
  smoothProgress: MotionValue<number>;
  onSelect: () => void;
}) {
  const step = 1 / total;
  const start = index * step;
  const mid = start + step * 0.5;
  const end = Math.min((index + 1) * step, 1);

  const completion = useTransform(smoothProgress, [start, end], [0.35, 1]);
  const active = useTransform(
    smoothProgress,
    [start, mid - step * 0.1, mid + step * 0.1, end],
    [0, 0, 1, 0.25]
  );
  const scale = useTransform(smoothProgress, [start, mid, end], [1, 1.08, 1]);

  return (
    <button
      type="button"
      onClick={onSelect}
      title={`${chapter.chapter} ${chapter.label}`}
      aria-label={`${chapter.chapter} ${chapter.label}`}
      aria-current={undefined}
      className="group flex flex-col items-center gap-2 py-1"
    >
      <motion.span
        className={cn(
          "relative flex h-2.5 w-2.5 items-center justify-center rounded-full border",
          "border-white/15 bg-white/[0.04]"
        )}
        style={{ scale }}
      >
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ backgroundColor: chapter.accent, opacity: active }}
        />
        <motion.span
          className="relative h-1.5 w-1.5 rounded-full bg-white"
          style={{ opacity: completion }}
        />
      </motion.span>

      <motion.span
        className="font-mono text-[8px] uppercase tracking-widest text-white/25"
        style={{ opacity: active }}
      >
        {chapter.chapter}
      </motion.span>
    </button>
  );
}
