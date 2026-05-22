"use client";

import { motion } from "framer-motion";

export function FooterInfrastructure() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[#030306]" />
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, black 0%, transparent 72%)",
        }}
      />

      <motion.div
        className="absolute top-[15%] left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full blur-[130px]"
        animate={{ opacity: [0.12, 0.28, 0.12] }}
        transition={{ duration: 9, repeat: Infinity }}
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.2), transparent 65%)" }}
      />

      <svg
        className="absolute inset-0 h-full w-full opacity-[0.35]"
        viewBox="0 0 1440 400"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="footer-signal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="40%" stopColor="#22d3ee" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#818cf8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 220 Q360 180 720 220 T1440 220"
          stroke="url(#footer-signal)"
          strokeWidth="0.75"
          animate={{ pathLength: [0.2, 1, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M0 280 Q480 240 960 280 T1440 280"
          stroke="url(#footer-signal)"
          strokeWidth="0.5"
          strokeOpacity="0.6"
          animate={{ pathLength: [0.3, 0.9, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        {[200, 520, 880, 1200].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={220 + (i % 2) * 30}
            r={3}
            fill="#22d3ee"
            fillOpacity={0.4}
            animate={{ opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }}
          />
        ))}
      </svg>

      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-px w-px rounded-full bg-cyan-300/50"
          style={{ left: `${6 + i * 8}%`, top: `${20 + (i % 5) * 12}%` }}
          animate={{ y: [0, -24, 0], opacity: [0.05, 0.45, 0.05] }}
          transition={{ duration: 5 + i * 0.3, repeat: Infinity, delay: i * 0.25 }}
        />
      ))}

      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z' fill='none' stroke='%236366f1' stroke-width='0.3'/%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
        }}
      />
    </div>
  );
}
