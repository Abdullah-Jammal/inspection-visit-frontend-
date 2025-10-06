import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/axios"
import { toast } from "sonner"

export const useDeleteUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/UserManagement/${id}`)
    },
    onSuccess: () => {
      toast.success("تم حذف المستخدم بنجاح")
      queryClient.invalidateQueries({ queryKey: ["users"] })
    },
    onError: () => {
      toast.error("فشل حذف المستخدم")
    },
  })
}
