import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import { toast } from "sonner";

interface CreateCompanyDto {
  name: string;
  address: string;
  city: string;
  registrationNumber: string;
}

export function useCreateCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateCompanyDto) => {
      const res = await api.post("/Company", data);
      return res.data;
    },
    onSuccess: () => {
      toast.success("تم إنشاء الشركة بنجاح ✅");
      queryClient.invalidateQueries({ queryKey: ["companies"] });
    },
    onError: () => {
      toast.error("فشل إنشاء الشركة ❌");
    },
  });
}
