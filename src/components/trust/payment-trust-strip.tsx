"use client";

import { motion } from "framer-motion";
import { AmexIcon, MastercardIcon, VisaIcon } from "@/components/trust/payment-icons";
import { paymentMethods } from "@/lib/data";
import { cn } from "@/lib/utils";

const ICONS = {
  visa: VisaIcon,
  mastercard: MastercardIcon,
  amex: AmexIcon,
} as const;

interface PaymentTrustStripProps {
  variant?: "light" | "dark";
  className?: string;
}

export function PaymentTrustStrip({
  variant = "dark",
  className,
}: PaymentTrustStripProps) {
  const isLight = variant === "light";

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8",
        className
      )}
    >
      <p
        className={cn(
          "max-w-xs text-center text-xs leading-relaxed sm:text-left",
          isLight ? "text-background/55" : "text-white/40"
        )}
      >
        Enterprise-ready billing and secure payment support.
      </p>
      <div className="flex items-center gap-5">
        {paymentMethods.map((method) => {
          const Icon = ICONS[method.id as keyof typeof ICONS];
          return (
            <motion.span
              key={method.id}
              title={method.name}
              className={cn(
                "flex h-9 w-12 items-center justify-center rounded-md border transition-colors duration-300",
                isLight
                  ? "border-white/15 text-background/70 hover:border-white/30 hover:text-background"
                  : "border-white/[0.08] text-white/45 hover:border-cyan-500/30 hover:text-white/80 hover:shadow-[0_0_20px_-4px_rgba(34,211,238,0.35)]"
              )}
              whileHover={{ y: -1 }}
            >
              <Icon />
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}
