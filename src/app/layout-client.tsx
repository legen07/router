"use client";

import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/accessibility/skip-link";

export function RootLayoutClient({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <div className="flex h-screen bg-white dark:bg-slate-950">
        {/* Sidebar Navigation */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <Header />

          {/* Page Content */}
          <main
            id="main-content"
            className="flex-1 overflow-auto"
            role="main"
            aria-label="Main content"
          >
            <div className="p-4 md:p-8 max-w-7xl mx-auto">{children}</div>
          </main>
        </div>
      </div>
    </>
  );
}
