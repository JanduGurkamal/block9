"use client";

import { motion } from "framer-motion";

interface ConnectionMeshProps {
  nodeCount?: number;
  className?: string;
}

export function ConnectionMesh({ nodeCount = 4, className }: ConnectionMeshProps) {
  const centers =
    nodeCount === 7
      ? [
          [120, 80],
          [280, 50],
          [440, 90],
          [600, 60],
          [180, 160],
          [380, 150],
          [520, 170],
        ]
      : [
          [180, 100],
          [400, 60],
          [620, 100],
          [400, 180],
        ];

  const hub: [number, number] = [400, 120];

  return (
    <svg
      viewBox="0 0 800 240"
      className={className}
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="mesh-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#818cf8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      {centers.map(([x, y], i) => (
        <motion.line
          key={i}
          x1={hub[0]}
          y1={hub[1]}
          x2={x}
          y2={y}
          stroke="url(#mesh-grad)"
          strokeWidth="0.75"
          animate={{ opacity: [0.08, 0.35, 0.08] }}
          transition={{ duration: 3.5, delay: i * 0.2, repeat: Infinity }}
        />
      ))}

      <motion.circle
        cx={hub[0]}
        cy={hub[1]}
        r={8}
        fill="#22d3ee"
        fillOpacity={0.2}
        stroke="#22d3ee"
        strokeWidth="0.75"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {centers.map(([x, y], i) => (
        <motion.circle
          key={`n-${i}`}
          cx={x}
          cy={y}
          r={4}
          fill="#818cf8"
          fillOpacity={0.35}
          animate={{ opacity: [0.25, 0.65, 0.25] }}
          transition={{ duration: 2.5, delay: i * 0.15, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}
