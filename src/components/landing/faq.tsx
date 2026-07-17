"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { scrollReveal } from "@/lib/animations";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-border/80">
      <button
        onClick={onToggle}
        className="w-full py-6 flex justify-between items-center text-left hover:text-rose transition-colors duration-200"
      >
        <span className="font-heading font-bold text-base sm:text-lg text-text">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-text-secondary hover:text-rose shrink-0"
        >
          <ChevronDown size={18} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm sm:text-base text-text-secondary font-light leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is Nexus?",
      answer: "Nexus is a premium all-in-one companion app for students and creators. It integrates conversational assistance, smart code analysis, academic study systems, note editing, expenses ledger logs, and event planning under a beautiful light-themed workspace.",
    },
    {
      question: "Is my data private and secure?",
      answer: "Absolutely. All documents, notes, expense logs, chat histories, and schedule configurations are processed and saved locally in your secure web storage context. We do not store or track any of your entries on remote servers.",
    },
    {
      question: "Does it support PDF and doc analysis?",
      answer: "Yes! You can upload PDFs, DOCX, and TXT files directly to the Documents tab. Nexus scans, highlights, extracts, and summarizes the contents, allowing you to instantly create practice tests or save summaries to Notes.",
    },
    {
      question: "Can I use it for programming help?",
      answer: "Yes, our Code Companion has dedicated logic to explain algorithm structures, review functional bugs, translate logic (like Java to JavaScript), and write markdown doc blocks with full syntax highlighting.",
    },
    {
      question: "Is there a dark theme or cyberpunk design?",
      answer: "No. Nexus is deliberately crafted using a luxurious light Ivory theme with soft pink accents and delicate sakura flows. We built it to be calming and beautiful, prioritizing visual relief during heavy study sessions.",
    },
    {
      question: "What subjects are supported in the academic system?",
      answer: "Nexus covers 16+ core subjects including Java, Python, C++, DBMS, Operating Systems, Computer Networks, Data Structures & Algorithms, and Software Engineering. It features revision guides and study schedules for each.",
    },
    {
      question: "How does the mascot work?",
      answer: "Nexus is a cute, friendly robot mascot that floats gently and changes expressions (happy, thinking, waving, excited, sleeping) depending on which module you are currently interacting with.",
    },
    {
      question: "Are there keyboard shortcuts?",
      answer: "Yes, you can toggle active sections, send chat bubbles with Ctrl+Enter, search all folders with Ctrl+K, and open menus using standard accessible keys.",
    },
  ];

  return (
    <section id="faq" className="py-24 px-6 relative bg-pearl/40">
      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <motion.div
          {...scrollReveal}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold tracking-widest text-rose uppercase mb-3 block">
            Information
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-text-secondary font-light">
            Got questions about Nexus? We have compiled explanations to guide you.
          </p>
        </motion.div>

        {/* FAQs Accordion */}
        <div className="glass p-6 sm:p-10 rounded-3xl border border-white/60 shadow-soft">
          {faqs.map((faq, idx) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
