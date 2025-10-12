import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/axios"
import { toast } from "sonner"

interface UpdateInspectorDto {
  id: number
  firstName: string
  secondName: string
  thirdName: string
  isActive: boolean
}

export function useUpdateInspector() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: UpdateInspectorDto) => {
      const res = await api.put(`/Inspectors/${data.id}`, {
        firstName: data.firstName,
        secondName: data.secondName,
        thirdName: data.thirdName,
        isActive: data.isActive,
      })
      return res.data
    },
    onSuccess: () => {
      toast.success("تم تحديث بيانات المفتش بنجاح ✅")
      queryClient.invalidateQueries({ queryKey: ["inspectors"] })
    },
    onError: (error: any) => {
      console.error(error)
      toast.error("حدث خطأ أثناء تحديث بيانات المفتش ❌")
    },
  })
}
