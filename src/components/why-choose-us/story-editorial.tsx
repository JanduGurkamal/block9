"use client";

import {
  motion,
  useMotionTemplate,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { chapterOpacity } from "@/components/why-choose-us/use-story-progress";
import { storyChapters } from "@/lib/data";

interface StoryEditorialProps {
  smoothProgress: MotionValue<number>;
  activeIndex: number;
  segmentProgress: number;
}

export function StoryEditorial({
  smoothProgress,
  activeIndex,
  segmentProgress,
}: StoryEditorialProps) {
  const introLine = useTransform(smoothProgress, [0, 0.1], [0, 1]);

  return (
    <article className="relative w-full min-w-0">
      {/* Static section header — clear hierarchy */}
      <header className="mb-10 max-w-[38rem] sm:mb-12 lg:mb-14">
        <motion.div
          className="mb-8 h-px w-24 origin-left bg-gradient-to-r from-indigo-500/60 to-transparent"
          style={{ scaleX: introLine }}
        />

        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-cyan-400/70">
          Why Block9
        </p>

        <h2 className="mt-6 text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem] xl:text-[3.25rem]">
          Built for teams who{" "}
          <span className="gradient-text-accent">ship at scale</span>
        </h2>

      </header>

      {/* Active chapter — generous vertical rhythm */}
      <div className="relative min-h-[300px] sm:min-h-[320px] lg:min-h-[360px]">
        {storyChapters.map((chapter, index) => (
          <EditorialStep
            key={chapter.id}
            chapter={chapter}
            index={index}
            smoothProgress={smoothProgress}
            isActive={activeIndex === index}
            segmentProgress={activeIndex === index ? segmentProgress : 0}
          />
        ))}
      </div>
    </article>
  );
}

function EditorialStep({
  chapter,
  index,
  smoothProgress,
  isActive,
  segmentProgress,
}: {
  chapter: (typeof storyChapters)[0];
  index: number;
  smoothProgress: MotionValue<number>;
  isActive: boolean;
  segmentProgress: number;
}) {
  const { input, output } = chapterOpacity(index);
  const opacity = useTransform(smoothProgress, input, output);
  const y = useTransform(smoothProgress, input, output.map((o) => (1 - o) * 20));
  const blur = useTransform(smoothProgress, input, output.map((o) => (1 - o) * 6));
  const filterBlur = useMotionTemplate`blur(${blur}px)`;

  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-start pt-2 will-change-transform"
      style={{
        opacity,
        y,
        filter: filterBlur,
        pointerEvents: isActive ? "auto" : "none",
      }}
    >
      {/* 4. Active chapter label */}
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/35">
        <span style={{ color: chapter.accent }}>{chapter.chapter}</span>
        <span className="mx-2 text-white/20">·</span>
        {chapter.label}
      </p>

      {/* 5. Title */}
      <h3 className="mt-6 max-w-[36rem] text-2xl font-semibold leading-[1.15] tracking-tight text-white sm:text-[1.65rem] lg:text-[1.85rem]">
        {chapter.headline}
      </h3>

      {/* 6. Description */}
      <p className="mt-8 max-w-[34rem] text-[0.95rem] leading-[1.8] text-white/52 lg:text-base">
        {chapter.description}
      </p>

      {/* Philosophy */}
      <p
        className="mt-8 max-w-[32rem] border-l border-white/10 pl-5 text-sm leading-[1.75] text-white/38"
        style={{ borderLeftColor: `${chapter.accent}44` }}
      >
        {chapter.philosophy}
      </p>

      {/* 7. Supporting bullets */}
      <ul className="mt-10 max-w-[34rem] space-y-4">
        {chapter.outcomes.map((item, i) => (
          <motion.li
            key={item}
            initial={false}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.5, x: 0 }}
            transition={{ delay: isActive ? 0.06 + i * 0.05 : 0, duration: 0.35 }}
            className="flex items-start gap-3 text-sm leading-[1.65] text-white/42"
          >
            <span
              className="mt-2 h-1 w-1 shrink-0 rounded-full"
              style={{ backgroundColor: chapter.accent }}
            />
            {item}
          </motion.li>
        ))}
      </ul>

      {/* 8. Metric footer */}
      <footer className="mt-12 flex max-w-[34rem] items-end justify-between gap-8 border-t border-white/[0.06] pt-10">
        <div>
          <motion.p
            className="font-mono text-4xl font-semibold tracking-tight lg:text-[2.75rem]"
            style={{ color: chapter.accent }}
            animate={isActive ? { opacity: [0.88, 1, 0.88] } : { opacity: 0.65 }}
            transition={{ duration: 3.5, repeat: isActive ? Infinity : 0 }}
          >
            {chapter.metric}
          </motion.p>
          <p className="mt-3 text-[10px] uppercase tracking-[0.14em] text-white/32">
            {chapter.metricLabel}
          </p>
        </div>

        {isActive && (
          <div className="hidden min-w-[140px] flex-col gap-2 sm:flex">
            <div className="h-px overflow-hidden rounded-full bg-white/[0.08]">
              <motion.div
                className="h-full rounded-full"
                style={{
                  width: `${segmentProgress * 100}%`,
                  backgroundColor: chapter.accent,
                }}
              />
            </div>
            <p className="text-right font-mono text-[9px] uppercase tracking-wider text-white/22">
              Step progress
            </p>
          </div>
        )}
      </footer>
    </motion.div>
  );
}
