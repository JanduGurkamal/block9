"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Layers, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const { scrollY } = useScroll();
  const backgroundOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const padding = useTransform(scrollY, [0, 80], [24, 16]);

  return (
    <>
      <motion.header
        style={{ paddingTop: padding, paddingBottom: padding }}
        className="fixed top-0 right-0 left-0 z-50"
      >
        <motion.div
          style={{ opacity: backgroundOpacity }}
          className="pointer-events-none absolute inset-0 glass"
        />
        <motion.div
          style={{ opacity: borderOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 section-divider"
        />

        <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link href="#" className="group flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-background transition-transform duration-300 group-hover:scale-105">
              <Layers className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              Block<span className="text-muted">9</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative px-4 py-2 text-sm text-muted transition-colors duration-200 hover:text-foreground"
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute inset-x-2 bottom-1.5 h-px scale-x-0 bg-gradient-to-r from-indigo-500 to-cyan-500 transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {mounted && (
              <button
                type="button"
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                className="flex h-10 w-10 items-center justify-center rounded-full glass text-muted transition-colors hover:text-foreground"
                aria-label="Toggle theme"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
            )}
            <div className="hidden sm:block">
              <MagneticButton href="#contact" variant="primary">
                Start a project
              </MagneticButton>
            </div>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full glass md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      <motion.div
        initial={false}
        animate={{
          height: mobileOpen ? "auto" : 0,
          opacity: mobileOpen ? 1 : 0,
        }}
        className={cn(
          "fixed top-[72px] right-0 left-0 z-40 overflow-hidden glass md:hidden",
          !mobileOpen && "pointer-events-none"
        )}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-4 py-3 text-sm text-muted transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <MagneticButton href="#contact" variant="primary" className="w-full">
              Start a project
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </>
  );
}
