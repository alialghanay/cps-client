import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
  useFormField,
} from "@/components/ui/form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ForgetPassword } from "@/lib/features/user/action";
import Image from "next/image";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const formSchema = z.object({
  otp: z.string({
    required_error: "يجب أن تدخل الرمز المرسل إليك.",
    invalid_type_error: "يجب أن يكون الرمز رقميًا.",
  }),
});

const StepTwo = () => {
  const dispatch = useAppDispatch();
  const { forgetPassword } = useAppSelector((state) => state.user);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      otp: "",
    },
  });

  // 2. Define a submit handler.
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log(values);
    console.log(forgetPassword);
    if (!forgetPassword) return;
    else if (
      !forgetPassword.requestData ||
      forgetPassword.requestData.step !== 2
    )
      return;
    const { email, username, user_type } = forgetPassword.requestData;
    await dispatch(
      ForgetPassword({
        step: 2,
        email,
        username,
        user_type,
        otp_code: values.otp,
      })
    );
  };
  return (
    <div className="flex flex-col justify-center items-center h-screen gap-2">
      <Image src="/file_lock.svg" alt="logo" width={200} height={200} />
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="my-2 space-y-8 min-w-60"
        >
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <InputOTP
                    maxLength={6}
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormDescription className="text-primary text-center">
                  أدخل رمز التحقق الذي تم ارساله على الإيميل الخاص بك
                </FormDescription>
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

export default StepTwo;
