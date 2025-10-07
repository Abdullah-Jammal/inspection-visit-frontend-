import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/axios"
import { toast } from "sonner"

interface UpdateUserDto {
  id: string
  firstName: string
  lastName: string
}

export function useUpdateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: UpdateUserDto) => {
      const res = await api.put(`/UserManagement/${data.id}`, {
        firstName: data.firstName,
        lastName: data.lastName,
      })
      return res.data
    },
    onSuccess: () => {
      toast.success("تم تحديث بيانات المستخدم بنجاح ✅")
      queryClient.invalidateQueries({ queryKey: ["users"] })
    },
    onError: (error: any) => {
      console.error(error)
      toast.error("حدث خطأ أثناء تحديث المستخدم ❌")
    },
  })
}
