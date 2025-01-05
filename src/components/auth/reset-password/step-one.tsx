import { useAppDispatch } from "@/hooks/redux-hooks";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  useFormField,
} from "@/components/ui/form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ForgetPassword } from "@/lib/features/user/action";
import Image from "next/image";

const userTypeLabels = [
  { value: "admin", label: "مدير" },
  { value: "doctor", label: "طبيب" },
  { value: "patient", label: "مريض" },
  { value: "reception", label: "استقبال" },
];
const formSchema = z.object({
  username: z.string({
    required_error: "يجب أن تدخل اسم المستخدم.",
    invalid_type_error: "يجب أن يكون اسم المستخدم نصًا.",
  }),
  email: z.string().email({
    message: "يجب أن يكون البريد الإلكتروني صالحًا.",
  }),
  user_type: z.enum(["admin", "doctor", "patient", "reception", ""]),
});

const StepOne = () => {
  const dispatch = useAppDispatch();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      user_type: "",
    },
  });

  // 2. Define a submit handler.
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (values.user_type === "") return;
    await dispatch(
      ForgetPassword({
        step: 1,
        email: values.email,
        username: values.username,
        user_type: values.user_type,
      })
    );
  };
  return (
    <div className="flex flex-col justify-center items-center h-screen gap-2">
      <Image src="/lock.svg" alt="logo" width={200} height={200} />
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="my-2 space-y-8 min-w-60"
        >
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary w-full">
                  ماهو اسم المستخدم الخاص بك؟
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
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
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary">
                  ما هو البريد الإلكتروني الخاص بك؟
                </FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="example@domain-name.com"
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
            name="user_type"
            render={({ field }) => (
              <FormItem className="flex flex-col justify-center items-center">
                <FormLabel className="text-primary">
                  ما هو نوع الحساب الخاص بك؟
                </FormLabel>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    name={field.name}
                    value={field.value}
                    dir="rtl"
                    required
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="المهمة" />
                    </SelectTrigger>
                    <SelectContent>
                      {userTypeLabels.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex justify-center items-center">
            <Button type="submit">إرسال</Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default StepOne;
