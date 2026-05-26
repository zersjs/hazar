"use client";

import { SmoothCursor } from "@/components/ui/smooth-cursor";

interface ClientLayoutProps {
  children: React.ReactNode;
}

export function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <div className="min-h-screen w-full bg-zinc-100 font-sans antialiased dark:bg-zinc-950 flex flex-col items-center p-4 sm:p-6 transition-colors duration-500 overflow-y-auto overflow-x-hidden">
      <SmoothCursor />
      {children}
    </div>
  );
}
