"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { StoryEditorial } from "@/components/why-choose-us/story-editorial";
import { StoryProgress } from "@/components/why-choose-us/story-progress";
import { StoryTimeline } from "@/components/why-choose-us/story-timeline";
import { SystemsCanvas } from "@/components/why-choose-us/systems-canvas";

interface PinnedStoryStageProps {
  smoothProgress: MotionValue<number>;
  activeIndex: number;
  segmentProgress: number;
  onSelectChapter: (index: number) => void;
}

export function PinnedStoryStage({
  smoothProgress,
  activeIndex,
  segmentProgress,
  onSelectChapter,
}: PinnedStoryStageProps) {
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.05], [1, 0]);

  return (
    <div className="flex h-[100dvh] w-full items-center overflow-hidden">
      <div className="mx-auto w-full max-w-[1280px] px-6 py-12 sm:px-8 lg:px-12 lg:py-16">
        {/* Mobile: stack · Desktop: 3-column grid */}
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[64px_minmax(0,42rem)_minmax(20rem,26rem)] lg:items-center lg:gap-x-14 xl:gap-x-20">
          {/* Column 1 — timeline rail (isolated gutter) */}
          <aside className="hidden lg:block lg:w-16 lg:shrink-0 lg:justify-self-start">
            <StoryTimeline
              smoothProgress={smoothProgress}
              onSelect={onSelectChapter}
            />
          </aside>

          {/* Column 2 — editorial story */}
          <div className="min-w-0 lg:max-w-[42rem] lg:justify-self-start">
            <StoryEditorial
              smoothProgress={smoothProgress}
              activeIndex={activeIndex}
              segmentProgress={segmentProgress}
            />
            <motion.div
              style={{ opacity: scrollHintOpacity }}
              className="pointer-events-none mt-10 hidden flex-col gap-2 lg:flex"
            >
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/25">
                Scroll to explore
              </span>
              <motion.div
                className="h-5 w-px origin-top bg-gradient-to-b from-white/35 to-transparent"
                animate={{ scaleY: [1, 0.45, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>

          {/* Column 3 — visual panel */}
          <div className="flex min-w-0 items-center lg:justify-self-end lg:pl-2">
            <SystemsCanvas
              smoothProgress={smoothProgress}
              activeIndex={activeIndex}
            />
          </div>
        </div>

        <StoryProgress
          activeIndex={activeIndex}
          segmentProgress={segmentProgress}
          onSelect={onSelectChapter}
        />
      </div>
    </div>
  );
}
