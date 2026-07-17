"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, ThumbsUp, ThumbsDown, Share2, Check, RefreshCw } from "lucide-react";
import { Message } from "@/types";
import { cn, formatRelativeTime } from "@/lib/utils";

interface ChatBubbleProps {
  message: Message;
  onLike?: () => void;
  onDislike?: () => void;
  onRegenerate?: () => void;
}

export function ChatBubble({ message, onLike, onDislike, onRegenerate }: ChatBubbleProps) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(message.liked || false);
  const [disliked, setDisliked] = useState(message.disliked || false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy message:", err);
    }
  };

  const handleLike = () => {
    setLiked(!liked);
    if (disliked) setDisliked(false);
    onLike?.();
  };

  const handleDislike = () => {
    setDisliked(!disliked);
    if (liked) setLiked(false);
    onDislike?.();
  };

  // Basic custom renderer to format code blocks and headings in message content
  const renderMessageContent = (text: string) => {
    const parts = text.split(/(\`\`\`[a-z]*[\s\S]*?\`\`\`)/g);

    return parts.map((part, index) => {
      // Check if this part is a code block
      if (part.startsWith("```")) {
        const lines = part.split("\n");
        const header = lines[0].replace("```", "").trim();
        const code = lines.slice(1, -1).join("\n");

        return (
          <div key={index} className="my-4 rounded-xl overflow-hidden border border-border shadow-soft bg-pearl font-mono text-[11px] sm:text-xs">
            {header && (
              <div className="bg-white px-4 py-2 border-b border-border/80 flex justify-between items-center text-text-secondary/70">
                <span className="font-heading font-bold text-[10px] uppercase tracking-wider">{header}</span>
                <span className="text-[9px]">Syntax Highlighted</span>
              </div>
            )}
            <pre className="p-4 overflow-x-auto text-text leading-relaxed whitespace-pre font-light">
              <code>{code}</code>
            </pre>
          </div>
        );
      }

      // Render standard paragraph with basic markdown styles
      const lineParts = part.split("\n").map((line, lIdx) => {
        // Render headings
        if (line.startsWith("### ")) {
          return <h3 key={lIdx} className="font-heading font-bold text-base text-text mt-4 mb-2">{line.replace("### ", "")}</h3>;
        }
        if (line.startsWith("## ")) {
          return <h2 key={lIdx} className="font-heading font-bold text-lg text-text mt-5 mb-2.5">{line.replace("## ", "")}</h2>;
        }
        // Render list bullets
        if (line.startsWith("- ") || line.startsWith("* ")) {
          return (
            <li key={lIdx} className="ml-4 list-disc text-xs sm:text-sm text-text-secondary font-light mb-1.5 leading-relaxed">
              {line.slice(2)}
            </li>
          );
        }
        // Bold formatting
        if (line.includes("**")) {
          const boldParts = line.split(/\*\*([\s\S]*?)\*\*/g);
          return (
            <p key={lIdx} className="text-xs sm:text-sm leading-relaxed mb-2 font-light text-text-secondary">
              {boldParts.map((bp, bpIdx) => bpIdx % 2 === 1 ? <strong key={bpIdx} className="font-semibold text-text">{bp}</strong> : bp)}
            </p>
          );
        }
        // Empty lines
        if (line.trim() === "") return <div key={lIdx} className="h-2" />;

        return (
          <p key={lIdx} className="text-xs sm:text-sm leading-relaxed mb-2 font-light text-text-secondary">
            {line}
          </p>
        );
      });

      return <div key={index}>{lineParts}</div>;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn("flex flex-col max-w-[85%] sm:max-w-[75%] gap-1.5 group", isUser ? "self-end items-end" : "self-start items-start")}
    >
      {/* Bubble container */}
      <div
        className={cn(
          "px-5 py-4 rounded-2xl shadow-soft relative overflow-hidden transition-shadow border",
          isUser
            ? "bg-gradient-to-tr from-rose via-blush to-rose text-white border-rose/30 rounded-tr-sm shadow-hover"
            : "bg-white text-text border-border rounded-tl-sm"
        )}
      >
        {isUser ? (
          <p className="text-xs sm:text-sm font-medium leading-relaxed whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="flex flex-col">{renderMessageContent(message.content)}</div>
        )}
      </div>

      {/* Footer Info & Message Actions */}
      <div className={cn("flex items-center gap-3.5 px-1.5 text-[10px] font-semibold text-text-secondary/70")}>
        <span>{formatRelativeTime(message.timestamp)}</span>
        
        {/* Hover group action buttons */}
        {!isUser && (
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handleCopy}
              className="hover:text-rose transition-colors cursor-pointer"
              title="Copy response"
            >
              {copied ? <Check size={10} className="text-success" /> : <Copy size={10} />}
            </button>
            <button
              onClick={handleLike}
              className={cn("hover:text-rose transition-colors cursor-pointer", liked && "text-rose")}
              title="Helpful"
            >
              <ThumbsUp size={10} className={cn(liked && "fill-rose/20")} />
            </button>
            <button
              onClick={handleDislike}
              className={cn("hover:text-rose transition-colors cursor-pointer", disliked && "text-rose")}
              title="Not helpful"
            >
              <ThumbsDown size={10} className={cn(disliked && "fill-rose/20")} />
            </button>
            {onRegenerate && (
              <button
                onClick={onRegenerate}
                className="hover:text-rose transition-colors cursor-pointer animate-[spin-slow_20s_linear_infinite_paused]"
                title="Regenerate"
              >
                <RefreshCw size={10} />
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
