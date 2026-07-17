import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CalendarEvent } from "@/types";
import { STORAGE_KEYS } from "@/lib/constants";
import { generateId } from "@/lib/utils";

interface CalendarState {
  events: CalendarEvent[];
  selectedDate: string;
  view: "month" | "week";
  addEvent: (event: Omit<CalendarEvent, "id">) => void;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
  setSelectedDate: (date: string) => void;
  setView: (view: "month" | "week") => void;
}

export const useCalendarStore = create<CalendarState>()(
  persist(
    (set) => ({
      events: [
        {
          id: "1",
          title: "💻 Refactor Landing Page Animations",
          description: "Staggered transitions and butter-smooth sakura canvas optimizations.",
          date: new Date().toISOString().split("T")[0],
          startTime: "10:00",
          endTime: "11:30",
          color: "#F48FB1",
          category: "study",
        },
        {
          id: "2",
          title: "🎯 Submit Software Engineering Project",
          description: "Push code and design schemas to Git repository.",
          date: new Date().toISOString().split("T")[0],
          startTime: "14:00",
          endTime: "15:00",
          color: "#D8B4FE",
          category: "deadline",
        },
      ],
      selectedDate: new Date().toISOString().split("T")[0],
      view: "month",

      addEvent: (event) => {
        const newEvent: CalendarEvent = {
          ...event,
          id: generateId(),
        };
        set((state) => ({ events: [...state.events, newEvent] }));
      },

      updateEvent: (id, updates) => {
        set((state) => ({
          events: state.events.map((e) => (e.id === id ? { ...e, ...updates } : e)),
        }));
      },

      deleteEvent: (id) => {
        set((state) => ({ events: state.events.filter((e) => e.id !== id) }));
      },

      setSelectedDate: (date) => set({ selectedDate: date }),
      setView: (view) => set({ view }),
    }),
    {
      name: STORAGE_KEYS.events,
    }
  )
);
