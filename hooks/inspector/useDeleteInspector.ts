import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/axios"
import { toast } from "sonner"

export const useDeleteInspector = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/Inspectors/${id}`)
    },
    onSuccess: () => {
      toast.success("تم حذف المفتش بنجاح")
      queryClient.invalidateQueries({ queryKey: ["inspectors"] })
    },
    onError: () => {
      toast.error("فشل حذف المفتش")
    },
  })
}
