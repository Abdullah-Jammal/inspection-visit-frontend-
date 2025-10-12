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
import { PlusCircle } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormInputField } from "@/components/shared/inputs/FormInputField";
import {
  AddInspectionSchema,
  AddInspectionSchemaType,
} from "@/types/inspection/AddInspectionSchema";
import { useCreateInspection } from "@/hooks/inspection/useCreateInspection";

const AddInspection = () => {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useCreateInspection();

  const form = useForm<AddInspectionSchemaType>({
    resolver: zodResolver(AddInspectionSchema) as any,
    defaultValues: {
      inspectorId: 0,
      status: 0,
      type: 0,
      companyId: 0,
    },
  });

  const onSubmit = (values: AddInspectionSchemaType) => {
    mutate(values, {
      onSuccess: () => {
        form.reset();
        setOpen(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="cursor-pointer gap-2">
          <PlusCircle className="size-4" />
          إضافة زيارة جديدة
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <DialogHeader className="mt-5">
          <DialogTitle className="text-right text-xl font-semibold">
            إنشاء زيارة تفتيشية جديدة
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="flex gap-4">
              <FormInputField
                control={form.control}
                name="inspectorId"
                label="Inspector ID"
                placeholder="Enter inspector ID"
                type="number"
              />
              <FormInputField
                control={form.control}
                name="companyId"
                label="رقم الشركة"
                placeholder="أدخل رقم الشركة"
                type="number"
              />
            </div>

            <div className="flex gap-4">
              <FormInputField
                control={form.control}
                name="status"
                label="الحالة"
                placeholder="أدخل الحالة (0-انتظار, 1-مكتملة, 2-مرفوضة)"
                type="number"
              />
              <FormInputField
                control={form.control}
                name="type"
                label="نوع الزيارة"
                placeholder="أدخل النوع (0-تفتيشية, 1-متابعة, 2-جديدة)"
                type="number"
              />
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={isPending} className="w-32">
                {isPending ? "جاري الإنشاء..." : "إنشاء الزيارة"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AddInspection;
