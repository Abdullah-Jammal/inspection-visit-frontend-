import { z } from "zod";
export const AddCompanySchema = z.object({
  name: z.string().min(1, "اسم الشركة مطلوب"),
  address: z.string().min(1, "العنوان مطلوب"),
  city: z.string().min(1, "المدينة مطلوبة"),
  registrationNumber: z.string().min(1, "رقم التسجيل مطلوب"),
});
