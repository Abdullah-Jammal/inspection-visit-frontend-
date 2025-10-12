/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { Pencil, Loader2 } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { FormInputField } from "@/components/shared/inputs/FormInputField";
import { useUpdateInspection } from "@/hooks/inspection/useUpdateInspection";

const UpdateInspectionSchema = z.object({
  inspectorId: z.coerce.number(),
  status: z.coerce.number(),
  type: z.coerce.number(),
  companyId: z.coerce.number(),
});

type UpdateInspectionFormType = z.infer<typeof UpdateInspectionSchema>;

export function UpdateInspectionDialog({
  inspectionId,
  currentData,
}: {
  inspectionId: number;
  currentData: UpdateInspectionFormType;
}) {
  const [open, setOpen] = useState(false);
  const { mutate: updateInspection, isPending } = useUpdateInspection();

  const form = useForm<UpdateInspectionFormType>({
    resolver: zodResolver(UpdateInspectionSchema) as any,
    defaultValues: currentData,
  });

  const onSubmit = (values: UpdateInspectionFormType) => {
    updateInspection(
      { id: inspectionId, ...values },
      {
        onSuccess: () => {
          setOpen(false);
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-600 hover:text-blue-800"
        >
          <Pencil className="size-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-right text-lg font-semibold">
            تعديل بيانات الزيارة التفتيشية
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="flex gap-4">
              <FormInputField
                control={form.control}
                name="inspectorId"
                label="رقم المفتش"
                type="number"
              />
              <FormInputField
                control={form.control}
                name="companyId"
                label="رقم الشركة"
                type="number"
              />
            </div>

            <div className="flex gap-4">
              <FormInputField
                control={form.control}
                name="status"
                label="الحالة"
                type="number"
              />
              <FormInputField
                control={form.control}
                name="type"
                label="نوع الزيارة"
                type="number"
              />
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={isPending} className="w-32">
                {isPending ? (
                  <>
                    <Loader2 className="animate-spin size-4 ml-2" /> جاري
                    الحفظ...
                  </>
                ) : (
                  "حفظ التغييرات"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
