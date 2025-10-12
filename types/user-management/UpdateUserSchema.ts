import {z} from "zod";

export const UpdateUserSchema = z.object({
    firstName: z.string().min(2, "الاسم الأول مطلوب"),
    lastName: z.string().min(2, "الاسم الثاني مطلوب"),
  })