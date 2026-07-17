"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Calendar, Compass } from "lucide-react";
import { scrollReveal } from "@/lib/animations";

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Initiate Conversation",
      description: "Ask a programming question, upload a large handbook, or log an expense. Nexus understands context immediately.",
      icon: MessageSquare,
      color: "from-rose to-blush",
    },
    {
      step: "02",
      title: "Structure Information",
      description: "Notes are compiled, revision questions are generated, and events are aligned on your workspace interface.",
      icon: Compass,
      color: "from-lavender to-rose",
    },
    {
      step: "03",
      title: "Elevate Your Day",
      description: "Make progress on assignments, refine codebases, and stay synchronized. Elevate your everyday workflows.",
      icon: Calendar,
      color: "from-peach to-gold",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 relative bg-pearl/40">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <motion.div
          {...scrollReveal}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-xs font-bold tracking-widest text-rose uppercase mb-3 block">
            Workflows
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mb-4">
            Simple. Powerful. Beautiful.
          </h2>
          <p className="text-base sm:text-lg text-text-secondary font-light">
            Three simple steps to transform your studies and enhance your creative productivity.
          </p>
        </motion.div>

        {/* Steps Layout */}
        <div className="relative">
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-rose/30 via-lavender/30 to-peach/30 -translate-y-12 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Step bubble */}
                  <div className="relative mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${item.color} p-0.5 shadow-card transition-transform duration-300 group-hover:scale-105`}>
                      <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center text-text group-hover:bg-transparent group-hover:text-white transition-colors duration-300">
                        <Icon size={28} />
                      </div>
                    </div>
                    {/* Number Badge */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white border border-border shadow-soft flex items-center justify-center text-xs font-heading font-extrabold text-text">
                      {item.step}
                    </div>
                  </div>

                  {/* Text details */}
                  <h3 className="font-heading font-bold text-xl text-text mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed max-w-sm font-light">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
