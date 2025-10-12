/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import { toast } from "sonner";
export const useDeleteInspection = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/InspectionVisit/${id}`);
    },
    onSuccess: () => {
      toast.success("تم حذف الطلب بنجاح");

      queryClient.invalidateQueries({ queryKey: ["inspections"] });
    },
    onError: (error: any) => {
      console.error(error);
      toast.error("فشل في حذف الطلب ");
    },
  });
};
