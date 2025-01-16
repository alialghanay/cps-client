import { isMobilePhone } from "validator";
import { z } from "zod";

const formSchema = z.object({
  patient: z
    .object({
      fullNameInArabic: z
        .string({
          required_error: "يجب أن تدخل الاسم باللغة العربية.",
          invalid_type_error: "يجب أن يكون الاسم باللغة العربية نصًا.",
        })
        .regex(/[\u0600-\u06FF\s]+/, {
          message: "يجب أن يحتوي الاسم على حروف عربية فقط.",
        }),
      fullNameInEnglish: z
        .string({
          invalid_type_error: "يجب أن يكون الاسم باللغة الانجليزية نصًا.",
        })
        .regex(/^[a-zA-Z\s]+$/, {
          message: "يجب أن يحتوي الاسم على حروف انجليزية فقط.",
        })
        .optional(),
      motherName: z
        .string({
          required_error: "يجب أن تدخل اسم الأم.",
          invalid_type_error: "يجب أن يكون اسم الأم نصًا.",
        })
        .optional(),
      birthDate: z
        .string({
          required_error: "يجب أن تدخل تاريخ الميلاد.",
          invalid_type_error: "يجب أن يكون تاريخ الميلاد نصًا.",
        })
        .refine((value) => !isNaN(new Date(value).getTime()), {
          message: "يجب أن يكون تاريخ الميلاد صالحًا.",
        }),
      gender: z.enum(["male", "female"], {
        required_error: "يجب أن تختار الجنس.",
        invalid_type_error: "الجنس الذي اخترته غير صالح!.",
      }),
      nationality: z.number({
        required_error: "يجب أن تختار الجنسية.",
        invalid_type_error: "الجنسية التي اخترتها غير صالحة!.",
      }),
      city: z.number({
        required_error: "يجب أن تختار المدينة.",
        invalid_type_error: "المدينة التي اخترتها غير صالحة!.",
      }),
      residence: z
        .number({
          required_error: "يجب أن تختار الإقامة.",
          invalid_type_error: "الإقامة التي اخترتها غير صالحة!.",
        })
        .optional(),
      phoneNumber: z
        .string({
          required_error: "يجب أن تدخل رقم الهاتف.",
          invalid_type_error: "يجب أن يكون رقم الهاتف نصًا.",
        })
        .refine((value) => isMobilePhone(value), {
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
      address: z
        .string({
          required_error: "يجب أن تدخل العنوان.",
          invalid_type_error: "يجب أن يكون العنوان نصًا.",
        })
        .optional(),
      nationalId: z.string().optional(),
      passportNumber: z.string().optional(),
    })
    .refine(
      (data) => {
        const hasNationalId = data.nationalId?.trim() !== "";
        if (data.nationalId?.trim().length === 11) return true;
        const hasPassportNumber = data.passportNumber?.trim() !== "";
        if (data.passportNumber?.trim().length === 9) return true;
        return hasNationalId || hasPassportNumber;
      },
      {
        message: "(9 ارقام) يجب أن تدخل رقم الهوية (11 الرقم) أو رقم الجواز.",
        path: ["nationalId", "passportNumber"],
      }
    ),
  clinicData: z.object({
    histroy: z.string({
      required_error: "يجب أن تدخل التاريخ الطبي.",
      invalid_type_error: "يجب أن يكون التاريخ الطبي نصًا.",
    }),
    hivStatus: z.boolean(),
    hcvStatus: z.boolean(),
    hbvStatus: z.boolean(),
    medicalFacility: z.number({
      required_error: "يجب أن تختار المرفق الطبي.",
      invalid_type_error: "المرفق الطبي الذي اخترته غير صالح!.",
    }),
    department: z.number({
      required_error: "يجب أن تختار القسم.",
      invalid_type_error: "القسم الذي اخترته غير صالح!.",
    }),
    doctor: z.string({
      required_error: "يجب أن تدخل اسم الطبيب.",
      invalid_type_error: "يجب أن يكون اسم الطبيب نصًا.",
    }),
  }),
  samples: z.array(
    z.object({
      id: z.number().optional(),
      sampleSource: z.number({
        required_error: "يجب أن تختار مصدر العينة.",
        invalid_type_error: "مصدر العينة الذي اخترته غير صالح!.",
      }),
      sampleDate: z
        .string({
          required_error: "يجب أن تدخل تاريخ العينة.",
          invalid_type_error: "يجب أن يكون تاريخ العينة نصًا.",
        })
        .refine((value) => !isNaN(new Date(value).getTime()), {
          message: "يجب أن يكون تاريخ العينة صالحًا.",
        }),
      sampleType: z.string({
        required_error: "يجب أن تختار نوع العينة.",
        invalid_type_error: "نوع العينة الذي اخترته غير صالح!.",
      }),
      specimen: z.string({
        required_error: "يجب أن تدخل وصف العينة.",
        invalid_type_error: "يجب أن يكون وصف العينة نصًا.",
      }),
    })
  ),
  diagnosis: z.object({
    macroscopic: z.string({
      required_error: "يجب أن تدخل النتائج المجهرية.",
      invalid_type_error: "يجب أن تكون النتائج المجهرية نصًا.",
    }),
    microscopic: z.string({
      required_error: "يجب أن تدخل النتائج المجهرية.",
      invalid_type_error: "يجب أن تكون النتائج المجهرية نصًا.",
    }),
    reserve: z.boolean(),
    diagnosis: z.string({
      required_error: "يجب أن تدخل التشخيص.",
      invalid_type_error: "يجب أن يكون التشخيص نصًا.",
    }),
    tumorType: z.number({
      required_error: "يجب أن تختار نوع الورم.",
      invalid_type_error: "نوع الورم الذي اخترته غير صالح!.",
    }),
  }),
});

export default formSchema;

export const approvalSchema = z.object({
  id: z.number(),
  isApproved: z.boolean(),
});
