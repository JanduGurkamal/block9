"use client";

import { useRef } from "react";
import { PinnedStoryStage } from "@/components/why-choose-us/pinned-story-stage";
import { useStoryProgress } from "@/components/why-choose-us/use-story-progress";
import { WhyStoryBackground } from "@/components/why-choose-us/why-story-background";

const SCROLL_VH_PER_CHAPTER = 110;

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const {
    smoothProgress,
    activeIndex,
    segmentProgress,
    scrollToChapter,
    count,
  } = useStoryProgress(sectionRef);

  return (
    <section
      id="why"
      ref={sectionRef}
      className="relative"
      style={{ height: `${count * SCROLL_VH_PER_CHAPTER}vh` }}
      aria-label="Why Block9 — scroll-driven story"
    >
      <WhyStoryBackground
        smoothProgress={smoothProgress}
        activeIndex={activeIndex}
      />

      <div className="sticky top-0 z-20 h-[100dvh] w-full overflow-hidden">
        <PinnedStoryStage
          smoothProgress={smoothProgress}
          activeIndex={activeIndex}
          segmentProgress={segmentProgress}
          onSelectChapter={scrollToChapter}
        />
      </div>
    </section>
  );
}
