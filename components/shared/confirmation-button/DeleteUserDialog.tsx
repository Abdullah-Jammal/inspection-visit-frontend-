"use client";

import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useDeleteUser } from "@/hooks/user-management/useDeleteUser";
import { ConfirmDialog } from "./ConfirmDialog";

interface DeleteUserDialogProps {
  userId: string;
  fullName: string;
}

export function DeleteUserDialog({ userId, fullName }: DeleteUserDialogProps) {
  const { mutate: deleteUser, isPending } = useDeleteUser();

  const handleConfirm = () => {
    deleteUser(userId);
  };

  return (
    <ConfirmDialog
      title="تأكيد الحذف"
      description={`هل أنت متأكد أنك تريد حذف المستخدم "${fullName}"؟ لا يمكن التراجع عن هذا الإجراء بعد الحذف.`}
      confirmText="تأكيد الحذف"
      cancelText="إلغاء"
      onConfirm={handleConfirm}
      isLoading={isPending}
      confirmColor="red"
      trigger={
        <Button
          variant="ghost"
          size="icon"
          className="text-red-600 hover:text-red-800"
        >
          <Trash2 className="size-4" />
        </Button>
      }
    />
  );
}
