"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
export interface AccreditationItem {
  id: string;
  name: string;
  shortName: string;
  description: string;
  status: string;
  logo: string;
  accent: string;
}

interface AccreditationCardProps {
  item: AccreditationItem;
  index: number;
}

export function AccreditationCard({ item, index }: AccreditationCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="group relative"
    >
      <div
        className="absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, ${item.accent}55, transparent 45%, ${item.accent}30)`,
        }}
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-shadow duration-500 group-hover:shadow-[0_28px_60px_-20px_rgba(99,102,241,0.15)] dark:bg-white/[0.04]">
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at 50% 0%, ${item.accent}18, transparent 55%)`,
          }}
        />

        <div className="relative flex items-start justify-between gap-4">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/50"
          >
            <motion.span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: item.accent }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            {item.status}
          </span>
          <CheckCircle2
            className="h-4 w-4 shrink-0 opacity-30 transition-opacity group-hover:opacity-70"
            style={{ color: item.accent }}
            strokeWidth={1.75}
          />
        </div>

        <div className="relative mt-8 flex h-14 items-center justify-center">
          <Image
            src={item.logo}
            alt={item.name}
            width={200}
            height={56}
            className="h-10 w-auto max-w-[180px] object-contain opacity-80 transition-all duration-500 group-hover:opacity-100 dark:brightness-0 dark:invert"
          />
        </div>

        <h3 className="mt-6 text-center text-sm font-semibold tracking-tight text-foreground">
          {item.name}
        </h3>
        <p className="mt-3 text-center text-xs leading-relaxed text-muted">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}
