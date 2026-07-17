import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Expense } from "@/types";
import { STORAGE_KEYS } from "@/lib/constants";
import { generateId } from "@/lib/utils";

interface ExpensesState {
  expenses: Expense[];
  selectedMonth: string; // Format: "YYYY-MM"
  addExpense: (expense: Omit<Expense, "id">) => void;
  deleteExpense: (id: string) => void;
  setSelectedMonth: (month: string) => void;
}

export const useExpensesStore = create<ExpensesState>()(
  persist(
    (set) => ({
      expenses: [
        {
          id: "1",
          title: "Premium Font Pack",
          amount: 29.99,
          category: "shopping",
          date: new Date().toISOString().split("T")[0],
          note: "Elegant fonts for web UI",
        },
        {
          id: "2",
          title: "Co-working Space Coffee",
          amount: 6.5,
          category: "food",
          date: new Date().toISOString().split("T")[0],
          note: "Morning focus session",
        },
        {
          id: "3",
          title: "Next.js Hosting Plan",
          amount: 20.0,
          category: "utilities",
          date: new Date().toISOString().split("T")[0],
          note: "Production servers",
        },
      ],
      selectedMonth: new Date().toISOString().slice(0, 7),

      addExpense: (expense) => {
        const newExpense: Expense = {
          ...expense,
          id: generateId(),
        };
        set((state) => ({ expenses: [newExpense, ...state.expenses] }));
      },

      deleteExpense: (id) => {
        set((state) => ({ expenses: state.expenses.filter((e) => e.id !== id) }));
      },

      setSelectedMonth: (month) => set({ selectedMonth: month }),
    }),
    {
      name: STORAGE_KEYS.expenses,
    }
  )
);
