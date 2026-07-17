"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, Trash2, Calendar, Clock, Tag, X } from "lucide-react";
import { useCalendarStore } from "@/stores/calendar-store";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "study", label: "Study Room", color: "#F48FB1" },
  { id: "meeting", label: "Group Briefing", color: "#D8B4FE" },
  { id: "deadline", label: "Syllabus Deadline", color: "#EB5757" },
  { id: "personal", label: "Personal Task", color: "#D6B37A" },
  { id: "other", label: "Other Logs", color: "#666666" },
];

export default function CalendarPage() {
  const events = useCalendarStore((state) => state.events);
  const selectedDate = useCalendarStore((state) => state.selectedDate);
  const addEvent = useCalendarStore((state) => state.addEvent);
  const deleteEvent = useCalendarStore((state) => state.deleteEvent);
  const setSelectedDate = useCalendarStore((state) => state.setSelectedDate);

  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth()); // 0-indexed

  const [newEventOpen, setNewEventOpen] = useState(false);
  // Form fields
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [eventTime, setEventTime] = useState("10:00");
  const [category, setCategory] = useState("study");
  const [selectedColor, setSelectedColor] = useState("#F48FB1");

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // 0 = Sunday, 1 = Monday etc.

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addEvent({
      title,
      description: desc,
      date: selectedDate,
      startTime: eventTime,
      color: selectedColor,
      category: category as any,
    });

    // Reset
    setTitle("");
    setDesc("");
    setEventTime("10:00");
    setCategory("study");
    setSelectedColor("#F48FB1");
    setNewEventOpen(false);
  };

  // Extract events for a specific day string (YYYY-MM-DD)
  const getEventsForDay = (dateStr: string) => {
    return events.filter((e) => e.date === dateStr);
  };

  const selectedDateEvents = getEventsForDay(selectedDate);

  // Generate days sequence for month grid layout
  const gridCells = [];
  // Empty slots for alignment
  for (let i = 0; i < startDayIndex; i++) {
    gridCells.push(null);
  }
  // Days of month
  for (let i = 1; i <= daysInMonth; i++) {
    gridCells.push(i);
  }

  const handleDaySelect = (dayNum: number) => {
    const formattedMonth = String(currentMonth + 1).padStart(2, "0");
    const formattedDay = String(dayNum).padStart(2, "0");
    const dateStr = `${currentYear}-${formattedMonth}-${formattedDay}`;
    setSelectedDate(dateStr);
  };

  const handleCategorySelect = (catId: string) => {
    const cat = CATEGORIES.find((c) => c.id === catId);
    if (cat) {
      setCategory(catId);
      setSelectedColor(cat.color);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 select-none">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-text">Calendar</h1>
          <p className="text-xs sm:text-sm text-text-secondary font-light">
            Plan exam sessions, assignment deadlines, and monitor events calendar layout.
          </p>
        </div>
        <button
          onClick={() => setNewEventOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-semibold text-white bg-gradient-to-tr from-rose to-lavender hover:shadow-hover hover:scale-102 transition-all cursor-pointer"
        >
          <Plus size={14} /> Add Event
        </button>
      </div>

      {/* 2. Grid split: Calendar on left, Day details on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 8 columns: Main Month Grid Calendar */}
        <div className="lg:col-span-8 glass border border-white/60 p-6 rounded-3xl shadow-soft">
          
          {/* Calendar controls */}
          <div className="flex items-center justify-between mb-6 select-none">
            <h2 className="font-heading font-extrabold text-lg text-text">
              {monthNames[currentMonth]} {currentYear}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevMonth}
                className="p-2 hover:bg-pearl border border-border/60 rounded-xl text-text-secondary hover:text-text cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNextMonth}
                className="p-2 hover:bg-pearl border border-border/60 rounded-xl text-text-secondary hover:text-text cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Weekday labels */}
          <div className="grid grid-cols-7 gap-2 mb-3 text-center text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/60">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Monthly grid */}
          <div className="grid grid-cols-7 gap-2.5">
            {gridCells.map((dayNum, cellIdx) => {
              if (dayNum === null) {
                return <div key={`empty-${cellIdx}`} className="aspect-square opacity-0 pointer-events-none" />;
              }

              const formattedMonth = String(currentMonth + 1).padStart(2, "0");
              const formattedDay = String(dayNum).padStart(2, "0");
              const dateStr = `${currentYear}-${formattedMonth}-${formattedDay}`;

              const isSelected = selectedDate === dateStr;
              const isToday =
                new Date().toISOString().split("T")[0] === dateStr;

              const dayEvents = getEventsForDay(dateStr);

              return (
                <div
                  key={`day-${dayNum}`}
                  onClick={() => handleDaySelect(dayNum)}
                  className={cn(
                    "aspect-square rounded-2xl border flex flex-col items-center justify-center relative p-1 cursor-pointer transition-all duration-200 shadow-soft hover:scale-105",
                    isSelected
                      ? "bg-gradient-to-tr from-rose to-blush text-white border-rose shadow-hover"
                      : isToday
                      ? "bg-rose/5 border-rose/30 text-rose font-bold"
                      : "bg-white/40 border-border/40 text-text hover:border-rose/25 hover:bg-white/70"
                  )}
                >
                  <span className="text-xs font-semibold">{dayNum}</span>
                  
                  {/* Event indicators */}
                  {dayEvents.length > 0 && (
                    <div className="flex gap-1 justify-center mt-1 absolute bottom-2 w-full px-1 overflow-hidden">
                      {dayEvents.slice(0, 3).map((e) => (
                        <span
                          key={e.id}
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: isSelected ? "#FFFFFF" : e.color || "#F48FB1",
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 4 columns: Events detail timeline panel */}
        <div className="lg:col-span-4 glass border border-white/60 p-6 rounded-3xl shadow-soft min-h-[300px] flex flex-col">
          <div className="border-b border-border pb-4 mb-4 select-none">
            <h3 className="font-heading font-bold text-sm text-text">Schedules list</h3>
            <p className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider mt-1 text-rose">
              Selected: {selectedDate}
            </p>
          </div>

          {selectedDateEvents.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-10">
              <Calendar size={28} className="text-text-secondary/40" />
              <p className="text-xs text-text-secondary font-light">No tasks scheduled for this day.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4 flex-1 overflow-y-auto">
              {selectedDateEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="p-4 bg-white/40 border border-border/40 rounded-2xl shadow-soft hover:shadow-hover hover:bg-white/60 hover:-translate-y-0.5 transition-all duration-200 group flex items-start justify-between gap-2"
                >
                  <div>
                    <h4 className="text-xs font-bold text-text mb-1">{ev.title}</h4>
                    {ev.description && (
                      <p className="text-[10px] text-text-secondary font-light mb-2">
                        {ev.description}
                      </p>
                    )}
                    {ev.startTime && (
                      <div className="flex items-center gap-1 text-[9px] text-text-secondary font-semibold">
                        <Clock size={10} /> {ev.startTime} {ev.endTime && `- ${ev.endTime}`}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => deleteEvent(ev.id)}
                    className="p-1 hover:bg-black/5 rounded text-error/80 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove event"
                  >
                    <Trash2 size={10} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* 3. Event Creation dialog sheet overlay */}
      <AnimatePresence>
        {newEventOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/10 backdrop-blur-[2px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border max-w-md w-full flex flex-col gap-5"
            >
              <div className="flex justify-between items-center select-none border-b border-border/50 pb-3">
                <h3 className="font-heading font-bold text-base text-text">Add Scheduled Event</h3>
                <button
                  onClick={() => setNewEventOpen(false)}
                  className="p-1.5 hover:bg-pearl rounded-lg text-text-secondary transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleSaveEvent} className="flex flex-col gap-4">
                {/* Event date display */}
                <div className="text-xs font-semibold text-rose bg-rose/5 border border-rose/10 px-3.5 py-2.5 rounded-xl">
                  Scheduling for: {selectedDate}
                </div>

                {/* Title */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/80">
                    Event Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Refactor dashboard layouts"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30"
                    required
                  />
                </div>

                {/* Time & Description */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/80">
                      Start Time
                    </label>
                    <input
                      type="time"
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/80">
                      Category Tag
                    </label>
                    <select
                      value={category}
                      onChange={(e) => handleCategorySelect(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30 font-semibold"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/80">
                    Brief Notes
                  </label>
                  <textarea
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Notes, link logs, checklist markers"
                    rows={3}
                    className="w-full px-4 py-3 text-xs sm:text-sm text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30 resize-none font-light leading-relaxed"
                  />
                </div>

                {/* Submit row */}
                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setNewEventOpen(false)}
                    className="px-5 py-2.5 text-xs font-semibold border border-border text-text rounded-full hover:bg-pearl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-semibold text-white bg-gradient-to-tr from-rose to-lavender rounded-full hover:shadow-hover hover:scale-102 transition-all cursor-pointer"
                  >
                    Add Schedule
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
