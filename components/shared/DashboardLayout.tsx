"use client";

import { ReactNode } from "react";

interface DashboardLayoutProps {
  title?: string;
  children: ReactNode;
}

export function DashboardLayout({ title, children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="flex-1 w-full px-10 py-10 overflow-x-hidden">
        {title && (
          <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100 border-b border-gray-200 dark:border-gray-800 pb-4">
            {title}
          </h1>
        )}

        <div className="w-full bg-white dark:bg-gray-950 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
