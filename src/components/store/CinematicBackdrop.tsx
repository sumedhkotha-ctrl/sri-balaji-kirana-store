"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const FLOATING_MOTES = [
  { id: 1, label: "🌾", x: "8%", y: "14%", size: "text-xl", duration: 9, delay: 0 },
  { id: 2, label: "🪔", x: "88%", y: "18%", size: "text-lg", duration: 11, delay: 1.2 },
  { id: 3, label: "🥥", x: "14%", y: "62%", size: "text-xl", duration: 12, delay: 0.6 },
  { id: 4, label: "🌿", x: "82%", y: "58%", size: "text-lg", duration: 10, delay: 2.1 },
  { id: 5, label: "🍯", x: "48%", y: "82%", size: "text-base", duration: 13, delay: 1.5 },
];

/**
 * Lightweight, GPU-accelerated ambient 3D backdrop for the customer storefront.
 * Respects prefers-reduced-motion and never blocks pointer events.
 */
export function CinematicBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle warm radial lighting */}
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#d4a017]/8 blur-3xl" />
      <div className="absolute top-1/2 -right-24 h-80 w-80 rounded-full bg-[#14452f]/6 blur-3xl" />

      {/* Floating 3D-depth grocery motes */}
      {FLOATING_MOTES.map((mote) => (
        <motion.div
          key={mote.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: [0.12, 0.24, 0.12],
            y: [0, -18, 0],
            rotate: [-4, 4, -4],
          }}
          transition={{
            duration: mote.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: mote.delay,
          }}
          style={{ left: mote.x, top: mote.y }}
          className={`absolute ${mote.size} hidden sm:block drop-shadow-sm`}
        >
          {mote.label}
        </motion.div>
      ))}
    </div>
  );
}
