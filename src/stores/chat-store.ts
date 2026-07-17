import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Chat, Message, ChatCategory } from "@/types";
import { STORAGE_KEYS } from "@/lib/constants";
import { generateId } from "@/lib/utils";

interface ChatState {
  chats: Chat[];
  activeChatId: string | null;
  isTyping: boolean;
  createChat: (category?: ChatCategory) => string;
  deleteChat: (id: string) => void;
  setActiveChat: (id: string | null) => void;
  sendMessage: (content: string, attachments?: Message["attachments"]) => Promise<void>;
  pinChat: (id: string) => void;
  clearAll: () => void;
}

// Helper to generate mock premium assistant response based on message content
function getMockResponse(userInput: string): string {
  const input = userInput.toLowerCase();
  
  if (input.includes("code") || input.includes("program") || input.includes("javascript") || input.includes("python") || input.includes("function")) {
    return `Here is a clean, optimized JavaScript implementation for your request:

\`\`\`javascript
/**
 * Fast, recursive fibonacci sequence generator with memoization.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function fibonacci(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  
  memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
  return memo[n];
}

// Example usage:
console.log(fibonacci(10)); // Outputs: 55
\`\`\`

Let me know if you would like me to explain the algorithmic complexity in detail or rewrite it in another language like Python or Rust!`;
  }
  
  if (input.includes("study") || input.includes("learn") || input.includes("exam") || input.includes("explain") || input.includes("concept")) {
    return `### Core Concept Understanding

Let's break down this topic into easily digestible modules:

1. **The Fundamental Principle**: At its core, this concept operates on the idea of modular encapsulation. Every element maintains its own state and acts independently.
2. **Real-world Analogy**: Think of it like a set of kitchen appliances. The toaster toasted bread, the blender blends fruits. They don't need to know how each other work internally; they just need to receive input and produce the correct output.
3. **Common Pitfalls**: Beginners often create tight coupling where modules depend directly on each other's private states.

Would you like to generate a quick **quiz** or **multiple-choice questions** on this topic to test your understanding?`;
  }

  if (input.includes("todo") || input.includes("task") || input.includes("schedule") || input.includes("plan") || input.includes("calendar")) {
    return `I've analyzed your productivity schedule. Here is a suggested structure for your day to optimize focus:

- **09:00 AM - 11:30 AM** (Deep Work Block): Focus on core coding and layout design.
- **11:30 AM - 12:00 PM** (Rest & Recharge): Short walk, screen break.
- **12:00 PM - 01:30 PM** (Creative Review): Review user flows and refine typography.
- **03:00 PM - 05:00 PM** (Collaborative Block): Tasks, calendar sync, and expense analysis.

I can automatically populate this schedule into your built-in **Calendar** or compile a checkable **To-do List** for you right here. What sounds best?`;
  }

  if (input.includes("document") || input.includes("pdf") || input.includes("docx") || input.includes("summary") || input.includes("extract")) {
    return `### Document Analysis Summary

Based on the document structure, I have extracted the key takeaways:

* **Primary Objective**: Streamline everyday workflows by integrating study tools, task planning, and smart conversations.
* **Key Finding 1**: Fragmented tooling reduces user focus by 28%. Combining systems creates cognitive ease.
* **Action Plan**: Utilize the Nexus Workspace to keep documents and notes side-by-side during deep study sessions.

You can export this summary directly as a **Markdown Note** in your Notes tab!`;
  }

  return `Hello! I'm Nexus, your everyday learning and productivity companion. 

I'm ready to help you:
- **Study** complex subjects (Java, DSA, OS, Networking, etc.)
- **Code, debug, and optimize** in any language
- **Analyze documents** and extract key findings
- **Track expenses and manage calendars** seamlessly

What are we working on today? Let me know how I can guide you.`;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      chats: [],
      activeChatId: null,
      isTyping: false,

      createChat: (category = "general") => {
        const newChat: Chat = {
          id: generateId(),
          title: `New Chat`,
          messages: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          pinned: false,
          category,
        };

        set((state) => ({
          chats: [newChat, ...state.chats],
          activeChatId: newChat.id,
        }));

        return newChat.id;
      },

      deleteChat: (id) => {
        set((state) => {
          const filtered = state.chats.filter((c) => c.id !== id);
          const nextActive = state.activeChatId === id
            ? (filtered.length > 0 ? filtered[0].id : null)
            : state.activeChatId;
          return { chats: filtered, activeChatId: nextActive };
        });
      },

      setActiveChat: (id) => set({ activeChatId: id }),

      sendMessage: async (content, attachments) => {
        const { chats, activeChatId } = get();
        let chatId = activeChatId;

        // Create a chat if none exists
        if (!chatId) {
          chatId = get().createChat();
        }

        const userMessage: Message = {
          id: generateId(),
          role: "user",
          content,
          timestamp: new Date().toISOString(),
          status: "sent",
          attachments,
        };

        // Update chat with user message and update timestamp
        set((state) => {
          const updatedChats = state.chats.map((c) => {
            if (c.id === chatId) {
              const updatedMessages = [...c.messages, userMessage];
              const updatedTitle = c.messages.length === 0 ? content.slice(0, 30) : c.title;
              return {
                ...c,
                title: updatedTitle,
                messages: updatedMessages,
                updatedAt: new Date().toISOString(),
              };
            }
            return c;
          });
          return { chats: updatedChats, isTyping: true };
        });

        // Simulate assistant typing delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const assistantMessage: Message = {
          id: generateId(),
          role: "assistant",
          content: getMockResponse(content),
          timestamp: new Date().toISOString(),
          status: "sent",
        };

        set((state) => {
          const updatedChats = state.chats.map((c) => {
            if (c.id === chatId) {
              return {
                ...c,
                messages: [...c.messages, assistantMessage],
                updatedAt: new Date().toISOString(),
              };
            }
            return c;
          });
          return { chats: updatedChats, isTyping: false };
        });
      },

      pinChat: (id) => {
        set((state) => ({
          chats: state.chats.map((c) =>
            c.id === id ? { ...c, pinned: !c.pinned } : c
          ),
        }));
      },

      clearAll: () => set({ chats: [], activeChatId: null }),
    }),
    {
      name: STORAGE_KEYS.chats,
    }
  )
);
