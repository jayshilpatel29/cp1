"use client";

import React, { useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/navigation";
import { ChevronLeft, Trash2, Pin, ArrowDown } from "lucide-react";
import { useChatStore } from "@/stores/chat-store";
import { ChatBubble } from "@/components/chat/chat-bubble";
import { ChatInput } from "@/components/chat/chat-input";
import { TypingIndicator } from "@/components/chat/typing-indicator";
import { EmptyChatState } from "@/components/chat/empty-chat-state";

export default function IndividualChatPage() {
  const router = useRouter();
  const params = useParams();
  const chatId = params.id as string;

  const chats = useChatStore((state) => state.chats);
  const activeChatId = useChatStore((state) => state.activeChatId);
  const isTyping = useChatStore((state) => state.isTyping);
  const setActiveChat = useChatStore((state) => state.setActiveChat);
  const sendMessage = useChatStore((state) => state.sendMessage);
  const deleteChat = useChatStore((state) => state.deleteChat);
  const pinChat = useChatStore((state) => state.pinChat);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync activeChatId in store
  useEffect(() => {
    if (chatId) {
      setActiveChat(chatId);
    }
  }, [chatId, setActiveChat]);

  const activeChat = chats.find((c) => c.id === chatId);

  // Auto-scroll to bottom on new messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat?.messages, isTyping]);

  if (!activeChat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
        <span className="text-4xl">🔍</span>
        <h3 className="font-heading font-bold text-lg text-text">Conversation not found</h3>
        <button
          onClick={() => router.push("/chat")}
          className="text-xs text-rose font-bold hover:underline cursor-pointer"
        >
          Return to chat list
        </button>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this conversation?")) {
      deleteChat(chatId);
      router.push("/chat");
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between max-h-[calc(100vh-64px)] md:max-h-screen relative -m-6 sm:-m-8 p-6 sm:p-8">
      
      {/* 1. Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-4 mb-4 select-none bg-ivory/80 backdrop-blur-md relative z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/chat")}
            className="p-2 hover:bg-pearl text-text-secondary hover:text-text rounded-xl transition-all cursor-pointer"
            title="Back to list"
          >
            <ChevronLeft size={16} />
          </button>
          <div>
            <h1 className="text-sm font-bold text-text line-clamp-1 max-w-[200px] sm:max-w-sm">
              {activeChat.title}
            </h1>
            <span className="text-[10px] text-text-secondary font-medium uppercase tracking-wider">
              {activeChat.category || "General"} Category
            </span>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => pinChat(chatId)}
            className={`p-2 hover:bg-pearl text-text-secondary rounded-xl transition-colors cursor-pointer ${
              activeChat.pinned ? "text-rose bg-rose/5" : ""
            }`}
            title={activeChat.pinned ? "Unpin chat" : "Pin chat"}
          >
            <Pin size={14} className={activeChat.pinned ? "fill-current" : ""} />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 hover:bg-pearl text-error/80 hover:text-error rounded-xl transition-colors cursor-pointer"
            title="Delete conversation"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* 2. Messages List Scrollable Window */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-6 py-4 px-1.5 scrollbar-none relative z-10">
        {activeChat.messages.length === 0 ? (
          <EmptyChatState onSelectSuggestion={(prompt) => sendMessage(prompt)} />
        ) : (
          <>
            {activeChat.messages.map((msg) => (
              <ChatBubble
                key={msg.id}
                message={msg}
                onRegenerate={() => sendMessage(msg.content)}
              />
            ))}
            {isTyping && <TypingIndicator />}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 3. Input block */}
      <div className="pt-4 bg-gradient-to-t from-ivory via-ivory to-transparent pb-2 relative z-20">
        <ChatInput
          onSend={(val) => sendMessage(val)}
          disabled={isTyping}
        />
      </div>

    </div>
  );
}
