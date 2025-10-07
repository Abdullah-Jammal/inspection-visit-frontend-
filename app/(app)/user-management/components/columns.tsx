"use client";

import { ConfirmDialog } from "@/components/shared/confirmation-button/ConfirmDialog";
import { UpdateUserDialog } from "@/components/shared/confirmation-button/UpdateUserDialog";
import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { useDeleteUser } from "@/hooks/user-management/useDeleteUser";
import { Trash2 } from "lucide-react";
import { RoleDropdown } from "./RoleDropdown";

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
    header: "الأدوار",
    cell: ({ row }) => {
      const user = row.original
      return <RoleDropdown userId={user.id} roles={user.roles} />
    },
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
