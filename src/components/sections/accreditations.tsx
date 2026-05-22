"use client";

import { motion } from "framer-motion";
import { AccreditationCard } from "@/components/sections/accreditations/accreditation-card";
import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";
import { accreditations, trustBadges } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Accreditations() {
  return (
    <section
      id="trust"
      className="relative overflow-hidden py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/[0.03] to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: `
              linear-gradient(var(--grid) 1px, transparent 1px),
              linear-gradient(90deg, var(--grid) 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 70% 50% at 50% 50%, black 15%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[120px]"
          animate={{ opacity: [0.4, 0.65, 0.4] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <RevealItem>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-indigo-500">
              Enterprise Trust & Compliance
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Recognized &{" "}
              <span className="gradient-text-accent">accredited</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              Built with operational transparency, regulatory alignment, and
              enterprise-grade accountability.
            </p>
          </RevealItem>
          <RevealItem>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {trustBadges.map((badge) => (
                <span
                  key={badge.label}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-wider",
                    badge.status === "active"
                      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "border-white/10 bg-white/[0.03] text-muted"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      badge.status === "active"
                        ? "bg-emerald-500"
                        : "bg-amber-400 animate-pulse"
                    )}
                  />
                  {badge.label}
                  {badge.status === "progress" && (
                    <span className="text-white/30">· in progress</span>
                  )}
                </span>
              ))}
            </div>
          </RevealItem>
        </SectionReveal>

        <div className="relative mt-20">
          <div className="pointer-events-none absolute top-1/2 right-[8%] left-[8%] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />

          <SectionReveal
            className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
            stagger={0.08}
          >
            {accreditations.map((item, index) => (
              <RevealItem key={item.id}>
                <AccreditationCard item={item} index={index} />
              </RevealItem>
            ))}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
