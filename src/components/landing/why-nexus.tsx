"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Compass, Heart, Layers } from "lucide-react";
import { scrollReveal } from "@/lib/animations";

export function WhyNexus() {
  const stats = [
    { number: "10+", label: "Integrated Modules" },
    { number: "16+", label: "Engineering Subjects" },
    { number: "100%", label: "Local Privacy" },
    { number: "60 FPS", label: "Sakura Motion Rate" },
  ];

  const advantages = [
    {
      icon: Layers,
      title: "Consolidated Interface",
      desc: "No more tab hopping. Chat with documents, edit markdown, log tasks, and schedule events under one ivory panel.",
    },
    {
      icon: Compass,
      title: "Clean Local Architecture",
      desc: "All calculations, chat records, custom notes, and expense budgets persist directly inside your secure local context.",
    },
    {
      icon: Heart,
      title: "Calming Visual Atmosphere",
      desc: "Delicate butterflies, sakura petals, soft gold gradients, and a cute floating robot mascot to ease stressful study days.",
    },
    {
      icon: Award,
      title: "Startup Grade Elegance",
      desc: "Designed to meet premium aesthetic standards with responsive grid containers, clean typography, and fast layouts.",
    },
  ];

  return (
    <section className="py-24 px-6 relative bg-pearl/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Advantages Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 order-2 lg:order-1">
            {advantages.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass p-6 rounded-2xl border border-white hover:shadow-soft hover:scale-[1.01] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-rose/10 text-rose flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-text mb-2">{item.title}</h3>
                  <p className="text-xs text-text-secondary font-light leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Title & Animated Stats counters */}
          <motion.div
            variants={scrollReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center"
          >
            <span className="text-xs font-bold tracking-widest text-rose uppercase mb-3 block">
              Identity
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mb-6">
              Why Choose Nexus?
            </h2>
            <p className="text-base sm:text-lg text-text-secondary font-light mb-10 leading-relaxed">
              We redesigned the messy productivity landscape. No bloated dashboards, no dark-theme cyberpunk noise. Just smooth, luxury learning companions.
            </p>

            {/* Stats list */}
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="border-l-2 border-rose/30 pl-4"
                >
                  <div className="text-3xl sm:text-4xl font-heading font-extrabold text-text mb-1">
                    {stat.number}
                  </div>
                  <div className="text-xs font-semibold tracking-wider text-text-secondary uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
