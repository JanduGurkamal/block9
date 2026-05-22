"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { ServiceDoodle } from "@/components/services/service-doodles";
import type { ServiceDoodle as DoodleType } from "@/lib/data";
import { cn } from "@/lib/utils";

export interface ServiceCardData {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  doodle: DoodleType;
  glow: string;
  accent: string;
}

interface ServiceCardProps {
  service: ServiceCardData;
  index: number;
  active: boolean;
  onFocus: () => void;
}

export function ServiceCard({
  service,
  index,
  active,
  onFocus,
}: ServiceCardProps) {
  const ref = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 24,
  });

  const glowX = useTransform(mouseX, [-0.5, 0.5], [20, 80]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], [20, 80]);
  const spotlight = useMotionTemplate`radial-gradient(500px circle at ${glowX}% ${glowY}%, ${service.glow}, transparent 55%)`;

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetMouse = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const Icon = service.icon;

  return (
    <motion.article
      ref={ref}
      layout
      onMouseMove={handleMouse}
      onMouseLeave={resetMouse}
      onFocus={onFocus}
      onClick={onFocus}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1200,
      }}
      animate={{
        scale: active ? 1 : 0.94,
        opacity: active ? 1 : 0.55,
        filter: active ? "blur(0px)" : "blur(0.5px)",
      }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative w-[min(88vw,420px)] shrink-0 snap-center sm:w-[480px] lg:w-[540px]",
        "cursor-grab active:cursor-grabbing"
      )}
    >
      <div
        className="absolute -inset-px rounded-[28px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, ${service.accent}40, transparent 50%, ${service.accent}20)`,
        }}
      />

      <div className="relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#0a0a0c]/90 shadow-2xl shadow-black/40 backdrop-blur-2xl">
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlight }}
        />

        <div className="relative h-[220px] overflow-hidden sm:h-[260px]">
          <ServiceDoodle type={service.doodle} active={active} />
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />
        </div>

        <div className="relative border-t border-white/[0.06] p-8 sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04]"
              style={{ boxShadow: `0 0 24px ${service.glow}` }}
            >
              <Icon
                className="h-5 w-5"
                strokeWidth={1.75}
                color={service.accent}
              />
            </div>
            <span className="font-mono text-xs text-white/25">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white sm:text-[1.65rem]">
            {service.title}
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50 sm:text-[0.95rem]">
            {service.description}
          </p>

          <motion.div
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white/40 transition-colors group-hover:text-white/80"
            whileHover={{ x: 4 }}
          >
            Explore capability
            <ArrowUpRight className="h-4 w-4" />
          </motion.div>
        </div>

        <motion.div
          className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full blur-3xl"
          style={{ backgroundColor: service.glow }}
          animate={active ? { opacity: [0.2, 0.45, 0.2], scale: [1, 1.2, 1] } : { opacity: 0.15 }}
          transition={{ duration: 4, repeat: active ? Infinity : 0 }}
        />
      </div>
    </motion.article>
  );
}
