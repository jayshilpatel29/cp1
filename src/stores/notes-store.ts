import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Note } from "@/types";
import { STORAGE_KEYS } from "@/lib/constants";
import { generateId } from "@/lib/utils";

interface NotesState {
  notes: Note[];
  searchQuery: string;
  addNote: (title: string, content: string, color: string, tags?: string[]) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  togglePin: (id: string) => void;
  setSearchQuery: (query: string) => void;
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set) => ({
      notes: [
        {
          id: "1",
          title: "🚀 Startup Ideas & Features",
          content: "Nexus is a premium lightweight student and productivity app.\n- Ivory background theme\n- High-performance Canvas background\n- Seamless notes, calendar, expenses integration",
          color: "#FFF0F3",
          tags: ["nexus", "planning"],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          pinned: true,
        },
        {
          id: "2",
          title: "📚 Exam Prep Checklist",
          content: "1. Review Java OOP principles (polymorphism, abstraction)\n2. Complete practice problems for Binary Search Trees\n3. Summarize operating system scheduling processes",
          color: "#F5F0FF",
          tags: ["study", "exams"],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          pinned: false,
        }
      ],
      searchQuery: "",

      addNote: (title, content, color, tags = []) => {
        const newNote: Note = {
          id: generateId(),
          title,
          content,
          color,
          tags,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          pinned: false,
        };
        set((state) => ({ notes: [newNote, ...state.notes] }));
      },

      updateNote: (id, updates) => {
        set((state) => ({
          notes: state.notes.map((n) =>
            n.id === id
              ? { ...n, ...updates, updatedAt: new Date().toISOString() }
              : n
          ),
        }));
      },

      deleteNote: (id) => {
        set((state) => ({ notes: state.notes.filter((n) => n.id !== id) }));
      },

      togglePin: (id) => {
        set((state) => ({
          notes: state.notes.map((n) =>
            n.id === id ? { ...n, pinned: !n.pinned } : n
          ),
        }));
      },

      setSearchQuery: (query) => set({ searchQuery: query }),
    }),
    {
      name: STORAGE_KEYS.notes,
    }
  )
);
