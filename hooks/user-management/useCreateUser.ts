import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import { toast } from "sonner";

interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateUserDto) => {
      const res = await api.post(`/UserManagement`, data);
      return res.data;
    },
    onSuccess: () => {
      toast.success("تم أنشاء المستخدم بنجاح");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: () => {
      toast.error("حدث خطأ أثناء الانشاء");
    },
  });
}
