"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ServiceCard } from "@/components/services/service-card";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const CARD_GAP = 24;
const AUTO_PLAY_MS = 5500;
const RESUME_DELAY_MS = 3000;
const USER_SCROLL_PAUSE_MS = 8000;

export function ServicesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [autoEnabled, setAutoEnabled] = useState(true);
  const prefersReducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
  const activeIndexRef = useRef(0);
  const isPausedRef = useRef(false);
  const manualPauseRef = useRef(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTempPaused, setIsTempPaused] = useState(false);
  const isAutoScrollingRef = useRef(false);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userScrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progress = useSpring(0, { stiffness: 120, damping: 28 });
  const dragX = useMotionValue(0);
  const ambientX = useTransform(dragX, (v) => v * 0.02);
  const progressWidth = useTransform(
    progress,
    (p) => `${((p * (services.length - 1) + 1) / services.length) * 100}%`
  );

  const clearResumeTimeout = () => {
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
  };

  const isAutoPlaying =
    autoEnabled && !prefersReducedMotion && !isHovered && !isTempPaused;

  const pauseAutoPlay = useCallback((scheduleResume = false) => {
    isPausedRef.current = true;
    setIsTempPaused(true);
    clearResumeTimeout();
    if (scheduleResume && !manualPauseRef.current) {
      resumeTimeoutRef.current = setTimeout(() => {
        if (!manualPauseRef.current) {
          isPausedRef.current = false;
          setIsTempPaused(false);
        }
      }, RESUME_DELAY_MS);
    }
  }, []);

  const resumeAutoPlay = useCallback(() => {
    clearResumeTimeout();
    manualPauseRef.current = false;
    isPausedRef.current = false;
    setIsTempPaused(false);
  }, []);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const cards = el.querySelectorAll<HTMLElement>("[data-service-card]");
    if (!cards.length) return;

    const containerCenter = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;

    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(containerCenter - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });

    setActiveIndex(closest);
    activeIndexRef.current = closest;
    progress.set(closest / Math.max(services.length - 1, 1));
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, [progress]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToIndex = useCallback((index: number, fromAuto = false) => {
    const el = scrollRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-service-card]");
    const card = cards[index];
    if (!card) return;

    const target =
      card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;

    if (fromAuto) {
      isAutoScrollingRef.current = true;
      window.setTimeout(() => {
        isAutoScrollingRef.current = false;
      }, 900);
    }

    el.scrollTo({ left: target, behavior: "smooth" });
  }, []);

  const goNext = useCallback(() => {
    pauseAutoPlay(true);
    const next = Math.min(activeIndexRef.current + 1, services.length - 1);
    scrollToIndex(next);
  }, [pauseAutoPlay, scrollToIndex]);

  const goPrev = useCallback(() => {
    pauseAutoPlay(true);
    const prev = Math.max(activeIndexRef.current - 1, 0);
    scrollToIndex(prev);
  }, [pauseAutoPlay, scrollToIndex]);

  const handleUserScroll = useCallback(() => {
    if (isAutoScrollingRef.current) return;

    pauseAutoPlay();
    if (userScrollTimeoutRef.current) {
      clearTimeout(userScrollTimeoutRef.current);
    }
    userScrollTimeoutRef.current = setTimeout(() => {
      resumeAutoPlay();
    }, USER_SCROLL_PAUSE_MS);
  }, [pauseAutoPlay, resumeAutoPlay]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      if (!autoEnabled || isPausedRef.current || document.hidden) return;

      const next = (activeIndexRef.current + 1) % services.length;
      scrollToIndex(next, true);
    }, AUTO_PLAY_MS);

    return () => clearInterval(interval);
  }, [scrollToIndex, autoEnabled, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      clearResumeTimeout();
      if (userScrollTimeoutRef.current) {
        clearTimeout(userScrollTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mt-20"
      onMouseEnter={() => {
        setIsHovered(true);
        pauseAutoPlay();
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        isPausedRef.current = false;
        setIsTempPaused(false);
        pauseAutoPlay(true);
      }}
      onFocusCapture={() => pauseAutoPlay(true)}
      onTouchStart={() => pauseAutoPlay(true)}
    >
      <motion.div
        style={{ x: ambientX }}
        className="pointer-events-none absolute -top-32 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-500/[0.07] blur-[120px]"
        animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute top-1/2 -right-20 h-[300px] w-[300px] rounded-full bg-cyan-500/[0.05] blur-[100px]"
        animate={{ x: [0, -20, 0], y: [0, 15, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="pointer-events-none absolute top-0 bottom-0 left-0 z-20 w-16 bg-gradient-to-r from-background via-background/80 to-transparent sm:w-28 lg:w-40" />
      <div className="pointer-events-none absolute top-0 right-0 bottom-0 z-20 w-16 bg-gradient-to-l from-background via-background/80 to-transparent sm:w-28 lg:w-40" />

      <div
        ref={scrollRef}
        onScroll={() => {
          const el = scrollRef.current;
          if (el) dragX.set(el.scrollLeft);
          updateScrollState();
          handleUserScroll();
        }}
        className={cn(
          "services-scroll relative flex gap-6 overflow-x-auto pb-8",
          "snap-x snap-mandatory scroll-smooth",
          "px-[max(1.5rem,calc((100vw-min(88vw,420px))/2))] sm:px-[max(2rem,calc((100vw-480px)/2))] lg:px-[max(2rem,calc((100vw-540px)/2))]",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        )}
        style={{ gap: CARD_GAP }}
      >
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            data-service-card
            initial={{ opacity: 0, y: 56 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              delay: index * 0.07,
              duration: 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ServiceCard
              service={service}
              index={index}
              active={index === activeIndex}
              onFocus={() => {
                pauseAutoPlay(true);
                scrollToIndex(index);
              }}
            />
          </motion.div>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-8 px-6 sm:flex-row lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={!canScrollLeft}
            aria-label="Previous service"
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-foreground/[0.03] text-foreground transition-all duration-300",
              "hover:border-foreground/20 hover:bg-foreground/[0.06] hover:shadow-lg hover:shadow-indigo-500/10",
              "disabled:pointer-events-none disabled:opacity-30"
            )}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={!canScrollRight}
            aria-label="Next service"
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-foreground/[0.03] text-foreground transition-all duration-300",
              "hover:border-foreground/20 hover:bg-foreground/[0.06] hover:shadow-lg hover:shadow-indigo-500/10",
              "disabled:pointer-events-none disabled:opacity-30"
            )}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex w-full max-w-md flex-col gap-3 sm:max-w-lg">
          <div className="relative h-0.5 overflow-hidden rounded-full bg-foreground/10">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-violet-500"
              style={{ width: progressWidth }}
            />
          </div>
          <div className="flex justify-between gap-2">
            {services.map((service, i) => (
              <button
                key={service.id}
                type="button"
                onClick={() => {
                  pauseAutoPlay(true);
                  scrollToIndex(i);
                }}
                aria-label={`Go to ${service.title}`}
                className="group flex flex-1 flex-col items-center gap-2"
              >
                <motion.span
                  className={cn(
                    "h-1.5 w-full max-w-8 rounded-full transition-colors duration-300",
                    i === activeIndex
                      ? "bg-foreground"
                      : "bg-foreground/15 group-hover:bg-foreground/30"
                  )}
                  animate={{ scale: i === activeIndex ? 1.1 : 1 }}
                />
                <span
                  className={cn(
                    "hidden text-[10px] font-medium uppercase tracking-wider transition-colors sm:block",
                    i === activeIndex ? "text-foreground" : "text-muted"
                  )}
                >
                  {service.id}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="font-mono text-sm text-muted"
            >
              <span className="text-foreground">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              {" / "}
              {String(services.length).padStart(2, "0")}
            </motion.p>
          </AnimatePresence>
          <button
            type="button"
            onClick={() => {
              if (autoEnabled) {
                manualPauseRef.current = true;
                setAutoEnabled(false);
                pauseAutoPlay();
              } else {
                setAutoEnabled(true);
                resumeAutoPlay();
              }
            }}
            disabled={prefersReducedMotion}
            className="hidden rounded-full border border-border px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-muted transition-colors hover:text-foreground disabled:opacity-40 sm:block"
            aria-pressed={isAutoPlaying}
            aria-label={isAutoPlaying ? "Pause auto-scroll" : "Resume auto-scroll"}
          >
            {prefersReducedMotion ? "Off" : isAutoPlaying ? "Auto" : "Paused"}
          </button>
        </div>
      </div>
    </div>
  );
}
