"use client"

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Pencil, Loader2 } from "lucide-react"
import { useState } from "react"
import { useUpdateUser } from "@/hooks/user-management/useUpdateUser"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

const UpdateUserSchema = z.object({
  firstName: z.string().min(2, "الاسم الأول مطلوب"),
  lastName: z.string().min(2, "الاسم الثاني مطلوب"),
})

interface UpdateUserDialogProps {
  userId: string
  currentName: string // "first last"
}

export function UpdateUserDialog({ userId, currentName }: UpdateUserDialogProps) {
  const [open, setOpen] = useState(false)
  const { mutate: updateUser, isPending } = useUpdateUser()

  // Split current full name into first + last
  const [firstName, lastName] = currentName.split(" ")

  const form = useForm<z.infer<typeof UpdateUserSchema>>({
    resolver: zodResolver(UpdateUserSchema),
    defaultValues: {
      firstName: firstName ?? "",
      lastName: lastName ?? "",
    },
  })

  const handleSubmit = (values: z.infer<typeof UpdateUserSchema>) => {
    updateUser(
      { id: userId, firstName: values.firstName, lastName: values.lastName },
      {
        onSuccess: () => {
          form.reset()
          setOpen(false)
        },
      }
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Trigger Button */}
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-600 hover:text-blue-800 cursor-pointer"
        >
          <Pencil className="size-4" />
        </Button>
      </DialogTrigger>

      {/* Dialog Content */}
      <DialogContent dir="rtl" className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-right text-lg font-semibold">
            تعديل بيانات المستخدم
          </DialogTitle>
        </DialogHeader>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            {/* الاسم الأول والثاني */}
            <div className="flex gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem className="text-right flex-1">
                    <FormLabel>الاسم الأول</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="أدخل الاسم الأول"
                        className="text-right"
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem className="text-right flex-1">
                    <FormLabel>الاسم الثاني</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="أدخل الاسم الثاني"
                        className="text-right"
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter className="pt-4 flex justify-end">
              <Button
                type="submit"
                disabled={isPending}
                className="bg-blue-600 hover:bg-blue-700 text-white w-32"
              >
                {isPending ? (
                  <>
                    <Loader2 className="animate-spin size-4 ml-2" />
                    جاري الحفظ...
                  </>
                ) : (
                  "حفظ التغييرات"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
