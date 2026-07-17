"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, Plus, Trash2, ArrowUpRight, TrendingDown, DollarSign, Filter, X } from "lucide-react";
import { useExpensesStore } from "@/stores/expenses-store";
import { EXPENSE_CATEGORIES } from "@/lib/constants";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

export default function ExpensesPage() {
  const expenses = useExpensesStore((state) => state.expenses);
  const addExpense = useExpensesStore((state) => state.addExpense);
  const deleteExpense = useExpensesStore((state) => state.deleteExpense);

  const [newExpenseOpen, setNewExpenseOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState("all");

  // Form fields
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("food");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  // Compute monthly calculations
  const monthlyTotal = expenses.reduce((sum, e) => sum + e.amount, 0);

  // Group sums by category
  const categoryTotals = EXPENSE_CATEGORIES.reduce((acc, cat) => {
    const sum = expenses
      .filter((e) => e.category === cat.id)
      .reduce((s, e) => s + e.amount, 0);
    acc[cat.id] = sum;
    return acc;
  }, {} as Record<string, number>);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!title.trim() || isNaN(val) || val <= 0) return;

    addExpense({
      title,
      amount: val,
      category,
      date,
    });

    // Reset
    setTitle("");
    setAmount("");
    setCategory("food");
    setDate(new Date().toISOString().split("T")[0]);
    setNewExpenseOpen(false);
  };

  const filteredExpenses = filterCategory === "all"
    ? expenses
    : expenses.filter((e) => e.category === filterCategory);

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 select-none">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-text">Expenses</h1>
          <p className="text-xs sm:text-sm text-text-secondary font-light">
            Monitor study book outlays, workspace licensing, and track category budgets.
          </p>
        </div>
        <button
          onClick={() => setNewExpenseOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-semibold text-white bg-gradient-to-tr from-rose to-lavender hover:shadow-hover hover:scale-102 transition-all cursor-pointer"
        >
          <Plus size={14} /> Add Expense
        </button>
      </div>

      {/* 2. Overview Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left 8 columns: Ledger List + Filters */}
        <div className="md:col-span-8 flex flex-col gap-6">
          
          {/* Tabs Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none select-none">
            <button
              onClick={() => setFilterCategory("all")}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
                filterCategory === "all"
                  ? "bg-rose text-white border-rose shadow-soft"
                  : "bg-white/40 border-border/80 text-text-secondary hover:text-text hover:bg-white/80"
              )}
            >
              All Ledgers
            </button>
            {EXPENSE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilterCategory(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
                  filterCategory === cat.id
                    ? "bg-rose text-white border-rose shadow-soft"
                    : "bg-white/40 border-border/80 text-text-secondary hover:text-text hover:bg-white/80"
                )}
              >
                <span>{cat.icon}</span> <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Expenses list */}
          {filteredExpenses.length === 0 ? (
            <div className="glass border border-white/60 p-12 rounded-3xl flex flex-col items-center justify-center text-center gap-3">
              <Wallet size={32} className="text-text-secondary/40 animate-pulse" />
              <p className="text-xs text-text-secondary font-light">No expenses logged for this view.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {filteredExpenses.map((exp) => {
                const catDef = EXPENSE_CATEGORIES.find((c) => c.id === exp.category);
                return (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group glass border border-white/60 hover:bg-white/80 p-4 rounded-2xl shadow-soft hover:shadow-hover flex items-center justify-between gap-4 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Icon shape */}
                      <div className="w-10 h-10 rounded-xl bg-pearl flex items-center justify-center text-base shrink-0 border border-border/60">
                        {catDef?.icon || "📌"}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-text truncate max-w-[160px] sm:max-w-sm">
                          {exp.title}
                        </h4>
                        <span className="text-[10px] text-text-secondary font-medium mt-0.5 block select-none">
                          {formatDate(exp.date)} • {catDef?.label || "Other"}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-sm font-heading font-extrabold text-text">
                        {formatCurrency(exp.amount)}
                      </span>
                      <button
                        onClick={() => deleteExpense(exp.id)}
                        className="p-1.5 hover:bg-pearl text-error/80 hover:text-error rounded-lg cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete expense"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right 4 columns: Category splits widget chart */}
        <div className="md:col-span-4 flex flex-col gap-6">
          {/* Summary Card */}
          <div className="glass border border-white/60 p-6 rounded-3xl shadow-soft text-left bg-gradient-to-tr from-white/90 via-pearl/40 to-white/95 relative overflow-hidden">
            <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/60 block mb-2">
              Aggregate Total
            </span>
            <div className="text-3xl font-heading font-extrabold text-text mb-1">
              {formatCurrency(monthlyTotal)}
            </div>
            <span className="text-[10px] text-rose font-bold bg-rose/5 border border-rose/10 px-2 py-0.5 rounded-full inline-flex items-center gap-0.5">
              <TrendingDown size={8} /> Persisted local logs
            </span>
          </div>

          {/* Category Bar chart Breakdown widget */}
          <div className="glass border border-white/60 p-6 rounded-3xl shadow-soft flex flex-col gap-4">
            <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-text-secondary/60">
              Breakdown by Category
            </h3>
            
            <div className="flex flex-col gap-3.5">
              {EXPENSE_CATEGORIES.map((cat) => {
                const total = categoryTotals[cat.id] || 0;
                const percentage = monthlyTotal > 0 ? (total / monthlyTotal) * 100 : 0;
                if (total === 0) return null;

                return (
                  <div key={cat.id} className="flex flex-col gap-1.5 text-xs font-semibold text-text">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="flex items-center gap-1.5 font-light text-text-secondary">
                        <span>{cat.icon}</span> <span>{cat.label}</span>
                      </span>
                      <span>{formatCurrency(total)} ({Math.round(percentage)}%)</span>
                    </div>
                    {/* Bar track */}
                    <div className="w-full bg-pearl h-2 rounded-full overflow-hidden border border-border/50">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          backgroundColor: cat.color,
                          width: `${percentage}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
              {monthlyTotal === 0 && (
                <p className="text-[11px] text-text-secondary font-light text-center py-6">
                  Add custom expenses to render graph.
                </p>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* 3. Expense Input Dialog Overlay */}
      <AnimatePresence>
        {newExpenseOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/10 backdrop-blur-[2px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border max-w-md w-full flex flex-col gap-5"
            >
              <div className="flex justify-between items-center select-none border-b border-border/50 pb-3">
                <h3 className="font-heading font-bold text-base text-text">Add Expense Record</h3>
                <button
                  onClick={() => setNewExpenseOpen(false)}
                  className="p-1.5 hover:bg-pearl rounded-lg text-text-secondary transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleSave} className="flex flex-col gap-4">
                {/* Title */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/80">
                    Outlay Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Workspace hosting subscriptions"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30"
                    required
                  />
                </div>

                {/* Amount & Category */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/80">
                      Amount (USD)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="19.99"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30 font-bold"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/80">
                      Category Group
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30 font-semibold"
                    >
                      {EXPENSE_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/80">
                    Logged Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30"
                  />
                </div>

                {/* Submit button row */}
                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setNewExpenseOpen(false)}
                    className="px-5 py-2.5 text-xs font-semibold border border-border text-text rounded-full hover:bg-pearl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-semibold text-white bg-gradient-to-tr from-rose to-lavender rounded-full hover:shadow-hover hover:scale-102 transition-all cursor-pointer"
                  >
                    Save Outlay
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
