"use client";

import * as React from "react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { PageTransition } from "@/components/page-transition";
import { ExpandableTabs } from "@/components/ui/expandable-tabs";
import { Home as HomeIcon, Briefcase, User, Mail } from "lucide-react";
import { motion } from "framer-motion";

const navTabs = [
  { title: "Home", icon: HomeIcon, href: "/" },
  { title: "About", icon: User, href: "/about" },
  { title: "Contact", icon: Mail, href: "/contact" },
];

interface PageLayoutProps {
  children: React.ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex flex-col items-center w-full max-w-2xl h-[min(800px,92vh)] py-4 sm:py-8">
      <header className="flex-shrink-0 flex items-center justify-center mb-4 sm:mb-8 w-full">
        <ExpandableTabs tabs={navTabs} />
      </header>

      <motion.main
        layout
        layoutRoot
        transition={{
          layout: { type: "spring", bounce: 0.2, duration: 0.7 },
          opacity: { duration: 0.2 }
        }}
        className="flex-1 w-full flex flex-col rounded-3xl bg-white p-6 sm:p-10 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
      >
        <div className="flex-1 min-h-0">
          <PageTransition>
            {children}
          </PageTransition>
        </div>

        <footer className="mt-8 flex items-center justify-between pt-6">
          <div className="flex items-center gap-4">
            <AnimatedThemeToggler />
          </div>
        </footer>
      </motion.main>
    </div>
  );
}


