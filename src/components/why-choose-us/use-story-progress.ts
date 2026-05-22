"use client";

import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useCallback, useState } from "react";
import { storyChapters } from "@/lib/data";

const COUNT = storyChapters.length;

const SPRING = { stiffness: 90, damping: 28, mass: 0.6 };

export function useStoryProgress(
  sectionRef: React.RefObject<HTMLElement | null>
) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [segmentProgress, setSegmentProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING);

  useMotionValueEvent(smoothProgress, "change", (p) => {
    const clamped = Math.min(Math.max(p, 0), 1);
    const index = Math.min(Math.floor(clamped * COUNT), COUNT - 1);
    const step = 1 / COUNT;
    const local = (clamped - index * step) / step;
    setActiveIndex(index);
    setSegmentProgress(Math.min(Math.max(local, 0), 1));
  });

  const scrollToChapter = useCallback(
    (index: number) => {
      const section = sectionRef.current;
      if (!section) return;
      const top = section.offsetTop;
      const segmentHeight = section.offsetHeight / COUNT;
      window.scrollTo({
        top: top + segmentHeight * index + segmentHeight * 0.08,
        behavior: "smooth",
      });
    },
    [sectionRef]
  );

  return {
    scrollYProgress,
    smoothProgress,
    activeIndex,
    segmentProgress,
    scrollToChapter,
    count: COUNT,
  };
}

export function getChapterRange(index: number, count: number = COUNT) {
  const step = 1 / count;
  const start = index * step;
  const enter = start + step * 0.1;
  const peak = start + step * 0.52;
  const exit = start + step * 0.9;
  const end = (index + 1) * step;
  return { start, enter, peak, exit, end, step };
}

export function chapterOpacity(index: number, count: number = COUNT) {
  const { start, enter, peak, exit, end } = getChapterRange(index, count);
  const isLast = index === count - 1;

  if (isLast) {
    return {
      input: [start, enter, peak, 1],
      output: [0, 0.4, 1, 1],
    };
  }
  if (index === 0) {
    return {
      input: [0, enter, peak, exit, end],
      output: [1, 1, 1, 0.6, 0],
    };
  }
  return {
    input: [start, enter, peak, exit, end],
    output: [0, 0.35, 1, 0.5, 0],
  };
}

/** Visuals enter slightly after copy for staggered storytelling */
export function chapterVisualOpacity(index: number, count: number = COUNT) {
  const { start, enter, peak, exit, end, step } = getChapterRange(index, count);
  const lag = step * 0.06;
  const isLast = index === count - 1;

  if (isLast) {
    return {
      input: [start + lag, enter + lag, peak + lag, 1],
      output: [0, 0.3, 1, 1],
    };
  }
  if (index === 0) {
    return {
      input: [0, enter + lag, peak + lag, exit + lag, end],
      output: [1, 1, 1, 0.5, 0],
    };
  }
  return {
    input: [start + lag, enter + lag, peak + lag, exit + lag, end],
    output: [0, 0.3, 1, 0.4, 0],
  };
}
