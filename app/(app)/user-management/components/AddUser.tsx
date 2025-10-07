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
import { AddUserSchema } from "@/types/user-management/AddUserSchema";
import { useCreateUser } from "@/hooks/user-management/useCreateUser";
import { FormInputField } from "@/components/shared/inputs/FormInputField";

const AddUser = () => {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useCreateUser();

  const form = useForm<z.infer<typeof AddUserSchema>>({
    resolver: zodResolver(AddUserSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof AddUserSchema>) => {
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
          إضافة مستخدم جديد
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <DialogHeader className="mt-5">
          <DialogTitle className="text-right text-xl font-semibold">
            إنشاء مستخدم جديد
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="flex gap-4">
              <FormInputField
                control={form.control}
                name="firstName"
                label="الاسم الأول"
                placeholder="أدخل الاسم الأول"
              />
              <FormInputField
                control={form.control}
                name="lastName"
                label="الاسم الثاني"
                placeholder="أدخل الاسم الثاني"
              />
            </div>

            <div className="flex gap-4">
              <FormInputField
                control={form.control}
                name="email"
                type="email"
                label="البريد الإلكتروني"
                placeholder="example@email.com"
              />
              <FormInputField
                control={form.control}
                name="password"
                type="password"
                label="الرمز السري"
                placeholder="••••••••"
              />
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={isPending} className="w-32">
                {isPending ? "جاري الإنشاء..." : "إنشاء المستخدم"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AddUser;
