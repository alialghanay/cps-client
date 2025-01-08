"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription, // did not use this component
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PostAdmin, PostReception } from "@/lib/features/user/action";
import { useAppDispatch } from "@/hooks/redux-hooks";
import staffRoles from "@/lib/jsons/staff-roles.json";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  StaffRole,
  PostAdmin as IPostAdmin,
  PostReception as IPostReception,
} from "next-auth";
import validatePassword from "@/hooks/validate-password";

const formSchema = z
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
      ...(staffRoles.map((role) => role.value) as [string, ...string[]]),
    ]),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمتا المرور غير متطابقتين.",
    path: ["confirmPassword"],
  });

interface AddStaffProps {
  token?: string;
  setOpened: (opened: boolean) => void;
}

const AddStaff = ({ setOpened, token }: AddStaffProps) => {
  const dispatch = useAppDispatch();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      email: "",
      role: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (values.role === "admin") {
      const admin: IPostAdmin = {
        username: values.username,
        password: values.password,
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
      };
      await dispatch(PostAdmin({ postreq: admin, token: token }));
    } else {
      const reception: IPostReception = {
        username: values.username,
        password: values.password,
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
      };
      await dispatch(PostReception({ postreq: reception, token: token }));
    }
    setOpened(false);
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="my-2 space-y-8">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>اسم المستخدم</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="اسم المستخدم"
                  {...field}
                  required
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>كلمة المرور</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="كلمة المرور"
                  type="password"
                  {...field}
                  required
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>تأكيد كلمة المرور</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="تأكيد كلمة المرور"
                  {...field}
                  type="password"
                  required
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الاسم الأول</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="الاسم الأول"
                  {...field}
                  required
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الاسم الأخير</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="الاسم الأخير"
                  {...field}
                  required
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>البريد الإلكتروني</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="البريد الإلكتروني"
                  {...field}
                  required
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الدور</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  name={field.name}
                  value={field.value}
                  dir="rtl"
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="الدور" />
                  </SelectTrigger>
                  <SelectContent>
                    {staffRoles.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-center">
          <Button type="submit" variant="secondary">
            إضافة
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default AddStaff;
