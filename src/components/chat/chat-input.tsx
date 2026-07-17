"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, Mic, Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSend: (content: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({ onSend, disabled, placeholder = "What's on your mind?" }: ChatInputProps) {
  const [content, setContent] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isRecording, setIsRecording] = useState(false);

  // Auto-resize height of text area based on row values
  useEffect(() => {
    const area = textareaRef.current;
    if (!area) return;
    area.style.height = "auto";
    area.style.height = `${Math.min(area.scrollHeight, 160)}px`;
  }, [content]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!content.trim() || disabled) return;
    onSend(content.trim());
    setContent("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const toggleVoice = () => {
    if (disabled) return;
    setIsRecording(!isRecording);
    // Simple speech simulation
    if (!isRecording) {
      setTimeout(() => {
        setContent("How can I structure my study planner for the final exams next week?");
        setIsRecording(false);
      }, 2500);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full relative">
      <div className="glass border border-white/60 focus-within:border-rose/40 rounded-2xl shadow-soft focus-within:shadow-hover p-2 transition-all duration-300 flex items-end gap-2 bg-white/70">
        
        {/* Attachment Button */}
        <button
          type="button"
          disabled={disabled}
          className="p-3 hover:bg-pearl text-text-secondary/70 hover:text-text rounded-xl shrink-0 transition-colors cursor-pointer"
          title="Upload attachments"
        >
          <Paperclip size={18} />
        </button>

        {/* Dynamic Textarea */}
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isRecording ? "Listening to your voice..." : placeholder}
          disabled={disabled || isRecording}
          rows={1}
          className="flex-1 max-h-[160px] min-h-[44px] py-3 px-2 text-xs sm:text-sm text-text bg-transparent border-0 outline-none resize-none placeholder:text-text-secondary/50 font-light"
        />

        {/* Voice Trigger Button */}
        <button
          type="button"
          onClick={toggleVoice}
          disabled={disabled}
          className={cn(
            "p-3 rounded-xl shrink-0 transition-all cursor-pointer",
            isRecording
              ? "bg-rose text-white animate-pulse"
              : "hover:bg-pearl text-text-secondary/70 hover:text-text"
          )}
          title={isRecording ? "Stop voice recognition" : "Speak to Nexus"}
        >
          <Mic size={18} />
        </button>

        {/* Send Button */}
        <button
          type="submit"
          disabled={!content.trim() || disabled || isRecording}
          className={cn(
            "p-3 rounded-xl shrink-0 text-white transition-all cursor-pointer",
            content.trim() && !disabled && !isRecording
              ? "bg-gradient-to-tr from-rose to-lavender hover:shadow-hover hover:scale-102"
              : "bg-border text-text-secondary/30 pointer-events-none"
          )}
          title="Send message"
        >
          <Send size={16} />
        </button>

      </div>
    </form>
  );
}
