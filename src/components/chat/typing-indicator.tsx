"use client";

import React from "react";
import { motion } from "framer-motion";

export function TypingIndicator() {
  const dotVariants = {
    animate: (i: number) => ({
      y: [0, -6, 0],
      transition: {
        duration: 0.6,
        ease: "easeInOut",
        repeat: Infinity,
        delay: i * 0.15,
      },
    }),
  };

  return (
    <div className="self-start flex flex-col gap-1.5 max-w-[75%] items-start animate-fade-in">
      <div className="glass border border-border/80 px-5 py-4 rounded-2xl rounded-tl-sm shadow-soft flex items-center gap-3">
        {/* Animated three bounce dots */}
        <div className="flex gap-1.5 items-center h-4 py-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              custom={i}
              variants={dotVariants as any}
              animate="animate"
              className="w-2.5 h-2.5 rounded-full bg-rose/40"
            />
          ))}
        </div>
        <span className="text-[11px] font-heading font-semibold text-text-secondary/70">
          Nexus is thinking
        </span>
      </div>
    </div>
  );
}
