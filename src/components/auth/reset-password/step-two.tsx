import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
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
import { useState } from "react";

const formSchema = z.object({
  otp: z.string().length(6, "يجب أن يتكون الرمز من 6 أرقام"),
});

const StepTwo = () => {
  const dispatch = useAppDispatch();
  const { forgetPassword } = useAppSelector((state) => state.user);
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(60); // 60 seconds timer

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      otp: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!forgetPassword?.requestData || forgetPassword.requestData.step !== 2)
      return;

    const { email, username, userType } = forgetPassword.requestData;

    await dispatch(
      ForgetPassword({
        step: 2,
        email,
        username,
        userType,
        otpCode: values.otp,
      })
    );
  };

  const handleResendOTP = async () => {
    if (!forgetPassword?.requestData) return;
    if (forgetPassword.requestData.step !== 1) return;
    const { email, username, userType } = forgetPassword.requestData;

    // Dispatch ForgetPassword to resend OTP
    await dispatch(
      ForgetPassword({
        step: 1,
        email,
        username,
        userType,
      })
    );

    // Disable button & start countdown
    setIsResendDisabled(true);
    setCountdown(60);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          clearInterval(timer);
          setIsResendDisabled(false);
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen gap-4">
      <Image src="/file_lock.svg" alt="logo" width={200} height={200} />

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="my-2 space-y-6 min-w-60"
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
                  أدخل رمز التحقق الذي تم إرساله إلى بريدك الإلكتروني
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex flex-col justify-center items-center gap-2">
            <Button type="submit">إرسال</Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleResendOTP}
              disabled={isResendDisabled}
            >
              {isResendDisabled
                ? `إعادة الإرسال خلال (${countdown}s)`
                : "إعادة إرسال الرمز"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default StepTwo;
