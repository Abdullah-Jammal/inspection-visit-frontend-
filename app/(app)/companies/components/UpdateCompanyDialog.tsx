"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { Pencil, Loader2 } from "lucide-react"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useUpdateCompany } from "@/hooks/company/useUpdateCompany"
import { FormInputField } from "@/components/shared/inputs/FormInputField"

const UpdateCompanySchema = z.object({
  name: z.string().min(1, "اسم الشركة مطلوب"),
  address: z.string().min(1, "العنوان مطلوب"),
  city: z.string().min(1, "المدينة مطلوبة"),
  registrationNumber: z.string().min(1, "رقم التسجيل مطلوب"),
})

interface UpdateCompanyDialogProps {
  companyId: number
  currentData: {
    name: string
    address: string
    city: string
    registrationNumber: string
  }
}

export default function UpdateCompanyDialog({ companyId, currentData }: UpdateCompanyDialogProps) {
  const [open, setOpen] = useState(false)
  const { mutate: updateCompany, isPending } = useUpdateCompany()

  const form = useForm<z.infer<typeof UpdateCompanySchema>>({
    resolver: zodResolver(UpdateCompanySchema),
    defaultValues: currentData,
  })

  const handleSubmit = (values: z.infer<typeof UpdateCompanySchema>) => {
    updateCompany(
      { id: companyId, ...values },
      {
        onSuccess: () => {
          setOpen(false)
        },
      }
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="text-blue-600 hover:text-blue-800">
          <Pencil className="size-4" />
        </Button>
      </DialogTrigger>
      <DialogContent dir="rtl">
        <DialogHeader>
          <DialogTitle>تعديل بيانات الشركة</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormInputField control={form.control} name="name" label="اسم الشركة" />
            <FormInputField control={form.control} name="address" label="العنوان" />
            <FormInputField control={form.control} name="city" label="المدينة" />
            <FormInputField control={form.control} name="registrationNumber" label="رقم التسجيل" />

            <DialogFooter>
              <Button
                type="submit"
                disabled={isPending}
                className="bg-blue-600 hover:bg-blue-700 text-white w-36"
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
