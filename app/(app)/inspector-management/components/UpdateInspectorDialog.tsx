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
import { Form } from "@/components/ui/form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useUpdateInspector } from "@/hooks/inspector/useUpdateInspector"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { FormInputField } from "@/components/shared/inputs/FormInputField"

const UpdateInspectorSchema = z.object({
  firstName: z.string().min(1, "الاسم الأول مطلوب"),
  secondName: z.string().min(1, "الاسم الثاني مطلوب"),
  thirdName: z.string().min(1, "الاسم الثالث مطلوب"),
  isActive: z.boolean(),
})

interface UpdateInspectorDialogProps {
  inspectorId: number
  currentData: {
    firstName: string
    secondName: string
    thirdName: string
    isActive: boolean
  }
}

export function UpdateInspectorDialog({ inspectorId, currentData }: UpdateInspectorDialogProps) {
  const [open, setOpen] = useState(false)
  const { mutate: updateInspector, isPending } = useUpdateInspector()

  const form = useForm<z.infer<typeof UpdateInspectorSchema>>({
    resolver: zodResolver(UpdateInspectorSchema),
    defaultValues: {
      firstName: currentData.firstName,
      secondName: currentData.secondName,
      thirdName: currentData.thirdName,
      isActive: currentData.isActive,
    },
  })

  const handleSubmit = (values: z.infer<typeof UpdateInspectorSchema>) => {
    updateInspector(
      { id: inspectorId, ...values },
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
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-600 hover:text-blue-800 cursor-pointer"
        >
          <Pencil className="size-4" />
        </Button>
      </DialogTrigger>

      <DialogContent dir="rtl" className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-right text-lg font-semibold">
            تعديل بيانات المفتش
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div className="flex gap-4">
              <FormInputField
                control={form.control}
                name="firstName"
                label="الاسم الأول"
                placeholder="أدخل الاسم الأول"
              />
              <FormInputField
                control={form.control}
                name="secondName"
                label="الاسم الثاني"
                placeholder="أدخل الاسم الثاني"
              />
            </div>

            <FormInputField
              control={form.control}
              name="thirdName"
              label="الاسم الثالث"
              placeholder="أدخل الاسم الثالث"
            />

            <div className="flex items-center justify-between">
              <Label htmlFor="isActive">نشط</Label>
              <Switch
                id="isActive"
                checked={form.watch("isActive")}
                onCheckedChange={(checked) => form.setValue("isActive", checked)}
                disabled={isPending}
              />
            </div>

            <DialogFooter className="pt-4 flex justify-end">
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
