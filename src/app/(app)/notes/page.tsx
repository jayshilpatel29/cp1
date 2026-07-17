"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Trash2, Pin, Check, X, FileText } from "lucide-react";
import { useNotesStore } from "@/stores/notes-store";
import { NOTE_COLORS } from "@/lib/constants";
import { cn, formatDate } from "@/lib/utils";

export default function NotesPage() {
  const notes = useNotesStore((state) => state.notes);
  const addNote = useNotesStore((state) => state.addNote);
  const updateNote = useNotesStore((state) => state.updateNote);
  const deleteNote = useNotesStore((state) => state.deleteNote);
  const togglePin = useNotesStore((state) => state.togglePin);

  const [search, setSearch] = useState("");
  const [selectedColor, setSelectedColor] = useState("#FFFFFF");
  const [newNoteOpen, setNewNoteOpen] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  // Form Fields
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;

    if (editingNoteId) {
      updateNote(editingNoteId, { title, content, color: selectedColor });
      setEditingNoteId(null);
    } else {
      addNote(title || "Untitled", content, selectedColor);
    }

    // Reset
    setTitle("");
    setContent("");
    setSelectedColor("#FFFFFF");
    setNewNoteOpen(false);
  };

  const handleEditClick = (note: typeof notes[0]) => {
    setEditingNoteId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setSelectedColor(note.color);
    setNewNoteOpen(true);
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  const pinnedNotes = filteredNotes.filter((n) => n.pinned);
  const regularNotes = filteredNotes.filter((n) => !n.pinned);

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 select-none">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-text">Notes</h1>
          <p className="text-xs sm:text-sm text-text-secondary font-light">
            Draft study lists, organize project specifications, or capture creative paragraphs.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingNoteId(null);
            setTitle("");
            setContent("");
            setSelectedColor("#FFFFFF");
            setNewNoteOpen(true);
          }}
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-semibold text-white bg-gradient-to-tr from-rose to-lavender hover:shadow-hover hover:scale-102 transition-all cursor-pointer"
        >
          <Plus size={14} /> New Note
        </button>
      </div>

      {/* 2. Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/50" size={16} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search note titles or bodies..."
          className="w-full pl-12 pr-4 py-3.5 text-xs sm:text-sm text-text bg-white/70 border border-border/80 focus:border-rose/30 rounded-2xl outline-none shadow-soft transition-all placeholder:text-text-secondary/40 font-light"
        />
      </div>

      {/* 3. New/Edit Form Dialog Sheet Overlay */}
      <AnimatePresence>
        {newNoteOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/10 backdrop-blur-[2px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border max-w-lg w-full flex flex-col gap-5"
            >
              <div className="flex justify-between items-center select-none border-b border-border/50 pb-3">
                <h3 className="font-heading font-bold text-base text-text">
                  {editingNoteId ? "Edit Note" : "Create New Note"}
                </h3>
                <button
                  onClick={() => setNewNoteOpen(false)}
                  className="p-1.5 hover:bg-pearl text-text-secondary hover:text-text rounded-lg transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleSave} className="flex flex-col gap-4">
                {/* Title */}
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Note Title"
                  className="w-full px-4 py-2.5 text-sm font-bold text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30"
                />

                {/* Content */}
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Start typing notes in markdown..."
                  rows={6}
                  className="w-full px-4 py-3 text-xs sm:text-sm text-text bg-pearl border border-border rounded-xl outline-none focus:border-rose/30 resize-none font-light leading-relaxed"
                />

                {/* Color Selector */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/70">
                    Aesthetic Label Color
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {NOTE_COLORS.map((c) => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => setSelectedColor(c.value)}
                        className={cn(
                          "w-7 h-7 rounded-full border shadow-soft cursor-pointer relative flex items-center justify-center",
                          c.value === "#FFFFFF" ? "border-border" : "border-transparent"
                        )}
                        style={{ backgroundColor: c.value }}
                      >
                        {selectedColor === c.value && (
                          <Check size={10} className="text-text/70" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <div className="flex gap-3 justify-end mt-4">
                  <button
                    type="button"
                    onClick={() => setNewNoteOpen(false)}
                    className="px-5 py-2.5 text-xs font-semibold rounded-full border border-border text-text hover:bg-pearl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-semibold text-white bg-gradient-to-tr from-rose to-lavender rounded-full hover:shadow-hover hover:scale-102 transition-all cursor-pointer"
                  >
                    Save Note
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Notes Display Grid */}
      {filteredNotes.length === 0 ? (
        <div className="glass border border-white/60 p-12 rounded-3xl flex flex-col items-center text-center gap-4">
          <FileText size={40} className="text-rose/40 animate-pulse" />
          <div>
            <h3 className="font-heading font-bold text-lg text-text">No notes found</h3>
            <p className="text-xs text-text-secondary font-light mt-1">
              Add a new note outline or search other keywords.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          
          {/* Pinned Section */}
          {pinnedNotes.length > 0 && (
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/60 px-1">
                📌 Pinned Notes
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {pinnedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={() => handleEditClick(note)}
                    onDelete={() => deleteNote(note.id)}
                    onTogglePin={() => togglePin(note.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Regular Section */}
          {regularNotes.length > 0 && (
            <div className="flex flex-col gap-3">
              {pinnedNotes.length > 0 && (
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/60 px-1 mt-4">
                  📚 Other Notes
                </span>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {regularNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={() => handleEditClick(note)}
                    onDelete={() => deleteNote(note.id)}
                    onTogglePin={() => togglePin(note.id)}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}

// Subcomponent: NoteCard card widget
interface NoteCardProps {
  note: any;
  onEdit: () => void;
  onDelete: () => void;
  onTogglePin: () => void;
}

function NoteCard({ note, onEdit, onDelete, onTogglePin }: NoteCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group relative rounded-2xl shadow-soft hover:shadow-hover border border-border/80 p-5 flex flex-col justify-between hover:-translate-y-0.5 transition-all duration-200 min-h-[160px] overflow-hidden"
      style={{ backgroundColor: note.color || "#FFFFFF" }}
    >
      <div>
        {/* Actions line */}
        <div className="flex justify-between items-start gap-4 mb-2">
          <h3
            onClick={onEdit}
            className="font-heading font-bold text-sm text-text cursor-pointer hover:text-rose transition-colors line-clamp-1 flex-1"
          >
            {note.title}
          </h3>
          <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={onTogglePin}
              className="p-1 hover:bg-black/5 rounded text-text-secondary cursor-pointer"
              title={note.pinned ? "Unpin" : "Pin"}
            >
              <Pin size={10} className={note.pinned ? "fill-current text-rose" : ""} />
            </button>
            <button
              onClick={onDelete}
              className="p-1 hover:bg-black/5 rounded text-error/80 cursor-pointer"
              title="Delete note"
            >
              <Trash2 size={10} />
            </button>
          </div>
        </div>

        {/* Note body preview */}
        <p
          onClick={onEdit}
          className="text-xs text-text-secondary font-light leading-relaxed line-clamp-4 cursor-pointer whitespace-pre-wrap"
        >
          {note.content}
        </p>
      </div>

      <div className="border-t border-black/5 pt-3 mt-4 text-[9px] text-text-secondary font-semibold select-none flex justify-between">
        <span>{formatDate(note.updatedAt)}</span>
        <span>{note.tags?.join(", ")}</span>
      </div>
    </motion.div>
  );
}
