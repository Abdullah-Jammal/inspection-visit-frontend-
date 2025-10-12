/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import { toast } from "sonner";

export interface UpdateInspectionDto {
  id: number;
  inspectorId: number;
  status: number;
  type: number;
  companyId: number;
}

export const useUpdateInspection = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateInspectionDto) => {
      const res = await api.put(`/InspectionVisit/${data.id}`, {
        inspectorId: data.inspectorId,
        status: data.status,
        type: data.type,
        companyId: data.companyId,
      });
      return res.data;
    },
    onSuccess: () => {
      toast.success("تم تحديث الطلب بنجاح");
      queryClient.invalidateQueries({ queryKey: ["inspections"] });
    },
    onError: (error: any) => {
      console.error(error);
      toast.error("حدث خطأ في تحديث البيانات");
    },
  });
};
