"use client";

import React, { useState } from "react";
import { useChatStore } from "@/stores/chat-store";
import { useNotesStore } from "@/stores/notes-store";
import { useCalendarStore } from "@/stores/calendar-store";
import { useExpensesStore } from "@/stores/expenses-store";
import { Edit2, Award, Calendar, Check, Save, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const chats = useChatStore((state) => state.chats);
  const notes = useNotesStore((state) => state.notes);
  const events = useCalendarStore((state) => state.events);

  const [name, setName] = useState("Jayshil Desai");
  const [email, setEmail] = useState("Jayshil@nexus.app");
  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const stats = [
    { label: "Active Chats", value: chats.length, detail: "Discussions logged" },
    { label: "Total Notes", value: notes.length, detail: "Markdown pages" },
    { label: "Schedules", value: events.length, detail: "Event events" },
    { label: "Daily Streak", value: "8 Days", detail: "Consistent logs" },
  ];

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto">
      
      {/* Title */}
      <div className="select-none">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-text">Profile</h1>
        <p className="text-xs sm:text-sm text-text-secondary font-light">
          Verify companion statistics, daily active streaks and manage user fields.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left 5 columns: Avatar & fields editing */}
        <div className="md:col-span-5 glass border border-white/60 p-6 rounded-3xl shadow-soft flex flex-col items-center text-center gap-6">
          {/* Large Avatar */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-rose via-lavender to-peach p-1 shadow-card select-none">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-3xl font-heading font-extrabold text-text">
                JD
              </div>
            </div>
            {/* Status indicator */}
            <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-white border border-border shadow-soft flex items-center justify-center text-[10px]" title="Streak active">
              ⚡
            </span>
          </div>

          {/* User Fields */}
          <div className="w-full flex flex-col gap-4 text-left">
            {isEditing ? (
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-heading font-bold uppercase tracking-wider text-text-secondary/80">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs font-bold text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-heading font-bold uppercase tracking-wider text-text-secondary/80">
                    Email Account
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs font-bold text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30"
                  />
                </div>
                
                <button
                  onClick={handleSave}
                  className="w-full py-2.5 bg-rose text-white text-xs font-semibold rounded-xl hover:shadow-hover hover:scale-102 transition-all flex items-center justify-center gap-1.5 mt-2 cursor-pointer"
                >
                  <Save size={12} /> Save Profile
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="text-center">
                  <h3 className="font-heading font-bold text-lg text-text leading-tight">{name}</h3>
                  <span className="text-[10px] text-text-secondary font-medium mt-1 block select-none">
                    {email}
                  </span>
                </div>

                <div className="border-t border-border/80 pt-4 flex flex-col gap-2.5 text-xs text-text-secondary font-light">
                  <div className="flex items-center gap-2">
                    <Calendar size={13} className="text-rose/80" />
                    <span>Member since July 2026</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={13} className="text-rose/80" />
                    <span>Identity Status: Verified Student</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsEditing(true)}
                  className="w-full py-2.5 border border-border hover:bg-pearl text-text-secondary hover:text-text text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Edit2 size={12} /> Edit Profile fields
                </button>
              </div>
            )}
            
            {saveSuccess && (
              <p className="text-[10px] text-success font-bold text-center flex items-center justify-center gap-1">
                <Check size={10} /> Profile details saved!
              </p>
            )}
          </div>
        </div>

        {/* Right 7 columns: Activity Metrics Grid */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-6">
            {stats.map((st) => (
              <div
                key={st.label}
                className="glass border border-white/60 p-6 rounded-2xl shadow-soft flex flex-col justify-between"
              >
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/60 mb-2 block">
                  {st.label}
                </span>
                <div>
                  <div className="text-2xl sm:text-3xl font-heading font-extrabold text-text tracking-tight mb-1">
                    {st.value}
                  </div>
                  <span className="text-[10px] text-text-secondary font-light">{st.detail}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Achievement badge showcase */}
          <div className="glass border border-white/60 p-6 rounded-2xl shadow-soft flex flex-col gap-4">
            <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-text-secondary/60 flex items-center gap-1">
              <Award size={14} className="text-rose" /> Companion Badges
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-3 items-center p-3 bg-white/40 border border-border/40 rounded-xl shadow-soft">
                <span className="text-xl">🌸</span>
                <div>
                  <h4 className="text-xs font-bold text-text">First Sakura Drift</h4>
                  <p className="text-[9px] text-text-secondary font-light">Complete initial onboarding layout setup.</p>
                </div>
              </div>
              <div className="flex gap-3 items-center p-3 bg-white/40 border border-border/40 rounded-xl shadow-soft">
                <span className="text-xl">🎓</span>
                <div>
                  <h4 className="text-xs font-bold text-text">Syllabus Master</h4>
                  <p className="text-[9px] text-text-secondary font-light">Complete revision lists for DSA finals.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
