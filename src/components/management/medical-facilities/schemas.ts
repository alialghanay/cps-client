import { isMobilePhone } from "validator";
import { z } from "zod";
import medcailTypes from "@/lib/jsons/medical-facility-types.json";

export const formSchema = z.object({
  name: z.string({
    required_error: "يجب أن تدخل اسم المستشفى.",
    invalid_type_error: "يجب أن يكون اسم المستشفى نصًا.",
  }),
  address: z.string({
    required_error: "يجب أن تدخل عنوان المستشفى.",
    invalid_type_error: "يجب أن يكون عنوان المستشفى نصًا.",
  }),
  phone: z
    .string({
      required_error: "يجب أن تدخل رقم الهاتف.",
      invalid_type_error: "يجب أن يكون رقم الهاتف نصًا.",
    })
    .refine(isMobilePhone, {
      message: "يجب أن يكون رقم الهاتف صالحًا.",
    }),
  email: z
    .string({
      required_error: "يجب أن تدخل البريد الإلكتروني.",
      invalid_type_error: "يجب أن يكون البريد الإلكتروني نصًا.",
    })
    .email({
      message: "يجب أن يكون البريد الإلكتروني صالحًا.",
    }),
  website: z
    .string({
      required_error: "يجب أن تدخل العنوان الإلكتروني.",
      invalid_type_error: "يجب أن يكون العنوان الإلكتروني نصًا.",
    })
    .url({
      message: "يجب أن يكون العنوان الإلكتروني صالحًا.",
    }),
  type: z.enum([
    ...(medcailTypes.map((type) => type.value) as [string, ...string[]]),
  ]),
});
