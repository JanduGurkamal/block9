"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { accreditations, trustBadges } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ComplianceStripProps {
  variant?: "footer" | "inline";
  className?: string;
}

export function ComplianceStrip({
  variant = "footer",
  className,
}: ComplianceStripProps) {
  const compact = variant === "footer";

  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex flex-wrap items-center gap-2">
        {trustBadges.map((badge) => (
          <span
            key={badge.label}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider",
              badge.status === "active"
                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-500/90"
                : "border-white/10 bg-white/[0.02] text-muted"
            )}
          >
            <span
              className={cn(
                "h-1 w-1 rounded-full",
                badge.status === "active" ? "bg-emerald-500" : "bg-amber-400"
              )}
            />
            {badge.label}
          </span>
        ))}
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center gap-6",
          compact ? "gap-8" : "justify-center"
        )}
      >
        {accreditations.map((item) => (
          <motion.div
            key={item.id}
            className="group flex items-center gap-3"
            whileHover={{ opacity: 1 }}
          >
            <div className="relative flex h-8 w-20 items-center justify-center opacity-50 transition-opacity duration-300 group-hover:opacity-90">
              <Image
                src={item.logo}
                alt={item.name}
                width={80}
                height={28}
                className="h-6 w-auto max-w-[72px] object-contain dark:brightness-0 dark:invert"
              />
            </div>
            {!compact && (
              <div className="hidden sm:block">
                <p className="text-[10px] font-medium text-foreground/80">
                  {item.shortName}
                </p>
                <p className="text-[9px] text-muted">{item.status}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
