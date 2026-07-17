"use client";

import React from "react";
import { NexusMascot } from "../mascot/mascot";
import { CHAT_SUGGESTIONS } from "@/lib/constants";

interface EmptyChatStateProps {
  onSelectSuggestion: (prompt: string) => void;
}

export function EmptyChatState({ onSelectSuggestion }: EmptyChatStateProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 max-w-2xl mx-auto gap-8 select-none">
      
      {/* 1. Waving Mascot */}
      <div className="animate-[float_3.5s_ease-in-out_infinite] scale-110">
        <NexusMascot expression="waving" size="xl" animated={true} />
      </div>

      {/* 2. Welcome messaging */}
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-text tracking-tight">
          What would you like to explore?
        </h2>
        <p className="text-sm text-text-secondary font-light max-w-md leading-relaxed">
          I'm Nexus, your everyday companion. Ask me code algorithms, drop homework documents, or manage details below.
        </p>
      </div>

      {/* 3. Interactive suggestion chips */}
      <div className="w-full flex flex-col gap-2.5">
        <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/55">
          Select a quick prompt to start:
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CHAT_SUGGESTIONS.map((sug) => (
            <button
              key={sug.label}
              onClick={() => onSelectSuggestion(sug.prompt)}
              className="glass border border-white hover:border-rose/25 p-3 rounded-xl shadow-soft hover:shadow-hover text-xs font-semibold text-text hover:text-rose hover:-translate-y-0.5 transition-all duration-200 text-left flex items-center gap-2 cursor-pointer"
            >
              <span className="text-sm shrink-0">{sug.icon}</span>
              <span className="truncate">{sug.label}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
