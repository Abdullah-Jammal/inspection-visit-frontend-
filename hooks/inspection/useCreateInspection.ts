/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import { toast } from "sonner";

interface CreateInspectionDto {
  inspectorId: number;
  status: number;
  type: number;
  companyId: number;
}

export function useCreateInspection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateInspectionDto) => {
      const res = await api.post("/InspectionVisit", data);
      return res.data;
    },
    onSuccess: () => {
      toast.success("تم إنشاء الزيارة بنجاح");
      queryClient.invalidateQueries({ queryKey: ["inspections"] });
    },
    onError: (error: any) => {
      console.error(error);
      toast.error("حدث خطأ أثناء إنشاء الزيارة");
    },
  });
}
