import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/axios"
import { toast } from "sonner"

interface UpdateUserDto {
  id: string
  fullName?: string
  email?: string
  roles?: string[]
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: UpdateUserDto) => {
      const res = await api.put(`/UserManagement/${data.id}`, data)
      return res.data
    },
    onSuccess: () => {
      toast.success("تم تحديث بيانات المستخدم بنجاح")
      queryClient.invalidateQueries({ queryKey: ["users"] })
    },
    onError: () => {
      toast.error("حدث خطأ أثناء التحديث")
    },
  })
}
