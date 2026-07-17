"use client";

import React, { useState } from "react";
import { useChatStore } from "@/stores/chat-store";
import { useNotesStore } from "@/stores/notes-store";
import { useCalendarStore } from "@/stores/calendar-store";
import { useExpensesStore } from "@/stores/expenses-store";
import { Save, Trash2, ShieldAlert, Sparkles, Check, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  // Store resets
  const clearChats = useChatStore((state) => state.clearAll);

  const [fontSize, setFontSize] = useState("medium");
  const [notifications, setNotifications] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);
  const [shortcuts, setShortcuts] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveSettings = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleResetData = () => {
    if (
      confirm(
        "WARNING: This will delete ALL local chats, notes, calendar events, and expenses. This action cannot be undone. Proceed?"
      )
    ) {
      clearChats();
      useNotesStore.setState({ notes: [] });
      useCalendarStore.setState({ events: [] });
      useExpensesStore.setState({ expenses: [] });
      alert("All local data has been successfully cleared.");
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto">
      
      {/* Title */}
      <div className="select-none">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-text">Settings</h1>
        <p className="text-xs sm:text-sm text-text-secondary font-light">
          Manage visual preferences, shortcuts, and persistent local storage states.
        </p>
      </div>

      {/* Settings Grid Panel */}
      <div className="glass border border-white/60 p-6 sm:p-8 rounded-3xl shadow-soft flex flex-col gap-8">
        
        {/* Appearance Group */}
        <div className="flex flex-col gap-4">
          <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-text-secondary/60">
            Appearance & Tone
          </h3>
          
          {/* Theme display message */}
          <div className="p-4 bg-rose/5 border border-rose/10 rounded-2xl flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-rose block mb-0.5">Luxurious light Ivory active</span>
              <p className="text-[10px] text-text-secondary font-light">
                Nexus is configured exclusively as a light theme for calming visual contrast.
              </p>
            </div>
            <Moon size={16} className="text-rose/50 shrink-0" />
          </div>

          {/* Font sizes */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-3 border-b border-border/55 text-xs font-semibold">
            <span className="text-text-secondary font-light">App Font Scale</span>
            <div className="flex gap-2.5 select-none">
              {["small", "medium", "large"].map((sz) => (
                <button
                  key={sz}
                  onClick={() => setFontSize(sz)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg border text-[10px] font-bold capitalize transition-all cursor-pointer",
                    fontSize === sz
                      ? "bg-rose text-white border-rose shadow-soft"
                      : "bg-white/40 border-border/80 text-text-secondary hover:bg-white"
                  )}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* System toggles */}
        <div className="flex flex-col gap-4">
          <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-text-secondary/60">
            System Settings
          </h3>

          {/* Toggle notifications */}
          <div className="flex items-center justify-between py-3 border-b border-border/55">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-bold text-text">Daily Push Reminders</span>
              <span className="text-[10px] text-text-secondary font-light">
                Receive reminders about deadline listings or calendar sessions.
              </span>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={cn(
                "w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer",
                notifications ? "bg-rose" : "bg-border"
              )}
            >
              <div
                className={cn(
                  "w-5 h-5 rounded-full bg-white transition-all shadow-soft",
                  notifications ? "translate-x-4" : "translate-x-0"
                )}
              />
            </button>
          </div>

          {/* Sound effects */}
          <div className="flex items-center justify-between py-3 border-b border-border/55">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-bold text-text">Micro Sound Effects</span>
              <span className="text-[10px] text-text-secondary font-light">
                Play soft chime sounds when files upload or tasks finish check marks.
              </span>
            </div>
            <button
              onClick={() => setSoundEffects(!soundEffects)}
              className={cn(
                "w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer",
                soundEffects ? "bg-rose" : "bg-border"
              )}
            >
              <div
                className={cn(
                  "w-5 h-5 rounded-full bg-white transition-all shadow-soft",
                  soundEffects ? "translate-x-4" : "translate-x-0"
                )}
              />
            </button>
          </div>

          {/* Shortcuts */}
          <div className="flex items-center justify-between py-3 border-b border-border/55">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-bold text-text">Keyboard Shortcuts</span>
              <span className="text-[10px] text-text-secondary font-light">
                Use Ctrl+K to search workspaces, and Ctrl+Enter to send messages.
              </span>
            </div>
            <button
              onClick={() => setShortcuts(!shortcuts)}
              className={cn(
                "w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer",
                shortcuts ? "bg-rose" : "bg-border"
              )}
            >
              <div
                className={cn(
                  "w-5 h-5 rounded-full bg-white transition-all shadow-soft",
                  shortcuts ? "translate-x-4" : "translate-x-0"
                )}
              />
            </button>
          </div>
        </div>

        {/* Data reset */}
        <div className="flex flex-col gap-4 mt-2">
          <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-error/80">
            Critical Data Storage
          </h3>
          
          <div className="p-4 bg-error/5 border border-error/15 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex gap-3">
              <ShieldAlert className="text-error mt-0.5 shrink-0" size={16} />
              <div>
                <span className="text-xs font-bold text-text block mb-0.5">Reset Local Files context</span>
                <p className="text-[10px] text-text-secondary font-light">
                  This wipes all chats, documents, notes and expenses. This cannot be undone.
                </p>
              </div>
            </div>
            <button
              onClick={handleResetData}
              className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl text-[10px] font-bold text-white bg-error hover:scale-102 hover:shadow-soft transition-all cursor-pointer shrink-0"
            >
              <Trash2 size={12} /> Wipe All Local Data
            </button>
          </div>
        </div>

        {/* Bottom submit */}
        <div className="border-t border-border pt-6 flex justify-end gap-3 select-none">
          <button
            onClick={handleSaveSettings}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-rose text-white text-xs font-semibold rounded-full hover:shadow-hover hover:scale-102 transition-all cursor-pointer"
          >
            {saveSuccess ? (
              <>
                <Check size={12} /> Saved Changes
              </>
            ) : (
              <>
                <Save size={12} /> Save Preferences
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
