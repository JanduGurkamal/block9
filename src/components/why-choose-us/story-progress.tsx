"use client";

import { motion } from "framer-motion";
import { storyChapters } from "@/lib/data";
export function StoryProgress({
  activeIndex,
  segmentProgress,
  onSelect,
}: {
  activeIndex: number;
  segmentProgress: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.06] pt-8 lg:hidden">
      <div className="flex gap-1.5">
        {storyChapters.map((chapter, i) => (
          <button
            key={chapter.id}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={chapter.title}
            className="relative flex-1 py-1"
          >
            <div className="h-0.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full"
                style={{
                  backgroundColor: chapter.accent,
                  width:
                    i < activeIndex
                      ? "100%"
                      : i === activeIndex
                        ? `${segmentProgress * 100}%`
                        : "0%",
                }}
                layout
                transition={{ type: "spring", stiffness: 200, damping: 28 }}
              />
            </div>
          </button>
        ))}
      </div>
      <div className="flex justify-between font-mono text-[10px] text-white/35">
        <span>
          {storyChapters[activeIndex]?.chapter} · {storyChapters[activeIndex]?.label}
        </span>
        <span>
          {String(activeIndex + 1).padStart(2, "0")}/{String(storyChapters.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
