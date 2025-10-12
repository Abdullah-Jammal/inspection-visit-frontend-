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
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormInputField } from "@/components/shared/inputs/FormInputField";
import { useCreateCompany } from "@/hooks/company/useCreateCompany";
import { AddCompanySchema } from "@/types/company/AddCompanySchema";

const AddCompany = () => {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useCreateCompany();

  const form = useForm<z.infer<typeof AddCompanySchema>>({
    resolver: zodResolver(AddCompanySchema),
    defaultValues: {
      name: "",
      address: "",
      city: "",
      registrationNumber: "",
    },
  });

  const onSubmit = (values: z.infer<typeof AddCompanySchema>) => {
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
          إضافة شركة جديدة
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <DialogHeader className="mt-5">
          <DialogTitle className="text-right text-xl font-semibold">
            إنشاء شركة جديدة
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormInputField
              control={form.control}
              name="name"
              label="اسم الشركة"
              placeholder="أدخل اسم الشركة"
            />

            <div className="flex gap-4">
              <FormInputField
                control={form.control}
                name="address"
                label="العنوان"
                placeholder="أدخل العنوان"
              />
              <FormInputField
                control={form.control}
                name="city"
                label="المدينة"
                placeholder="أدخل المدينة"
              />
            </div>

            <FormInputField
              control={form.control}
              name="registrationNumber"
              label="رقم التسجيل"
              placeholder="أدخل رقم التسجيل"
            />

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={isPending} className="w-36">
                {isPending ? "جاري الإنشاء..." : "إنشاء الشركة"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AddCompany;
