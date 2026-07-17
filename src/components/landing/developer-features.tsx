"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code, Terminal, Zap, Shield, Play } from "lucide-react";
import { scrollReveal } from "@/lib/animations";

export function DeveloperFeatures() {
  const highlights = [
    { icon: Terminal, title: "Optimize Complexity", desc: "Refactor algorithms and analyze execution bottlenecks." },
    { icon: Zap, title: "Translate Languages", desc: "Convert Java functions to Python decorators or TypeScript interfaces." },
    { icon: Shield, title: "Find Vulnerabilities", desc: "Scan blocks of logic for edge cases and security leaks." },
  ];

  return (
    <section id="developer-features" className="py-24 px-6 relative bg-pearl/40 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Beautiful mock code editor */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 order-2 lg:order-1"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-rose via-lavender to-peach opacity-15 blur-3xl rounded-3xl" />
              
              {/* Luxury editor window */}
              <div className="relative glass border border-white/60 rounded-2xl shadow-card overflow-hidden">
                {/* Header bar */}
                <div className="bg-white/40 border-b border-border px-5 py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                    <span className="text-[11px] font-heading font-semibold text-text-secondary ml-3">
                      nexus-companion.ts
                    </span>
                  </div>
                  {/* Visual run indicator */}
                  <div className="flex items-center gap-1 bg-white/60 border border-border/80 px-2.5 py-1 rounded-md text-[10px] font-bold text-text-secondary hover:text-text cursor-pointer transition-all">
                    <Play size={10} className="fill-current" /> Run Test
                  </div>
                </div>

                {/* Editor Content */}
                <div className="p-6 bg-white/30 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto">
                  <div className="flex gap-4">
                    {/* Line numbers */}
                    <div className="text-text/30 text-right select-none border-r border-border/60 pr-4 shrink-0">
                      <div>1</div>
                      <div>2</div>
                      <div>3</div>
                      <div>4</div>
                      <div>5</div>
                      <div>6</div>
                      <div>7</div>
                    </div>
                    {/* Code block */}
                    <div className="text-text font-light whitespace-pre">
                      <div>
                        <span className="text-rose font-bold">const</span>{" "}
                        <span className="text-text font-bold">optimizeMatrix</span> = (
                        <span className="text-text-secondary">grid</span>:{" "}
                        <span className="text-lavender font-bold">number[][]</span>
                        ) =&gt; &#123;
                      </div>
                      <div>  <span className="text-text/40">// Refactored for spatial locality</span></div>
                      <div>  <span className="text-rose font-bold">const</span> size = grid.length;</div>
                      <div>  <span className="text-rose font-bold">const</span> cache = <span className="text-rose font-bold">new</span> Map();</div>
                      <div>  <span className="text-text/40">// Staggered computation cache layer</span></div>
                      <div>  <span className="text-rose font-bold">return</span> grid.flatMap(row =&gt; row.map(v =&gt; v * 1.618));</div>
                      <div>&#125;;</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Text and key benefits */}
          <motion.div
            variants={scrollReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center"
          >
            <span className="text-xs font-bold tracking-widest text-rose uppercase mb-3 block">
              Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mb-6">
              Write Clean Logic. Understand Algorithms.
            </h2>
            <p className="text-base sm:text-lg text-text-secondary font-light mb-8 leading-relaxed">
              Review codebases, explain system architecture, draft clean documentation, 
              and resolve edge bugs without losing focus. Designed specifically for next-gen developers.
            </p>

            {/* highlights list */}
            <div className="flex flex-col gap-6">
              {highlights.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center text-rose shadow-soft">
                      <ItemIcon size={18} />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-text text-base mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-text-secondary font-light">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
