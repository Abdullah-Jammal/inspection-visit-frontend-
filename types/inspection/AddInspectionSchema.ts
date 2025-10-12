import { z } from "zod";

export const AddInspectionSchema = z.object({
  inspectorId: z.coerce.number().min(1, "يجب اختيار المفتش"),
  status: z.coerce.number().min(0, "يجب تحديد الحالة"),
  type: z.coerce.number().min(0, "يجب تحديد نوع الزيارة"),
  companyId: z.coerce.number().min(1, "يجب اختيار الشركة"),
});

export type AddInspectionSchemaType = z.infer<typeof AddInspectionSchema>;
