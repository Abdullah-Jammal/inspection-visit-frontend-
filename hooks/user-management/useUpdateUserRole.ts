import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/axios"
import { toast } from "sonner"

export const useUpdateUserRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ userId, roleName }: { userId: string; roleName: string }) => {
      const res = await api.post(`/UserManagement/${userId}/roles?roleName=${roleName}`)
      return res.data
    },
    onSuccess: () => {
      toast.success("تم تحديث الأدوار بنجاح")
      queryClient.invalidateQueries({ queryKey: ["users"] })
    },
    onError: () => {
      toast.error("حدث خطأ أثناء تحديث الدور")
    },
  })
}
