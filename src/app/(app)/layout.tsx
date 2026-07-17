"use client";

import React from "react";
import { Sidebar } from "@/components/sidebar/sidebar";
import { useSidebarStore } from "@/stores/sidebar-store";
import { AnimatedBackground } from "@/components/background/animated-background";
import { Menu } from "lucide-react";
import { NexusLogo } from "@/components/logo/nexus-logo";
import { motion, AnimatePresence } from "framer-motion";
import { pageTransition } from "@/lib/animations";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { setMobileOpen } = useSidebarStore();

  return (
    <div className="relative min-h-screen flex flex-col md:flex-row bg-ivory text-text overflow-hidden">
      {/* Background layer */}
      <AnimatedBackground />

      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main app panel */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        
        {/* Mobile top-bar */}
        <header className="md:hidden flex items-center justify-between px-6 py-4 bg-white/70 backdrop-blur-md border-b border-border shadow-soft">
          <NexusLogo size="sm" showText={true} />
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 hover:bg-pearl rounded-full text-text transition-colors cursor-pointer"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
        </header>

        {/* Scrollable page content */}
        <main className="flex-1 flex flex-col p-6 sm:p-8 overflow-y-auto max-h-[calc(100vh-64px)] md:max-h-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key="app-page-wrapper"
              variants={pageTransition as any}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex-1 flex flex-col max-w-6xl mx-auto w-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

      </div>
    </div>
  );
}
