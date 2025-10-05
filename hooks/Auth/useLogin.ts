import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";
import { LoginResponse } from "@/types/auth/LoginResponse";
import { LoginRequest } from "@/types/auth/LoginRequest";
import { toast } from "sonner"

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const response = await api.post<LoginResponse>("/Auth/login", data);
      return response.data;
    },
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      toast.success("تم تسجيل الدخول بنجاح");
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    },
    onError: (error: any) => {
      toast.error("فشل تسجيل الدخول. تحقق من البريد الإلكتروني أو كلمة المرور.");
    },
  });
};
