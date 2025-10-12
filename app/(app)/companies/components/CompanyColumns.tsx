"use client";

import { ConfirmDialog } from "@/components/shared/confirmation-button/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { Trash2 } from "lucide-react";
import UpdateCompanyDialog from "./UpdateCompanyDialog";
import { useDeleteCompany } from "@/hooks/company/useDeleteCompany";

export type Company = {
  id: number;
  name: string;
  address: string;
  city: string;
  registrationNumber: string;
};

export const CompanyColumns: ColumnDef<Company>[] = [
  {
    accessorKey: "name",
    header: "اسم الشركة",
  },
  {
    accessorKey: "address",
    header: "العنوان",
  },
  {
    accessorKey: "city",
    header: "المدينة",
  },
  {
    accessorKey: "registrationNumber",
    header: "رقم التسجيل",
  },
  {
    id: "actions",
    header: "الإجراءات",
    cell: ({ row }) => {
      const company = row.original;
      const { mutate: deleteCompany, isPending } = useDeleteCompany();

      const handleDelete = () => {
        deleteCompany(company.id);
      };

      return (
        <div className="flex items-center gap-2 justify-end">
          <UpdateCompanyDialog
            companyId={company.id}
            currentData={{
              name: company.name,
              address: company.address,
              city: company.city,
              registrationNumber: company.registrationNumber,
            }}
          />

          <ConfirmDialog
            title="تأكيد الحذف"
            description={`هل أنت متأكد من حذف الشركة "${company.name}"؟`}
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
