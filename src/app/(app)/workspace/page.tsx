"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MessageSquare, Code, GraduationCap, FileText, Globe, PenTool, Plus } from "lucide-react";
import { useChatStore } from "@/stores/chat-store";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function WorkspaceHubPage() {
  const router = useRouter();
  const createChat = useChatStore((state) => state.createChat);

  const handleStartTool = (category: string) => {
    // Maps feature clicks to redirect chats with custom tagging categories
    const newId = createChat(category as any);
    router.push(`/chat/${newId}`);
  };

  const tools = [
    {
      id: "general",
      title: "Chat Assistant",
      desc: "Natural conversation thread companion with secure session memories.",
      icon: MessageSquare,
      color: "bg-rose/10 text-rose border-rose/25",
    },
    {
      id: "coding",
      title: "Coding Assistant",
      desc: "Generate optimized syntax, translate programming patterns, and review code blocks.",
      icon: Code,
      color: "bg-lavender/25 text-lavender border-lavender/20",
    },
    {
      id: "study",
      title: "Student Core",
      desc: "Draft study revisions, generate MCQs, and prepare for academic engineering subjects.",
      icon: GraduationCap,
      color: "bg-gold/15 text-gold border-gold/20",
    },
    {
      id: "documents",
      title: "Document Assistant",
      desc: "Upload handbook copies. Extract key questions, index outlines, and summarize notes.",
      icon: FileText,
      color: "bg-blush/20 text-blush border-blush/20",
    },
    {
      id: "writing",
      title: "Translation Module",
      desc: "Correct grammars, rewrite creative paragraphs, and rephrase professional outlines.",
      icon: Globe,
      color: "bg-rose/10 text-rose border-rose/25",
    },
    {
      id: "writing_pro",
      title: "Professional Editor",
      desc: "Craft high-end essays, letters, email outlines, and summaries in seconds.",
      icon: PenTool,
      color: "bg-gold/15 text-gold border-gold/20",
    },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="flex flex-col gap-6 w-full max-w-5xl mx-auto"
    >
      {/* Title */}
      <motion.div variants={staggerItem} className="select-none">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-text">Workspace</h1>
        <p className="text-xs sm:text-sm text-text-secondary font-light">
          A collection of specialized modules to guide you through your studies, scripting, and outlines.
        </p>
      </motion.div>

      {/* Grid of tools */}
      <motion.div
        variants={staggerContainer}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-2"
      >
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <motion.div
              key={tool.id}
              variants={staggerItem}
              onClick={() => handleStartTool(tool.id)}
              className="group glass border border-white/60 p-6 rounded-2xl shadow-soft hover:shadow-hover hover:-translate-y-0.5 transition-all duration-300 card-shine flex flex-col justify-between cursor-pointer min-h-[170px]"
            >
              <div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${tool.color}`}>
                  <Icon size={18} />
                </div>
                <h3 className="font-heading font-bold text-sm text-text group-hover:text-rose transition-colors mb-1">
                  {tool.title}
                </h3>
                <p className="text-[11px] text-text-secondary font-light leading-relaxed">
                  {tool.desc}
                </p>
              </div>

              <div className="flex justify-end mt-4">
                <span className="w-6 h-6 rounded-full bg-pearl group-hover:bg-rose/10 text-text-secondary group-hover:text-rose flex items-center justify-center transition-colors">
                  <Plus size={12} />
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
