"use client";

import { motion } from "framer-motion";
import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";
import { trustedLogos } from "@/lib/data";

export function TrustedBy() {
  return (
    <section className="relative py-20">
      <div className="section-divider mx-auto max-w-7xl" />
      <div className="mx-auto max-w-7xl px-6 pt-20 lg:px-8">
        <SectionReveal>
          <RevealItem>
            <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Trusted by engineering teams at
            </p>
          </RevealItem>
          <RevealItem>
            <div className="relative mt-12 overflow-hidden">
              <div className="pointer-events-none absolute left-0 z-10 h-full w-24 bg-gradient-to-r from-background to-transparent" />
              <div className="pointer-events-none absolute right-0 z-10 h-full w-24 bg-gradient-to-l from-background to-transparent" />
              <motion.div
                className="flex w-max gap-16"
                animate={{ x: [0, -1200] }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {[...trustedLogos, ...trustedLogos, ...trustedLogos].map(
                  (logo, i) => (
                    <span
                      key={`${logo}-${i}`}
                      className="shrink-0 text-xl font-semibold tracking-tight text-foreground/20 transition-colors duration-300 hover:text-foreground/40 sm:text-2xl"
                    >
                      {logo}
                    </span>
                  )
                )}
              </motion.div>
            </div>
          </RevealItem>
        </SectionReveal>
      </div>
    </section>
  );
}
