"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MessageCircle, FileText, StickyNote, Calendar, ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { NexusMascot } from "@/components/mascot/mascot";
import { useChatStore } from "@/stores/chat-store";
import { useNotesStore } from "@/stores/notes-store";
import { useCalendarStore } from "@/stores/calendar-store";
import { useExpensesStore } from "@/stores/expenses-store";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  const router = useRouter();
  const [greeting, setGreeting] = useState("Welcome back");
  
  // Connect stores
  const chats = useChatStore((state) => state.chats);
  const createChat = useChatStore((state) => state.createChat);
  const notes = useNotesStore((state) => state.notes);
  const events = useCalendarStore((state) => state.events);
  const expenses = useExpensesStore((state) => state.expenses);

  // Set greeting based on time of day
  useEffect(() => {
    const hr = new Date().getHours();
    if (hr < 12) setGreeting("Good morning");
    else if (hr < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  // Action clicks
  const handleNewChat = () => {
    const newId = createChat();
    router.push(`/chat/${newId}`);
  };

  const actions = [
    {
      title: "New Conversation",
      desc: "Bounce ideas or solve a problem",
      icon: MessageCircle,
      color: "bg-rose/10 text-rose border-rose/25",
      onClick: handleNewChat,
    },
    {
      title: "Upload Document",
      desc: "Analyze and summarize draft files",
      icon: FileText,
      color: "bg-blush/20 text-blush border-blush/20",
      onClick: () => router.push("/documents"),
    },
    {
      title: "Create Note",
      desc: "Draft styled markdown summaries",
      icon: StickyNote,
      color: "bg-lavender/25 text-lavender border-lavender/20",
      onClick: () => router.push("/notes"),
    },
    {
      title: "Schedule Event",
      desc: "Align final exams or project tasks",
      icon: Calendar,
      color: "bg-gold/15 text-gold border-gold/20",
      onClick: () => router.push("/calendar"),
    },
  ];

  // Calculate sum of current month's expenses
  const currentMonthStr = new Date().toISOString().slice(0, 7);
  const monthlyExpensesSum = expenses
    .filter((e) => e.date.startsWith(currentMonthStr))
    .reduce((sum, e) => sum + e.amount, 0);

  const stats = [
    { label: "Active Chats", value: chats.length, detail: "Total discussions" },
    { label: "Saved Notes", value: notes.length, detail: "Markdown files" },
    { label: "Calendar Events", value: events.length, detail: "Upcoming listings" },
    { label: "Monthly Outlay", value: formatCurrency(monthlyExpensesSum), detail: "Log ledger sums" },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="flex flex-col gap-8 w-full"
    >
      {/* 1. Welcome Card */}
      <motion.div
        variants={staggerItem}
        className="relative overflow-hidden p-6 sm:p-10 rounded-3xl border border-white/60 shadow-soft glass bg-gradient-to-tr from-white/80 via-pearl/40 to-white/80"
      >
        {/* Glow */}
        <div className="absolute -right-20 -top-20 w-80 h-80 opacity-[0.04] bg-rose rounded-full blur-3xl" />
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
          <div className="text-center sm:text-left">
            <span className="text-xs font-bold tracking-widest uppercase text-rose mb-2 block">
              Dashboard Hub
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-text leading-tight mb-3">
              {greeting}, Jayshil Desai
            </h1>
            <p className="text-sm text-text-secondary font-light max-w-xl">
              Here is an overview of your active companions. Create new discussions, edit checklist tasks, or verify logs below.
            </p>
          </div>
          <div className="shrink-0 animate-[float_4s_ease-in-out_infinite]">
            <NexusMascot expression="happy" size="lg" animated={true} />
          </div>
        </div>
      </motion.div>

      {/* 2. Quick Actions */}
      <motion.div variants={staggerItem} className="flex flex-col gap-4">
        <h2 className="text-lg font-heading font-bold text-text px-1">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {actions.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.title}
                onClick={act.onClick}
                className="group text-left glass border border-white/60 p-6 rounded-2xl shadow-soft hover:shadow-hover hover:-translate-y-0.5 transition-all duration-300 card-shine flex flex-col justify-between cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${act.color}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm text-text mb-1 group-hover:text-rose transition-colors">
                    {act.title}
                  </h3>
                  <p className="text-[11px] text-text-secondary font-light">
                    {act.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* 3. Stats Rows */}
      <motion.div variants={staggerItem} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="glass border border-white/60 p-6 rounded-2xl shadow-soft flex flex-col justify-between"
          >
            <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/60 mb-2 block">
              {stat.label}
            </span>
            <div>
              <div className="text-2xl sm:text-3xl font-heading font-extrabold text-text tracking-tight mb-1">
                {stat.value}
              </div>
              <span className="text-[10px] text-text-secondary font-light">
                {stat.detail}
              </span>
            </div>
          </div>
        ))}
      </motion.div>

      {/* 4. Bottom grid: Recent chats & Next tasks */}
      <motion.div variants={staggerItem} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Chats list */}
        <div className="lg:col-span-7 glass border border-white/60 p-6 rounded-2xl shadow-soft">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-heading font-bold text-base text-text flex items-center gap-2">
              <MessageCircle size={16} className="text-rose" /> Recent Conversations
            </h3>
            {chats.length > 0 && (
              <button
                onClick={() => router.push("/chat")}
                className="text-[10px] font-bold text-rose flex items-center gap-0.5 hover:underline cursor-pointer"
              >
                View All <ArrowRight size={10} />
              </button>
            )}
          </div>

          {chats.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center gap-2">
              <span className="text-3xl">💬</span>
              <p className="text-xs text-text-secondary font-light">No discussions logged yet.</p>
              <button
                onClick={handleNewChat}
                className="text-xs text-rose font-bold hover:underline mt-1 cursor-pointer"
              >
                Start one now
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {chats.slice(0, 4).map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => router.push(`/chat/${chat.id}`)}
                  className="flex items-center justify-between p-3.5 bg-white/40 border border-border/40 hover:border-rose/20 rounded-xl cursor-pointer hover:bg-white/70 transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose/30 shrink-0" />
                    <span className="text-xs font-bold text-text truncate max-w-[240px]">
                      {chat.title}
                    </span>
                  </div>
                  <span className="text-[10px] text-text-secondary font-medium">
                    {chat.messages.length} messages
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Small calendar review checklist */}
        <div className="lg:col-span-5 glass border border-white/60 p-6 rounded-2xl shadow-soft">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-heading font-bold text-base text-text flex items-center gap-2">
              <Calendar size={16} className="text-gold" /> Upcoming Schedules
            </h3>
            {events.length > 0 && (
              <button
                onClick={() => router.push("/calendar")}
                className="text-[10px] font-bold text-rose flex items-center gap-0.5 hover:underline cursor-pointer"
              >
                Calendar <ArrowRight size={10} />
              </button>
            )}
          </div>

          {events.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center gap-2">
              <span className="text-3xl">📅</span>
              <p className="text-xs text-text-secondary font-light">No upcoming events scheduled.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {events.slice(0, 3).map((ev) => (
                <div key={ev.id} className="flex gap-3.5 items-start">
                  <div
                    className="w-1.5 h-10 rounded-full shrink-0"
                    style={{ backgroundColor: ev.color || "#F48FB1" }}
                  />
                  <div>
                    <h4 className="text-xs font-bold text-text line-clamp-1">{ev.title}</h4>
                    <p className="text-[10px] text-text-secondary font-medium mt-0.5">
                      {ev.date} {ev.startTime && `• ${ev.startTime}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </motion.div>
    </motion.div>
  );
}
