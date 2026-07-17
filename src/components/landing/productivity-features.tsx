"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, StickyNote, Wallet, CheckSquare, Plus } from "lucide-react";
import { scrollReveal } from "@/lib/animations";

export function ProductivityFeatures() {
  return (
    <section id="productivity-features" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <motion.div
          {...scrollReveal}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-xs font-bold tracking-widest text-rose uppercase mb-3 block">
            Tools
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mb-4">
            Structured for Productivity
          </h2>
          <p className="text-base sm:text-lg text-text-secondary font-light">
            Stay organized, log financial categories, edit records, and structure events in one integrated flow.
          </p>
        </motion.div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card 1: Notes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="group relative glass p-6 rounded-3xl shadow-soft hover:shadow-hover border border-white/60 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 min-h-[300px]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-rose/10 text-rose flex items-center justify-center mb-6">
                <StickyNote size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg text-text mb-2">Smart Notes</h3>
              <p className="text-xs text-text-secondary font-light leading-relaxed mb-4">
                Rich Markdown summaries, checklist tags, and customizable aesthetic colors.
              </p>
            </div>
            
            {/* Visual Mini Mockup */}
            <div className="bg-white/60 border border-border/60 rounded-xl p-3 flex flex-col gap-1.5 shadow-soft">
              <div className="flex justify-between items-center text-[10px] font-bold text-text-secondary">
                <span>Subject Outline</span>
                <span className="text-[8px] bg-rose/10 text-rose px-1.5 py-0.5 rounded">Core</span>
              </div>
              <div className="w-full h-1 bg-border/40 rounded" />
              <div className="w-[80%] h-1 bg-border/40 rounded" />
            </div>
          </motion.div>

          {/* Card 2: Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="group relative glass p-6 rounded-3xl shadow-soft hover:shadow-hover border border-white/60 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 min-h-[300px]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-lavender/25 text-lavender flex items-center justify-center mb-6">
                <Calendar size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg text-text mb-2">Daily Calendar</h3>
              <p className="text-xs text-text-secondary font-light leading-relaxed mb-4">
                Organize assignments, mock exam schedules, and team briefings.
              </p>
            </div>

            {/* Visual Mini Mockup */}
            <div className="bg-white/60 border border-border/60 rounded-xl p-3 grid grid-cols-7 gap-1 shadow-soft">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded flex items-center justify-center text-[8px] font-bold ${
                    i === 8 ? "bg-rose text-white" : "text-text-secondary bg-pearl/40"
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Expense Manager */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="group relative glass p-6 rounded-3xl shadow-soft hover:shadow-hover border border-white/60 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 min-h-[300px]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-gold/15 text-gold flex items-center justify-center mb-6">
                <Wallet size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg text-text mb-2">Expense Manager</h3>
              <p className="text-xs text-text-secondary font-light leading-relaxed mb-4">
                Record budgets, track monthly subscription plans, and chart category expenses.
              </p>
            </div>

            {/* Visual Mini Mockup */}
            <div className="bg-white/60 border border-border/60 rounded-xl p-3 flex flex-col gap-2 shadow-soft">
              <div className="flex justify-between items-center text-[10px] font-bold">
                <span className="text-text-secondary">Expenses</span>
                <span className="text-rose">$146.50</span>
              </div>
              <div className="w-full bg-pearl h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-rose to-lavender h-full w-[65%]" />
              </div>
            </div>
          </motion.div>

          {/* Card 4: To-do lists */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="group relative glass p-6 rounded-3xl shadow-soft hover:shadow-hover border border-white/60 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 min-h-[300px]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blush/20 text-blush flex items-center justify-center mb-6">
                <CheckSquare size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg text-text mb-2">Task Manager</h3>
              <p className="text-xs text-text-secondary font-light leading-relaxed mb-4">
                Track checklist task items, status tags, and configure push reminders.
              </p>
            </div>

            {/* Visual Mini Mockup */}
            <div className="bg-white/60 border border-border/60 rounded-xl p-3 flex flex-col gap-2 shadow-soft">
              <div className="flex items-center gap-2 text-[9px] text-text-secondary">
                <div className="w-3 h-3 rounded border border-rose flex items-center justify-center text-white bg-rose">
                  ✓
                </div>
                <span className="line-through">Design home mockups</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] text-text-secondary">
                <div className="w-3 h-3 rounded border border-border" />
                <span>Write API models</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
