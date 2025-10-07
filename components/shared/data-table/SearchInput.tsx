"use client"

import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useState, useEffect } from "react"

interface SearchInputProps {
  placeholder?: string
  onSearch: (value: string) => void
  defaultValue?: string
  className?: string
}

export function SearchInput({
  placeholder,
  onSearch,
  defaultValue = "",
  className = "",
}: SearchInputProps) {
  const [value, setValue] = useState(defaultValue)

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      onSearch(value.trim())
    }, 400) // debounce for smoother UX

    return () => clearTimeout(delayDebounce)
  }, [value])

  return (
    <div className={`relative ${className}`} dir="rtl">
      <Search className="absolute left-3 top-2.5 size-4 text-gray-400" />
      <Input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="pl-8 text-right"
      />
    </div>
  )
}
