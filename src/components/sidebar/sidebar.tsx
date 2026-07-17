"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import * as Icons from "lucide-react";
import { useSidebarStore } from "@/stores/sidebar-store";
import { navigationItems, navSections } from "@/config/navigation";
import { NexusLogo } from "../logo/nexus-logo";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed, mobileOpen, toggle, setMobileOpen } = useSidebarStore();

  const getIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    return IconComponent ? <IconComponent size={18} /> : null;
  };

  const SidebarContent = (
    <div className="flex flex-col h-full justify-between p-4 relative z-20">
      
      {/* Top Brand Section */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="px-2" onClick={() => setMobileOpen(false)}>
            <NexusLogo size="sm" showText={!isCollapsed} animated={true} />
          </Link>
          
          {/* Toggle Expand desktop button */}
          <button
            onClick={toggle}
            className="hidden md:flex p-1.5 rounded-lg border border-border bg-white hover:bg-pearl text-text-secondary hover:text-text cursor-pointer transition-colors"
          >
            {isCollapsed ? <Icons.ChevronRight size={14} /> : <Icons.ChevronLeft size={14} />}
          </button>
        </div>

        {/* Navigation Sections */}
        <nav className="flex flex-col gap-6">
          {navSections.map((section) => {
            const sectionItems = navigationItems.filter((i) => i.section === section.id);
            return (
              <div key={section.id} className="flex flex-col gap-1.5">
                {/* Section title (hidden when collapsed) */}
                {!isCollapsed && (
                  <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-text-secondary/60 px-3">
                    {section.label}
                  </span>
                )}
                {/* Links */}
                <div className="flex flex-col gap-1">
                  {sectionItems.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "group flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200",
                          isActive
                            ? "bg-gradient-to-r from-rose/10 to-lavender/5 text-rose border-l-2 border-rose"
                            : "text-text-secondary hover:text-text hover:bg-pearl"
                        )}
                        title={isCollapsed ? item.label : undefined}
                      >
                        <span className={cn("transition-colors shrink-0", isActive ? "text-rose" : "text-text-secondary/70 group-hover:text-text")}>
                          {getIcon(item.iconName)}
                        </span>
                        {!isCollapsed && <span>{item.label}</span>}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile Details */}
      <div className="border-t border-border/80 pt-4 flex items-center gap-3 px-2 overflow-hidden">
        <div className="w-8 h-8 rounded-full bg-rose/25 text-rose flex items-center justify-center text-xs font-bold shrink-0">
          JD
        </div>
        {!isCollapsed && (
          <div className="flex flex-col select-none">
            <span className="text-xs font-bold text-text truncate max-w-[140px]">Jayshil Desai</span>
            <span className="text-[10px] text-text-secondary truncate max-w-[140px]">Jayshil@nexus.app</span>
          </div>
        )}
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sidebar panel container */}
      <motion.aside
        animate={{ width: isCollapsed ? 76 : 240 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:block shrink-0 h-screen fixed left-0 top-0 border-r border-border bg-white/70 backdrop-blur-md z-30"
      >
        {SidebarContent}
      </motion.aside>

      {/* Spacer to prevent overlapping contents */}
      <div
        className="hidden md:block shrink-0 transition-all duration-300"
        style={{ width: isCollapsed ? 76 : 240 }}
      />

      {/* Mobile Drawer trigger backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/10 backdrop-blur-[1px] z-40 md:hidden"
            />
            {/* Sliding Mobile drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-border z-50 md:hidden shadow-card"
            >
              {SidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
