import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/axios"
import { toast } from "sonner"

export const useDeleteCompany = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/Company/${id}`)
    },
    onSuccess: () => {
      toast.success("تم حذف الشركة بنجاح ✅")
      queryClient.invalidateQueries({ queryKey: ["companies"] })
    },
    onError: () => {
      toast.error("فشل حذف الشركة ❌")
    },
  })
}
