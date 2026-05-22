"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface EcosystemNodeProps {
  name: string;
  tag?: string;
  size?: "md" | "sm";
  delay?: number;
  className?: string;
}

export function EcosystemNode({
  name,
  tag,
  size = "md",
  delay = 0,
  className,
}: EcosystemNodeProps) {
  const isSmall = size === "sm";

  return (
    <motion.div
      className={cn("group relative", className)}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 5 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
      <motion.div
        className="pointer-events-none absolute -inset-3 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.15), transparent 70%)",
        }}
      />
      <div
        className={cn(
          "relative flex flex-col items-center justify-center rounded-xl bg-white/[0.03] ring-1 ring-white/[0.07] backdrop-blur-md transition-all duration-500",
          "group-hover:bg-white/[0.05] group-hover:ring-cyan-500/25 group-hover:shadow-[0_12px_40px_-16px_rgba(34,211,238,0.2)]",
          isSmall ? "min-h-[72px] px-4 py-3" : "min-h-[88px] px-5 py-4"
        )}
      >
        <span
          className={cn(
            "text-center font-semibold tracking-tight text-white/85 transition-colors group-hover:text-white",
            isSmall ? "text-[11px] leading-tight" : "text-xs sm:text-sm"
          )}
        >
          {name}
        </span>
        {tag && (
          <span className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-white/30">
            {tag}
          </span>
        )}
      </div>
      </motion.div>
    </motion.div>
  );
}
