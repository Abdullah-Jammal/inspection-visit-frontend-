"use client"
import { ReactNode } from "react"

interface DashboardLayoutProps {
  title?: string
  children: ReactNode
}

export function DashboardLayout({ title, children }: DashboardLayoutProps) {
  return (
    <main className="flex-1 w-full px-8 py-10 overflow-x-hidden mt-6" dir="rtl">
      {title && (
        <h1 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-100 border-b border-gray-200 dark:border-gray-800 pb-3">
          {title}
        </h1>
      )}

      <div className="w-full bg-white dark:bg-gray-950 rounded-sm shadow-sm border-gray-200 dark:border-gray-800 p-6">
        {children}
      </div>
    </main>
  )
}
