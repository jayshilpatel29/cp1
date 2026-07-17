"use client";

import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
import { scrollReveal } from "@/lib/animations";

interface FeatureCardProps {
  iconName: keyof typeof Icons;
  title: string;
  description: string;
  accentColor: string;
  delay: number;
}

function FeatureCard({ iconName, title, description, accentColor, delay }: FeatureCardProps) {
  const IconComponent = Icons[iconName] as React.ComponentType<{ className?: string; size?: number }>;

  return (
    <motion.div
      variants={{
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      className="group relative glass p-8 rounded-2xl shadow-soft hover:shadow-hover border border-white/60 hover:border-rose/20 transition-all duration-300 card-shine flex flex-col justify-between h-full hover:-translate-y-1"
    >
      <div>
        {/* Animated Icon Ring */}
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300",
            accentColor
          )}
        >
          {IconComponent && <IconComponent className="text-text" size={22} />}
        </div>

        {/* Feature Text */}
        <h3 className="font-heading font-bold text-xl text-text mb-3">
          {title}
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed font-light">
          {description}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-1 text-xs font-semibold text-rose opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Explore Module <Icons.ChevronRight size={12} />
      </div>
    </motion.div>
  );
}

export function Features() {
  const featureList = [
    {
      iconName: "MessageCircle" as const,
      title: "Intelligent Chats",
      description: "Engage in natural conversation, bounce ideas, or brainstorm with an intelligent partner that adapts to your style.",
      accentColor: "bg-rose/10 text-rose border border-rose/20",
    },
    {
      iconName: "GraduationCap" as const,
      title: "Student Core",
      description: "Cover 16+ core subjects from computer engineering, create quiz questions, flashcards, and customize study guides.",
      accentColor: "bg-lavender/25 text-lavender border border-lavender/20",
    },
    {
      iconName: "Code2" as const,
      title: "Code Companion",
      description: "Write, review, document, and debug algorithms dynamically. Supports syntax highlighting and swift copies.",
      accentColor: "bg-gold/15 text-gold border border-gold/20",
    },
    {
      iconName: "FileText" as const,
      title: "Document Analyzer",
      description: "Drop your PDFs, DOCX, or text files directly. Summarize documents, extract answers, and export notes instantly.",
      accentColor: "bg-blush/20 text-blush border border-blush/20",
    },
    {
      iconName: "Clock" as const,
      title: "Productivity Suite",
      description: "Keep track of events, check off task items, manage budget constraints, and write notes simultaneously.",
      accentColor: "bg-rose/10 text-rose border border-rose/20",
    },
    {
      iconName: "Sparkles" as const,
      title: "Premium Atmosphere",
      description: "Lose yourself in a gorgeous calming atmosphere. Drift through sakura petals, glass aesthetics, and soft light.",
      accentColor: "bg-gold/15 text-gold border border-gold/20",
    },
  ];

  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          {...scrollReveal}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-bold tracking-widest text-rose uppercase mb-3 block">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mb-4">
            Everything You Need, In One Place
          </h2>
          <p className="text-base sm:text-lg text-text-secondary font-light">
            Combining productivity software with interactive learning inside a luxury layout.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            animate: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featureList.map((feature, idx) => (
            <FeatureCard
              key={feature.title}
              iconName={feature.iconName}
              title={feature.title}
              description={feature.description}
              accentColor={feature.accentColor}
              delay={idx * 0.05}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
