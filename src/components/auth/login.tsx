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
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { SquareArrowOutUpRight } from "lucide-react";

const formSchema = z.object({
  username: z.string({
    required_error: "يجب أن تدخل اسم المستخدم.",
    invalid_type_error: "يجب أن يكون اسم المستخدم نصًا.",
  }),
  password: z.string().min(8, {
    message: "يجب أن تكون كلمة المرور على الأقل 8 أحرف.",
  }),
});

const Login = () => {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    signIn("credentials", {
      username: values.username,
      password: values.password,
      redirect: true,
      callbackUrl: "/",
    });
  }
  return (
    <div className="bg-primary-foreground border-primary border-2 rounded-lg p-4 shadow">
      {/* Title and Descrption */}
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-primary text-xl">بيانات تسجيل الدخول</h1>
        <p className="text-slate-400">
          من فضلك قم بإدخال اسم المستخدم وكلمة المرور
        </p>
      </div>

      {/* Credentials */}
      <div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="my-2 space-y-8"
          >
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم المستخدم</FormLabel>
                  <FormControl>
                    <Input placeholder="اسم المستخدم" {...field} required />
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
            <Link
              href="/auth/reset-password"
              className="flex items-center justify-center gap-2"
            >
              <SquareArrowOutUpRight className="text-primary" />
              <p className="text-primary">نسيت كلمة المرور؟</p>
            </Link>
            <div className="flex justify-center">
              <Button type="submit">تسجيل الدخول</Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Login;
