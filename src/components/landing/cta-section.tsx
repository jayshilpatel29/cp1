"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { NexusMascot } from "../mascot/mascot";

export function CTASection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-16 border border-white/40 shadow-glow bg-gradient-to-tr from-rose via-lavender to-peach">
          
          {/* Glass Overlay for depth */}
          <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px] z-0" />

          {/* Grid layout */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Text & CTA Button */}
            <div className="lg:col-span-8 flex flex-col text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white leading-tight mb-4">
                Ready to Transform Your Daily Workflow?
              </h2>
              <p className="text-white/80 font-light text-base sm:text-lg mb-8 max-w-xl leading-relaxed">
                Step into a serene, beautiful environment. Elevate your studies, write robust code, annotate drafts, and structure your life starting today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <Link
                  href="/dashboard"
                  className="px-8 py-4 rounded-full text-sm font-semibold text-rose bg-white hover:bg-ivory hover:scale-105 hover:shadow-hover transition-all duration-300 w-full sm:w-auto text-center"
                >
                  Get Started Free
                </Link>
                <Link
                  href="#features"
                  className="px-8 py-4 rounded-full text-sm font-semibold text-white border border-white/60 hover:border-white hover:bg-white/10 transition-all duration-300 w-full sm:w-auto text-center"
                >
                  Explore Features
                </Link>
              </div>
            </div>

            {/* Right: Waving mascot */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, ease: "easeInOut", repeat: Infinity }}
              >
                <NexusMascot
                  expression="waving"
                  size="xl"
                  animated={true}
                />
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
