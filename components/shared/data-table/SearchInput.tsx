"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface SearchInputProps {
  placeholder?: string
  onSearch: (value: string) => void
  delay?: number
  defaultValue?: string
  rtl?: boolean
  widthClass?: string
}

export function SearchInput({
  placeholder = "ابحث...",
  onSearch,
  delay = 500,
  defaultValue = "",
  rtl = true,
  widthClass = "w-72",
}: SearchInputProps) {
  const [value, setValue] = useState(defaultValue)
  const [debouncedValue, setDebouncedValue] = useState(defaultValue)

  // Debounce search value
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)
    return () => clearTimeout(handler)
  }, [value, delay])

  // Only trigger search when debounced value actually changes
  useEffect(() => {
    onSearch(debouncedValue)
  }, [debouncedValue])

  return (
    <div className={`relative ${widthClass} mb-6`} dir={rtl ? "rtl" : "ltr"}>
      <Search
        className={`absolute ${rtl ? "right-3" : "left-3"} top-2.5 size-4 text-gray-400`}
      />
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`${rtl ? "pr-8 text-right" : "pl-8 text-left"}`}
      />
    </div>
  )
}
