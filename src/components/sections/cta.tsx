"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";
import { PaymentTrustStrip } from "@/components/trust/payment-trust-strip";

export function CTA() {
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionReveal>
          <RevealItem>
            <motion.div
              whileInView={{ scale: [0.98, 1] }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl bg-foreground px-8 py-20 text-background sm:px-16 sm:py-28"
            >
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-indigo-500/30 blur-[100px]" />
                <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-cyan-500/20 blur-[80px]" />
                <div className="grid-overlay absolute inset-0 opacity-20" />
              </div>

              <div className="relative mx-auto max-w-2xl text-center">
                <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  Ready to build what&apos;s next?
                </h2>
                <p className="mt-6 text-lg text-background/70">
                  Tell us about your initiative. We&apos;ll respond within one
                  business day with a tailored approach—not a generic pitch deck.
                </p>
                <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <MagneticButton
                    href="mailto:hello@block9.tech"
                    variant="secondary"
                    className="!bg-white !text-foreground hover:!bg-white/90"
                  >
                    <Mail className="h-4 w-4" />
                    hello@block9.tech
                  </MagneticButton>
                  <a
                    href="#"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-background/80 transition-colors hover:text-background"
                  >
                    Schedule a call
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>

                <div className="mt-14 border-t border-white/10 pt-10">
                  <PaymentTrustStrip variant="light" />
                </div>
              </div>
            </motion.div>
          </RevealItem>
        </SectionReveal>
      </div>
    </section>
  );
}
