import { ConfirmDialog } from "@/components/shared/confirmation-button/ConfirmDialog"
import { Button } from "@/components/ui/button"
import { useDeleteInspector } from "@/hooks/inspector/useDeleteInspector"
import { ColumnDef } from "@tanstack/react-table"
import { Trash2 } from "lucide-react"
import { UpdateInspectorDialog } from "./UpdateInspectorDialog"

export type Inspector = {
  id: number
  firstName: string
  secondName: string
  thirdName: string
  currentVisitsCount: number
  previousVisitsCount: number
  isActive: boolean
  createdAt: string
}

export const InspectorColumns: ColumnDef<Inspector>[] = [
  {
    header: "الاسم الكامل",
    accessorFn: (row) => `${row.firstName} ${row.secondName} ${row.thirdName}`,
  },
  {
    accessorKey: "currentVisitsCount",
    header: "عدد الزيارات الحالية",
  },
  {
    accessorKey: "previousVisitsCount",
    header: "عدد الزيارات السابقة",
  },
  {
    accessorKey: "isActive",
    header: "الحالة",
    cell: ({ getValue }) => {
      const active = getValue<boolean>()
      return (
        <span
          className={`px-2 py-0.5 rounded-md text-xs font-medium ${
            active
              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
              : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
          }`}
        >
          {active ? "نشط" : "غير نشط"}
        </span>
      )
    },
  },
  {
    accessorKey: "createdAt",
    header: "تاريخ الإنشاء",
    cell: ({ getValue }) => new Date(getValue<string>()).toLocaleDateString("ar-IQ"),
  },
  {
    id: "actions",
    header: "الإجراءات",
    cell: ({ row }) => {
      const inspector = row.original;
      const { mutate: deleteUser, isPending } = useDeleteInspector();

      const handleDelete = () => {
        deleteUser(inspector.id);
      };

      return (
        <div>
        <UpdateInspectorDialog
          inspectorId={inspector.id}
          currentData={{
            firstName: inspector.firstName,
            secondName: inspector.secondName,
            thirdName: inspector.thirdName,
            isActive: inspector.isActive,
          }}
        />

          <ConfirmDialog
            title="تأكيد الحذف"
            description={`هل أنت متأكد من حذف المستخدم "${inspector.firstName}"؟`}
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
]

