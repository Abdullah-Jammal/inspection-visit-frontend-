"use client";

import { ConfirmDialog } from "@/components/shared/confirmation-button/ConfirmDialog";
import { UpdateUserDialog } from "@/components/shared/confirmation-button/UpdateUserDialog";
import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { useDeleteUser } from "@/hooks/user-management/useDeleteUser";
import { Trash2 } from "lucide-react";

export type User = {
  id: string;
  email: string;
  fullName: string;
  roles: string[];
};

export const userColumns: ColumnDef<User>[] = [
  {
    accessorKey: "fullName",
    header: "الاسم الكامل",
  },
  {
    accessorKey: "email",
    header: "البريد الالكتروني",
  },
  {
    accessorKey: "roles",
    header: "الادوار",
    cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">
        {row.original.roles.map((role) => (
          <span
            key={role}
            className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
          >
            {role}
          </span>
        ))}
      </div>
    ),
  },
  {
    id: "actions",
    header: "الإجراءات",
    cell: ({ row }) => {
      const user = row.original;
      const { mutate: deleteUser, isPending } = useDeleteUser();

      const handleDelete = () => {
        deleteUser(user.id);
      };

      return (
        <div>
        <UpdateUserDialog
          userId={user.id}
          currentName={user.fullName}
        />

          <ConfirmDialog
            title="تأكيد الحذف"
            description={`هل أنت متأكد من حذف المستخدم "${user.fullName}"؟`}
            confirmText="تأكيد الحذف"
            cancelText="إلغاء"
            confirmColor="red"
            isLoading={isPending}
            onConfirm={handleDelete}
            trigger={
              <Button
                variant="ghost"
                size="icon"
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 />
              </Button>
            }
          />
        </div>
      );
    },
  },
];
