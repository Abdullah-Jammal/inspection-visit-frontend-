import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/axios"
import { toast } from "sonner"

interface UpdateCompanyDto {
  id: number
  name: string
  address: string
  city: string
  registrationNumber: string
}

export function useUpdateCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: UpdateCompanyDto) => {
      const res = await api.put(`/Company/${data.id}`, {
        name: data.name,
        address: data.address,
        city: data.city,
        registrationNumber: data.registrationNumber,
      })
      return res.data
    },
    onSuccess: () => {
      toast.success("تم تحديث بيانات الشركة بنجاح ✅")
      queryClient.invalidateQueries({ queryKey: ["companies"] }) // refresh table
    },
    onError: (error: any) => {
      console.error(error)
      toast.error("حدث خطأ أثناء تحديث بيانات الشركة ❌")
    },
  })
}
