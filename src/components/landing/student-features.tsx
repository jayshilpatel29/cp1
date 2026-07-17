"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Check, FileQuestion, Sparkles } from "lucide-react";
import { scrollReveal } from "@/lib/animations";
import { SUBJECTS } from "@/lib/constants";

export function StudentFeatures() {
  const highlightFeatures = [
    { title: "Quiz & MCQ Generator", desc: "Instantly create practice assessments with custom difficulties." },
    { title: "Smart Revision Summaries", desc: "Condensed notes, formulas, and structural takeaways in one click." },
    { title: "Personal Study Planner", desc: "Automated event generation integrated with your schedule." },
  ];

  return (
    <section id="student-features" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Subject cards & descriptive text */}
          <motion.div
            variants={scrollReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col"
          >
            <span className="text-xs font-bold tracking-widest text-rose uppercase mb-3 block">
              Academics
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mb-6">
              Built for Students. Crafted for Focus.
            </h2>
            <p className="text-base sm:text-lg text-text-secondary font-light mb-8 leading-relaxed">
              Master complex topics like OS, Networks, DBMS, and DSA. Get instant assignment clarification and build summaries to ace your finals.
            </p>

            {/* List of features */}
            <div className="flex flex-col gap-4 mb-8">
              {highlightFeatures.map((item) => (
                <div key={item.title} className="flex gap-3 items-start">
                  <div className="mt-1 w-5 h-5 rounded-full bg-rose/10 flex items-center justify-center text-rose shrink-0">
                    <Check size={12} />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-text text-sm sm:text-base">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-text-secondary font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel list of subjects */}
            <div>
              <h4 className="text-xs font-bold tracking-wider text-text-secondary uppercase mb-3">
                Covered Subjects Included:
              </h4>
              <div className="flex flex-wrap gap-2 max-w-xl">
                {SUBJECTS.slice(0, 10).map((subj) => (
                  <span
                    key={subj.id}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-text-secondary bg-white border border-border/80 shadow-soft hover:border-rose/20 transition-all hover:scale-105"
                  >
                    <span>{subj.icon}</span>
                    <span>{subj.label}</span>
                  </span>
                ))}
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-rose bg-rose/5 border border-rose/10">
                  +6 More
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Mockup Interface Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-rose to-lavender opacity-10 blur-2xl rounded-3xl" />
              
              {/* Premium Classroom Interface Preview */}
              <div className="relative glass border border-white/60 rounded-3xl shadow-card overflow-hidden">
                {/* Window header bar */}
                <div className="bg-white/40 border-b border-border/60 px-5 py-3.5 flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  <span className="text-[11px] font-heading font-semibold text-text-secondary mx-auto">
                    Study Center — Operating Systems
                  </span>
                </div>

                {/* Dashboard layout simulator */}
                <div className="p-6 bg-white/30 grid grid-cols-1 sm:grid-cols-12 gap-5">
                  {/* Left Side: Mock chat conversation */}
                  <div className="sm:col-span-7 flex flex-col gap-4">
                    <div className="glass p-4 rounded-2xl text-xs flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-rose/25 text-rose flex items-center justify-center shrink-0">
                        🎓
                      </div>
                      <div>
                        <p className="font-semibold text-text mb-0.5">You</p>
                        <p className="text-text-secondary font-light">
                          Can you explain how a semaphore prevents race conditions?
                        </p>
                      </div>
                    </div>

                    <div className="glass-strong p-4 rounded-2xl text-xs flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-lavender/25 text-lavender flex items-center justify-center shrink-0">
                        🤖
                      </div>
                      <div>
                        <p className="font-semibold text-text mb-0.5">Nexus</p>
                        <p className="text-text-secondary font-light mb-2">
                          A semaphore is an integer variable used for signaling. It controls access via two atomic operations:
                        </p>
                        <code className="block p-2 rounded bg-pearl font-mono text-[10px] text-text border border-border">
                          wait(S) &#123; while(S &lt;= 0); S--; &#125;<br/>
                          signal(S) &#123; S++; &#125;
                        </code>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Mock quiz/actions card */}
                  <div className="sm:col-span-5 flex flex-col gap-4">
                    <div className="glass p-4 rounded-2xl border border-white">
                      <div className="flex items-center gap-2 mb-3">
                        <FileQuestion size={14} className="text-rose" />
                        <span className="text-xs font-bold text-text">Practice Quiz</span>
                      </div>
                      <p className="text-[11px] text-text-secondary font-light mb-3">
                        Test your semaphore understanding.
                      </p>
                      <button className="w-full py-2 bg-rose text-white text-[11px] font-semibold rounded-lg hover:shadow-hover hover:scale-[1.02] transition-all">
                        Generate 5 MCQs
                      </button>
                    </div>

                    <div className="glass p-4 rounded-2xl border border-white">
                      <div className="flex items-center gap-2 mb-3">
                        <BookOpen size={14} className="text-gold" />
                        <span className="text-xs font-bold text-text">Quick Revision</span>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <div className="h-1.5 w-full bg-pearl rounded-full overflow-hidden">
                          <div className="h-full w-[70%] bg-gold rounded-full" />
                        </div>
                        <span className="text-[9px] text-text-secondary">Progress: 70% completed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
