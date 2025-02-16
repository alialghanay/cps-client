import validatePassword from "@/lib/utils/validate-password";
import { z } from "zod";
import doctorRoles from "@/lib/jsons/doctors-roles.json";
import { isMobilePhone } from "validator";

export const addFormSchema = z
  .object({
    username: z
      .string({
        required_error: "يجب أن تدخل اسم المستخدم.",
        invalid_type_error: "يجب أن يكون اسم المستخدم نصًا.",
      })
      .min(3, "يجب أن لا يقل اسم المستخدم عن 3 أحرف")
      .max(25, "يجب أن لا يزيد اسم المستخدم عن 25 حرف")
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "يجب أن يحتوي اسم المستخدم على أحرف لاتينية وأرقام فقط"
      ),
    password: z
      .string({
        required_error: "يجب أن تدخل كلمة المرور.",
        invalid_type_error: "يجب أن تكون كلمة المرور نصًا.",
      })
      .min(8, "كلمة المرور يجب أن لا تقل عن 8 أحرف")
      .max(16, "كلمة المرور يجب أن لا تزيد عن 16 حرف")
      .refine(validatePassword, {
        message: "يجب أن تحتوي كلمة المرور على حرف كبير ورقم ورمز خاص.",
      }),
    confirmPassword: z.string({
      required_error: "يجب أن تدخل تأكيد كلمة المرور.",
      invalid_type_error: "يجب أن يكون تأكيد كلمة المرور نصًا.",
    }),
    firstName: z.string({
      required_error: "يجب أن تدخل الاسم الأول.",
      invalid_type_error: "يجب أن يكون الاسم الأول نصًا.",
    }),
    middleName: z.string(),
    lastName: z.string({
      required_error: "يجب أن تدخل الاسم الأخير.",
      invalid_type_error: "يجب أن يكون الاسم الأخير نصًا.",
    }),
    email: z
      .string({
        required_error: "يجب أن تدخل البريد الإلكتروني.",
        invalid_type_error: "يجب أن يكون البريد الإلكتروني نصًا.",
      })
      .email({
        message: "يجب أن يكون البريد الإلكتروني صالحًا.",
      }),
    role: z.enum([
      ...(doctorRoles.map((role) => role.value) as [string, ...string[]]),
    ]),
    phoneNumber: z
      .string({
        required_error: "يجب أن تدخل رقم الهاتف.",
        invalid_type_error: "يجب أن يكون رقم الهاتف نصًا.",
      })
      .refine(isMobilePhone, {
        message: "يجب أن يكون رقم الهاتف صالحًا.",
      }),
    address: z.string({
      required_error: "يجب أن تدخل العنوان.",
      invalid_type_error: "يجب أن يكون العنوان نصًا.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمتا المرور غير متطابقتين.",
    path: ["confirmPassword"],
  });

export const editFormSchema = z.object({
  username: z
    .string({
      required_error: "يجب أن تدخل اسم المستخدم.",
      invalid_type_error: "يجب أن يكون اسم المستخدم نصًا.",
    })
    .min(3, "يجب أن لا يقل اسم المستخدم عن 3 أحرف")
    .max(25, "يجب أن لا يزيد اسم المستخدم عن 25 حرف")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "يجب أن يحتوي اسم المستخدم على أحرف لاتينية وأرقام فقط"
    ),
  firstName: z.string({
    required_error: "يجب أن تدخل الاسم الأول.",
    invalid_type_error: "يجب أن يكون الاسم الأول نصًا.",
  }),
  middleName: z.string(),
  lastName: z.string({
    required_error: "يجب أن تدخل الاسم الأخير.",
    invalid_type_error: "يجب أن يكون الاسم الأخير نصًا.",
  }),
  email: z
    .string({
      required_error: "يجب أن تدخل البريد الإلكتروني.",
      invalid_type_error: "يجب أن يكون البريد الإلكتروني نصًا.",
    })
    .email({
      message: "يجب أن يكون البريد الإلكتروني صالحًا.",
    }),
  role: z.enum([
    ...(doctorRoles.map((role) => role.value) as [string, ...string[]]),
  ]),
  phoneNumber: z
    .string({
      required_error: "يجب أن تدخل رقم الهاتف.",
      invalid_type_error: "يجب أن يكون رقم الهاتف نصًا.",
    })
    .refine(isMobilePhone, {
      message: "يجب أن يكون رقم الهاتف صالحًا.",
    }),
  address: z.string({
    required_error: "يجب أن تدخل العنوان.",
    invalid_type_error: "يجب أن يكون العنوان نصًا.",
  }),
});
