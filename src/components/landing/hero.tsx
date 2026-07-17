"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { NexusMascot } from "../mascot/mascot";
import { slideUp, staggerContainer, staggerItem } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden px-6">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left: Headline & Description */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          {/* Top Badge */}
          <motion.div variants={staggerItem} className="inline-flex mb-6">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide text-rose bg-rose/10 border border-rose/20">
              ✨ Premium Companion Experience
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={staggerItem}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-heading tracking-tight text-text leading-[1.1] mb-6"
          >
            Your Everyday Learning &{" "}
            <span className="gradient-text">Productivity</span> Companion
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={staggerItem}
            className="text-lg md:text-xl text-text-secondary max-w-2xl font-light mb-10 leading-relaxed"
          >
            Elevate your study sessions, streamline your codebase, annotate documents, 
            and structure your daily life with the ultimate, beautifully curated environment. 
            All in one luxury, calm, Ivory dashboard.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={staggerItem}
            className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
          >
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-rose via-lavender to-peach hover:shadow-hover hover:scale-105 transition-all duration-300"
            >
              Get Started Free <ArrowRight size={16} />
            </Link>

            <a
              href="#features"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-semibold text-text-secondary hover:text-text hover:bg-white/60 border border-border/80 hover:border-rose/30 transition-all duration-300"
            >
              See How It Works
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Floating Mascot Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative group">
            {/* Ambient Background Glows */}
            <div className="absolute -inset-4 bg-gradient-to-r from-rose via-lavender to-peach opacity-20 blur-3xl rounded-full group-hover:opacity-30 transition-opacity duration-1000" />
            
            {/* Main Interactive card wrapping the mascot */}
            <div className="relative glass p-10 sm:p-14 rounded-3xl shadow-card border border-white/60 flex flex-col items-center max-w-sm sm:max-w-md">
              <NexusMascot
                expression="excited"
                size="xl"
                animated={true}
                className="mb-8"
              />
              
              <div className="text-center">
                <h3 className="font-heading font-bold text-xl text-text mb-2">
                  Meet Nexus
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  "Ready to dive in? Let's manage your schedule, structure notes, or review some code together."
                </p>
              </div>

              {/* Decorative mini status pills */}
              <div className="absolute -top-4 -left-4 glass px-4 py-2 rounded-full shadow-soft text-[10px] font-bold text-rose animate-[bounce-soft_3s_ease-in-out_infinite]">
                🌸 Sakura Active
              </div>
              <div className="absolute -bottom-4 -right-4 glass px-4 py-2 rounded-full shadow-soft text-[10px] font-bold text-gold animate-[bounce-soft_4s_ease-in-out_infinite]">
                ✨ Premium Grade
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Down arrow indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-text-secondary animate-bounce pointer-events-none hidden md:block">
        <ChevronDown size={24} />
      </div>
    </section>
  );
}
