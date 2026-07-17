"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useChatStore } from "@/stores/chat-store";
import { Search, Clock, MessageCircle, ArrowRight, Trash2 } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";

export default function HistoryPage() {
  const router = useRouter();
  const chats = useChatStore((state) => state.chats);
  const deleteChat = useChatStore((state) => state.deleteChat);
  const [search, setSearch] = useState("");

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this conversation?")) {
      deleteChat(id);
    }
  };

  const filteredChats = chats.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  // Group chats by date buckets (Today, Yesterday, Earlier)
  const getGroupedChats = () => {
    const today: typeof chats = [];
    const yesterday: typeof chats = [];
    const earlier: typeof chats = [];

    const todayStr = new Date().toISOString().split("T")[0];
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterdayStr = yesterdayDate.toISOString().split("T")[0];

    filteredChats.forEach((chat) => {
      const chatDateStr = chat.updatedAt.split("T")[0];
      if (chatDateStr === todayStr) {
        today.push(chat);
      } else if (chatDateStr === yesterdayStr) {
        yesterday.push(chat);
      } else {
        earlier.push(chat);
      }
    });

    return { today, yesterday, earlier };
  };

  const { today, yesterday, earlier } = getGroupedChats();

  const renderGroup = (title: string, groupChats: typeof chats) => {
    if (groupChats.length === 0) return null;
    return (
      <div className="flex flex-col gap-3">
        <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/60 px-1.5">
          {title}
        </span>
        <div className="flex flex-col gap-3">
          {groupChats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => router.push(`/chat/${chat.id}`)}
              className="group glass border border-white/60 hover:border-rose/20 p-4 rounded-2xl flex items-center justify-between gap-4 cursor-pointer hover:bg-white/80 transition-all duration-200 shadow-soft"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-pearl flex items-center justify-center text-text-secondary/60 group-hover:text-rose group-hover:bg-rose/5 transition-all border border-border/60 shrink-0">
                  <MessageCircle size={18} />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-text truncate max-w-[180px] sm:max-w-md">
                    {chat.title}
                  </h4>
                  <span className="text-[10px] text-text-secondary font-medium mt-0.5 block select-none">
                    {formatDate(chat.updatedAt)} • {chat.messages.length} messages
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={(e) => handleDelete(chat.id, e)}
                  className="p-1.5 hover:bg-pearl text-error/80 hover:text-error rounded-lg cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete chat"
                >
                  <Trash2 size={12} />
                </button>
                <ArrowRight size={14} className="text-text-secondary/50 group-hover:text-rose group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto">
      
      {/* Title */}
      <div className="select-none">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-text">History</h1>
        <p className="text-xs sm:text-sm text-text-secondary font-light">
          Search and review your past chat conversations and outputs.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/50" size={16} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search chat titles..."
          className="w-full pl-12 pr-4 py-3.5 text-xs sm:text-sm text-text bg-white/70 border border-border/80 focus:border-rose/30 rounded-2xl outline-none shadow-soft transition-all placeholder:text-text-secondary/40 font-light"
        />
      </div>

      {/* Group listings */}
      {chats.length === 0 ? (
        <div className="glass border border-white/60 p-12 rounded-3xl flex flex-col items-center justify-center text-center gap-3">
          <Clock size={32} className="text-text-secondary/40 animate-pulse" />
          <p className="text-xs text-text-secondary font-light">No conversations logged yet.</p>
        </div>
      ) : filteredChats.length === 0 ? (
        <p className="text-xs text-text-secondary font-light text-center py-10">
          No records match your search keyword.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {renderGroup("Today", today)}
          {renderGroup("Yesterday", yesterday)}
          {renderGroup("Earlier", earlier)}
        </div>
      )}

    </div>
  );
}
