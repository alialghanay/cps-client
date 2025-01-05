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

const formSchema = z
  .object({
    new_password: z.string().min(8, {
      message: "يجب أن تكون كلمة المرور على الأقل 8 أحرف.",
    }),
    repeat_password: z.string().min(8, {
      message: "يجب أن تكون كلمة المرور على الأقل 8 أحرف.",
    }),
  })
  .refine((data) => data.repeat_password === data.new_password, {
    message: "كلمتا المرور غير متطابقتين.",
    path: ["repeat_password"],
  });

const StepThree = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { forgetPassword } = useAppSelector((state) => state.user);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      new_password: "",
      repeat_password: "",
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
        new_password: values.new_password,
        repeat_password: values.repeat_password,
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
            name="new_password"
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
            name="repeat_password"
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
