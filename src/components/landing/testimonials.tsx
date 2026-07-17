"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { scrollReveal } from "@/lib/animations";

interface TestimonialCardProps {
  initials: string;
  avatarBg: string;
  name: string;
  role: string;
  quote: string;
  stars: number;
}

function TestimonialCard({ initials, avatarBg, name, role, quote, stars }: TestimonialCardProps) {
  return (
    <div className="min-w-[280px] sm:min-w-[340px] glass p-6 sm:p-8 rounded-3xl border border-white/60 shadow-soft hover:shadow-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between scroll-snap-align-start shrink-0">
      <div>
        {/* Rating stars */}
        <div className="flex gap-1 mb-4 text-gold">
          {Array.from({ length: stars }).map((_, i) => (
            <Star key={i} size={14} className="fill-current" />
          ))}
        </div>
        <p className="text-sm text-text font-light italic leading-relaxed mb-6">
          "{quote}"
        </p>
      </div>

      {/* User Info */}
      <div className="flex items-center gap-3 border-t border-border/40 pt-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-text-secondary ${avatarBg}`}>
          {initials}
        </div>
        <div>
          <h4 className="font-heading font-bold text-sm text-text">{name}</h4>
          <p className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider">
            {role}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const testimonials = [
    {
      initials: "JS",
      avatarBg: "bg-rose/20",
      name: "Jayshil",
      role: "Engineering Student",
      quote: "Nexus became my ultimate study sanctuary. The canvas animations relax me during intense operating systems exam preparations, and the quiz generator is spot on.",
      stars: 5,
    },
    {
      initials: "AL",
      avatarBg: "bg-lavender/30",
      name: "Amanda Lim",
      role: "Frontend Developer",
      quote: "The interface layout is absolutely state-of-the-art. Love the typography, warm color tones, and how code optimization suggestions look so polished.",
      stars: 5,
    },
    {
      initials: "MR",
      avatarBg: "bg-gold/20",
      name: "Marcus Roy",
      role: "Computer Science Major",
      quote: "I drop my assignments directly into the analyzer. It breaks down complex network layouts into short bullet points and exports them into notes instantly.",
      stars: 5,
    },
    {
      initials: "KD",
      avatarBg: "bg-blush/30",
      name: "Karan Desai",
      role: "Fullstack Architect",
      quote: "A beautiful, premium companion experience. The expense manager keeps my licensing budget in check while the daily planner tracks my deep work slots.",
      stars: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <motion.div
          {...scrollReveal}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-bold tracking-widest text-rose uppercase mb-3 block">
            Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mb-4">
            Loved by Students & Developers
          </h2>
          <p className="text-base sm:text-lg text-text-secondary font-light">
            Hear from our community about how Nexus creates a calmer, more productive workflow.
          </p>
        </motion.div>

        {/* Scrollable testimonial row */}
        <div className="flex gap-8 overflow-x-auto pb-8 pt-4 px-2 scrollbar-none scroll-snap-type-x mandatory">
          {testimonials.map((t) => (
            <TestimonialCard
              key={t.name}
              initials={t.initials}
              avatarBg={t.avatarBg}
              name={t.name}
              role={t.role}
              quote={t.quote}
              stars={t.stars}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
