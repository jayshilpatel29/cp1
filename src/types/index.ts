/**
 * Shared TypeScript types for the Nexus application.
 */

/* ─────────────── Chat Types ─────────────── */

export type MessageRole = "user" | "assistant";
export type MessageStatus = "sending" | "sent" | "error";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  status: MessageStatus;
  attachments?: Attachment[];
  liked?: boolean;
  disliked?: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  type: "image" | "pdf" | "document" | "code";
  url?: string;
  size?: number;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
  pinned: boolean;
  category?: ChatCategory;
}

export type ChatCategory =
  | "general"
  | "study"
  | "coding"
  | "documents"
  | "writing"
  | "vision";

/* ─────────────── Notes Types ─────────────── */

export interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  pinned: boolean;
}

/* ─────────────── Calendar Types ─────────────── */

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  date: string;
  startTime?: string;
  endTime?: string;
  color: string;
  category: EventCategory;
}

export type EventCategory = "study" | "meeting" | "deadline" | "personal" | "other";

/* ─────────────── Expenses Types ─────────────── */

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  note?: string;
}

export interface Budget {
  category: string;
  limit: number;
  spent: number;
}

/* ─────────────── Document Types ─────────────── */

export interface Document {
  id: string;
  name: string;
  type: "pdf" | "docx" | "txt" | "image";
  size: number;
  uploadedAt: string;
  summary?: string;
}

/* ─────────────── User/Profile Types ─────────────── */

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  joinDate: string;
  stats: {
    totalChats: number;
    totalNotes: number;
    totalDocuments: number;
    streak: number;
  };
}

/* ─────────────── Settings Types ─────────────── */

export interface AppSettings {
  appearance: {
    fontSize: "small" | "medium" | "large";
    compactMode: boolean;
  };
  notifications: boolean;
  soundEffects: boolean;
  language: string;
  keyboardShortcuts: boolean;
}

/* ─────────────── Navigation Types ─────────────── */

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  badge?: number;
  section: "main" | "productivity" | "system";
}
