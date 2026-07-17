/**
 * Sidebar navigation configuration for the Nexus application.
 */

export interface NavItem {
  id: string;
  label: string;
  href: string;
  iconName: string;
  badge?: number;
  section: "main" | "productivity" | "system";
}

export const navigationItems: NavItem[] = [
  /* ── Main ── */
  { id: "home", label: "Home", href: "/dashboard", iconName: "Home", section: "main" },
  { id: "chats", label: "Chats", href: "/chat", iconName: "MessageCircle", section: "main" },
  { id: "workspace", label: "Workspace", href: "/workspace", iconName: "Layout", section: "main" },
  { id: "documents", label: "Documents", href: "/documents", iconName: "FileText", section: "main" },

  /* ── Productivity ── */
  { id: "notes", label: "Notes", href: "/notes", iconName: "StickyNote", section: "productivity" },
  { id: "calendar", label: "Calendar", href: "/calendar", iconName: "Calendar", section: "productivity" },
  { id: "expenses", label: "Expenses", href: "/expenses", iconName: "Wallet", section: "productivity" },
  { id: "history", label: "History", href: "/history", iconName: "Clock", section: "productivity" },

  /* ── System ── */
  { id: "settings", label: "Settings", href: "/settings", iconName: "Settings", section: "system" },
  { id: "profile", label: "Profile", href: "/profile", iconName: "User", section: "system" },
];

export const navSections = [
  { id: "main", label: "Main" },
  { id: "productivity", label: "Productivity" },
  { id: "system", label: "System" },
] as const;
