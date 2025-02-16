import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ForgetPassword } from "@/lib/features/user/action";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import validatePassword from "@/lib/utils/validate-password";

const formSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "كلمة المرور يجب أن لا تقل عن 8 أحرف")
      .max(16, "كلمة المرور يجب أن لا تزيد عن 16 حرف")
      .refine(validatePassword, {
        message: "يجب أن تحتوي كلمة المرور على حرف كبير ورقم ورمز خاص.",
      }),
    repeatPassword: z.string().min(8, {
      message: "يجب أن تكون كلمة المرور على الأقل 8 أحرف.",
    }),
  })
  .refine((data) => data.repeatPassword === data.newPassword, {
    message: "كلمتا المرور غير متطابقتين.",
    path: ["repeatPassword"],
  });

const StepThree = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { forgetPassword } = useAppSelector((state) => state.user);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      newPassword: "",
      repeatPassword: "",
    },
  });

  // 2. Define a submit handler.
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!forgetPassword) return;
    else if (
      !forgetPassword.responseData ||
      !("token" in forgetPassword.responseData)
    )
      return;
    const { token } = forgetPassword.responseData;
    await dispatch(
      ForgetPassword({
        step: 3,
        token,
        newPassword: values.newPassword,
        repeatPassword: values.repeatPassword,
      })
    ).then(() => {
      router.push("/auth/login/");
    });
  };
  return (
    <div className="flex flex-col justify-center items-center h-screen gap-2">
      <Image src="/reset_password.svg" alt="logo" width={200} height={200} />
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="my-2 space-y-8 min-w-60"
        >
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary font-bold">
                  كلمة المرور الجديدة
                </FormLabel>
                <FormControl>
                  <Input {...field} type="password" required />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="repeatPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary font-bold">
                  تأكيد كلمة المرور
                </FormLabel>
                <FormControl>
                  <Input {...field} type="password" required />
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

export default StepThree;
