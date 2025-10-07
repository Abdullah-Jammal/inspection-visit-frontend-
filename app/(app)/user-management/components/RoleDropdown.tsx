"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useUpdateUserRole } from "@/hooks/user-management/useUpdateUserRole"
import { Loader2, Plus } from "lucide-react"

interface RoleDropdownProps {
  userId: string
  roles: string[]
}

const AVAILABLE_ROLES = ["Admin", "User"]

export function RoleDropdown({ userId, roles }: RoleDropdownProps) {
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
  const { mutate: updateRole, isPending } = useUpdateUserRole()

  const handleRoleChange = (role: string) => {
    setSelectedRole(role)
    updateRole({ userId, roleName: role })
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {roles.map((role) => (
        <span
          key={role}
          className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
        >
          {role}
        </span>
      ))}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-800"
          >
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-32 text-right">
          {AVAILABLE_ROLES.map((role) => (
            <DropdownMenuItem
              key={role}
              onClick={() => handleRoleChange(role)}
              disabled={roles.includes(role)}
            >
              {role}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
