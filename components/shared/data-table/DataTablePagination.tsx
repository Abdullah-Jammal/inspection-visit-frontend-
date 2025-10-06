"use client"

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  disabled?: boolean
}

export function DataTablePagination({
  currentPage,
  totalPages,
  onPageChange,
  disabled,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const visiblePages = getVisiblePages(currentPage, totalPages, 7)

  return (
    <div className="flex items-center justify-end gap-2 px-4">
      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1 || disabled}
      >
        <ChevronsLeft className="h-4 w-4 rotate-180" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || disabled}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {visiblePages.map((page, i) =>
        page === "..." ? (
          <span key={i} className="px-2 text-gray-500">
            ...
          </span>
        ) : (
          <Button
            key={page}
            variant={currentPage === page ? "default" : "outline"}
            size="sm"
            onClick={() => onPageChange(page)}
            className={`w-8 h-8 text-sm ${
              currentPage === page
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            {page}
          </Button>
        )
      )}

      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages || disabled}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages || disabled}
      >
        <ChevronsRight className="h-4 w-4 rotate-180" />
      </Button>
    </div>
  )
}

function getVisiblePages(
  current: number,
  total: number,
  maxVisible: number
): (number | "...")[] {
  const pages: (number | "...")[] = []
  const half = Math.floor(maxVisible / 2)

  if (total <= maxVisible) {
    for (let i = 1; i <= total; i++) pages.push(i)
  } else {
    let start = Math.max(1, current - half)
    let end = Math.min(total, current + half)

    if (start === 1) end = maxVisible
    if (end === total) start = total - maxVisible + 1

    if (start > 1) {
      pages.push(1)
      if (start > 2) pages.push("...")
    }

    for (let i = start; i <= end; i++) pages.push(i)

    if (end < total) {
      if (end < total - 1) pages.push("...")
      pages.push(total)
    }
  }

  return pages
}
