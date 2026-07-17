/**
 * Application-wide constants for the Nexus application.
 */

/** Application metadata */
export const APP_NAME = "Nexus";
export const APP_TAGLINE = "Your Everyday Learning & Productivity Companion";
export const APP_DESCRIPTION =
  "A beautiful companion that combines conversation, studying, coding, productivity and document understanding inside one premium experience.";

/** Color palette tokens */
export const COLORS = {
  primary: "#F48FB1",
  secondary: "#F8BBD0",
  lavender: "#D8B4FE",
  gold: "#D6B37A",
  background: "#FFFDF9",
  backgroundSecondary: "#FAF8F6",
  card: "#FFFFFF",
  text: "#2E2E2E",
  textSecondary: "#666666",
  border: "#ECECEC",
  success: "#6FCF97",
  warning: "#F2C94C",
  error: "#EB5757",
} as const;

/** Expense categories */
export const EXPENSE_CATEGORIES = [
  { id: "food", label: "Food & Dining", icon: "🍕", color: "#F48FB1" },
  { id: "transport", label: "Transport", icon: "🚗", color: "#D8B4FE" },
  { id: "shopping", label: "Shopping", icon: "🛍️", color: "#D6B37A" },
  { id: "entertainment", label: "Entertainment", icon: "🎬", color: "#6FCF97" },
  { id: "education", label: "Education", icon: "📚", color: "#F2C94C" },
  { id: "health", label: "Health", icon: "💊", color: "#EB5757" },
  { id: "utilities", label: "Utilities", icon: "💡", color: "#F8BBD0" },
  { id: "other", label: "Other", icon: "📌", color: "#666666" },
] as const;

/** Note color presets */
export const NOTE_COLORS = [
  { id: "default", label: "Default", value: "#FFFFFF" },
  { id: "rose", label: "Rose", value: "#FFF0F3" },
  { id: "lavender", label: "Lavender", value: "#F5F0FF" },
  { id: "mint", label: "Mint", value: "#F0FFF4" },
  { id: "peach", label: "Peach", value: "#FFF5EB" },
  { id: "sky", label: "Sky", value: "#F0F8FF" },
  { id: "cream", label: "Cream", value: "#FFFDF5" },
] as const;

/** Subject categories for student features */
export const SUBJECTS = [
  { id: "java", label: "Java", icon: "☕" },
  { id: "python", label: "Python", icon: "🐍" },
  { id: "c", label: "C", icon: "⚙️" },
  { id: "cpp", label: "C++", icon: "🔧" },
  { id: "kotlin", label: "Kotlin", icon: "🟣" },
  { id: "javascript", label: "JavaScript", icon: "⚡" },
  { id: "html", label: "HTML", icon: "🌐" },
  { id: "css", label: "CSS", icon: "🎨" },
  { id: "react", label: "React", icon: "⚛️" },
  { id: "android", label: "Android", icon: "📱" },
  { id: "dbms", label: "DBMS", icon: "🗄️" },
  { id: "os", label: "Operating System", icon: "💻" },
  { id: "cn", label: "Computer Networks", icon: "🌍" },
  { id: "dsa", label: "DSA", icon: "📊" },
  { id: "se", label: "Software Engineering", icon: "🏗️" },
  { id: "ml", label: "Machine Learning", icon: "🧠" },
] as const;

/** Chat suggestion prompts */
export const CHAT_SUGGESTIONS = [
  { label: "Study", icon: "📚", prompt: "Help me study " },
  { label: "Code", icon: "💻", prompt: "Write code for " },
  { label: "Analyze", icon: "📄", prompt: "Analyze this document: " },
  { label: "Write", icon: "✍️", prompt: "Help me write " },
  { label: "Debug", icon: "🔍", prompt: "Debug this code: " },
  { label: "Explain", icon: "💡", prompt: "Explain " },
] as const;

/** Local storage keys */
export const STORAGE_KEYS = {
  chats: "nexus-chats",
  notes: "nexus-notes",
  events: "nexus-events",
  expenses: "nexus-expenses",
  settings: "nexus-settings",
  sidebar: "nexus-sidebar",
  profile: "nexus-profile",
} as const;
