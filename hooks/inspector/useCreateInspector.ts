import api from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface CreateInterceptor {
    firstName : string,
    secondName : string,
    thirdName : string
}

export const UseCreateInterceptor = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn : async (data : CreateInterceptor) => {
            const req = await api.post("/Inspectors", data)
            return req.data
        },
        onSuccess : () => {
            toast.success("تم أنشاء المفتش بنجاح")
            queryClient.invalidateQueries({ queryKey: ["inspectors"] });
        },
        onError: () => {
          toast.error("حدث خطأ أثناء الانشاء");
        },
    })
}