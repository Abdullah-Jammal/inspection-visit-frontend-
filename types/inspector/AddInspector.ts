import { z } from "zod"

export const AddInspectorSchema = z.object({
    firstName : z.string().min(0, {message : "الاسم الاول مطلوب"}),
    secondName : z.string().min(0, {message : "الاسم الثاني مطلوب"}),
    thirdName : z.string().min(0, {message : "الاسم الثالث مطلوب"})
})