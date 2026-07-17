"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MessageSquare, Plus, Search, Trash2, Pin } from "lucide-react";
import { useChatStore } from "@/stores/chat-store";
import { NexusMascot } from "@/components/mascot/mascot";
import { formatDate } from "@/lib/utils";

export default function ChatListPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  
  const chats = useChatStore((state) => state.chats);
  const createChat = useChatStore((state) => state.createChat);
  const deleteChat = useChatStore((state) => state.deleteChat);
  const pinChat = useChatStore((state) => state.pinChat);

  const handleCreate = () => {
    const id = createChat();
    router.push(`/chat/${id}`);
  };

  const filteredChats = chats
    .filter((c) => c.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      // Pinned chats first, then newest
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-text">
            Conversations
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary font-light">
            Ask algorithm optimizations, clarify exam syllabus concepts, or log tasks.
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-semibold text-white bg-gradient-to-tr from-rose to-lavender hover:shadow-hover hover:scale-102 transition-all cursor-pointer"
        >
          <Plus size={14} /> New Conversation
        </button>
      </div>

      {/* Filter and search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/50" size={16} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search discussions..."
          className="w-full pl-12 pr-4 py-3.5 text-xs sm:text-sm text-text bg-white/70 border border-border/80 focus:border-rose/30 rounded-2xl outline-none shadow-soft transition-all placeholder:text-text-secondary/40 font-light"
        />
      </div>

      {/* Main chat list */}
      {filteredChats.length === 0 ? (
        <div className="glass border border-white/60 p-12 rounded-3xl flex flex-col items-center text-center gap-6">
          <NexusMascot expression="thinking" size="lg" animated={true} />
          <div>
            <h3 className="font-heading font-bold text-lg text-text">No conversations found</h3>
            <p className="text-xs text-text-secondary font-light max-w-xs mt-1 leading-relaxed">
              {search ? "No records match your search keyword." : "You haven't initialized any discussions yet."}
            </p>
          </div>
          {!search && (
            <button
              onClick={handleCreate}
              className="text-xs text-rose font-bold hover:underline cursor-pointer"
            >
              Initialize a chat bubble
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredChats.map((chat) => {
            const lastMsg = chat.messages[chat.messages.length - 1];
            return (
              <motion.div
                key={chat.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="group relative glass hover:bg-white/80 border border-white/60 hover:border-rose/20 rounded-2xl shadow-soft p-5 transition-all duration-200 flex flex-col justify-between min-h-[140px]"
              >
                <div className="flex justify-between items-start gap-2">
                  <div
                    onClick={() => router.push(`/chat/${chat.id}`)}
                    className="flex-1 cursor-pointer"
                  >
                    <h3 className="font-heading font-bold text-sm text-text line-clamp-1 group-hover:text-rose transition-colors">
                      {chat.title}
                    </h3>
                    <p className="text-[11px] text-text-secondary font-light line-clamp-2 mt-1.5 leading-relaxed">
                      {lastMsg ? lastMsg.content : "No messages. Let's send a welcome greeting."}
                    </p>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={() => pinChat(chat.id)}
                      className={`p-1.5 hover:bg-pearl text-text-secondary rounded-lg cursor-pointer ${
                        chat.pinned ? "text-rose bg-rose/5" : ""
                      }`}
                      title={chat.pinned ? "Unpin chat" : "Pin chat"}
                    >
                      <Pin size={10} className={chat.pinned ? "fill-current" : ""} />
                    </button>
                    <button
                      onClick={() => deleteChat(chat.id)}
                      className="p-1.5 hover:bg-pearl text-error/80 hover:text-error rounded-lg cursor-pointer"
                      title="Delete chat"
                    >
                      <Trash2 size={10} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border/40 pt-3 mt-4 text-[10px] text-text-secondary font-medium select-none">
                  <span>{formatDate(chat.updatedAt)}</span>
                  <span>{chat.messages.length} messages</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
