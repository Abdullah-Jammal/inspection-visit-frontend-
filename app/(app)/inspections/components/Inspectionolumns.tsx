"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/shared/confirmation-button/ConfirmDialog";
import { Trash2 } from "lucide-react";
// import { useDeleteInspection } from "@/hooks/inspection/useDeleteInspection";

export type Inspection = {
  id: number;
  inspectionNumber: string;
  inspectorFullName: string;
  status: number;
  type: number;
  companyName: string;
  companyRegistrationNumber: string;
  date: string;
};

export const InspectionColumns: ColumnDef<Inspection>[] = [
  {
    accessorKey: "inspectionNumber",
    header: "رقم الزيارة",
    cell: ({ getValue }) => (
      <span className="font-semibold text-gray-900 dark:text-gray-100">
        {getValue<string>()}
      </span>
    ),
  },
  {
    accessorKey: "inspectorFullName",
    header: "اسم المفتش",
    cell: ({ getValue }) => (
      <span className="text-gray-700 dark:text-gray-300">
        {getValue<string>()}
      </span>
    ),
  },
  {
    accessorKey: "companyName",
    header: "اسم الشركة",
    cell: ({ getValue }) => (
      <span className="text-gray-700 dark:text-gray-300">
        {getValue<string>()}
      </span>
    ),
  },
  {
    accessorKey: "companyRegistrationNumber",
    header: "رقم تسجيل الشركة",
    cell: ({ getValue }) => (
      <span className="text-gray-700 dark:text-gray-300">
        {getValue<string>()}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "الحالة",
    cell: ({ getValue }) => {
      const status = getValue<number>();
      const statusMap: Record<number, string> = {
        0: "قيد الانتظار",
        1: "مكتملة",
        2: "مرفوضة",
      };
      const colorMap: Record<number, string> = {
        0: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
        1: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
        2: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
      };

      return (
        <Badge className={`${colorMap[status] || "bg-gray-100 text-gray-700"}`}>
          {statusMap[status] ?? "غير معروف"}
        </Badge>
      );
    },
  },
  {
    accessorKey: "type",
    header: "نوع الزيارة",
    cell: ({ getValue }) => {
      const type = getValue<number>();
      const typeMap: Record<number, string> = {
        0: "زيارة تفتيشية",
        1: "زيارة متابعة",
        2: "زيارة جديدة",
      };
      return (
        <span className="text-gray-700 dark:text-gray-300">
          {typeMap[type] ?? "غير محدد"}
        </span>
      );
    },
  },
  {
    accessorKey: "date",
    header: "تاريخ الزيارة",
    cell: ({ getValue }) => {
      const date = new Date(getValue<string>());
      return (
        <span className="text-gray-700 dark:text-gray-300">
          {date.toLocaleDateString("ar-IQ", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      );
    },
  },
  {
    id: "actions",
    header: "الإجراءات",
    cell: ({ row }) => {
      const inspection = row.original;
    //   const { mutate: deleteInspection, isPending } = useDeleteInspection();

    //   const handleDelete = () => deleteInspection(inspection.id);

      return (
        <div className="flex items-center justify-end gap-2">
          {/* <ConfirmDialog
            title="تأكيد الحذف"
            description={`هل أنت متأكد من حذف الزيارة رقم "${inspection.inspectionNumber}"؟`}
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
                <Trash2 className="size-4" />
              </Button>
            }
          /> */}
        </div>
      );
    },
  },
];
