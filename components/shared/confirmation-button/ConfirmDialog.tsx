"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ReactNode, useState } from "react";

interface ConfirmDialogProps {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  isLoading?: boolean;
  trigger?: ReactNode;
  confirmColor?: "red" | "blue" | "green";
  rtl?: boolean;
}

export function ConfirmDialog({
  title = "تأكيد الإجراء",
  description = "هل أنت متأكد من تنفيذ هذا الإجراء؟",
  confirmText = "تأكيد",
  cancelText = "إلغاء",
  onConfirm,
  isLoading,
  trigger,
  confirmColor = "red",
  rtl = true,
}: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);

  const confirmBtnColor =
    confirmColor === "red"
      ? "bg-red-600 hover:bg-red-700"
      : confirmColor === "blue"
      ? "bg-blue-600 hover:bg-blue-700"
      : "bg-green-600 hover:bg-green-700";

  const handleConfirm = () => {
    onConfirm();
    setOpen(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>

      <AlertDialogContent dir={rtl ? "rtl" : "ltr"}>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-right">{title}</AlertDialogTitle>
          <AlertDialogDescription className="text-right leading-relaxed">
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter dir={rtl ? "ltr" : "rtl"}>
          <AlertDialogCancel disabled={isLoading} className="cursor-pointer">
            {cancelText}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={isLoading}
            className={`${confirmBtnColor} text-white cursor-pointer`}
          >
            {isLoading ? "جاري التنفيذ..." : confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
