"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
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
import { isAxiosError } from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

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
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const route = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await signIn("credentials", {
        username: values.username,
        password: values.password,
        redirect: false, // Prevents automatic redirect
      });

      if (res?.ok) {
        setSuccessMessage("تم تسجيل الدخول بنجاح");
        route.push("/");
      } else {
        setErrorMessage(res?.error || "حدث خطأ أثناء تسجيل الدخول");
      }
    } catch (err) {
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else if (isAxiosError(err)) {
        setErrorMessage(err.response?.data?.detail || "حدث خطأ ما");
      } else {
        setErrorMessage("حدث خطأ ما");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-primary-foreground border-primary border-2 rounded-lg p-4 shadow">
      {/* Title and Description */}
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-primary text-xl">بيانات تسجيل الدخول</h1>
        <p className="text-slate-400">
          من فضلك قم بإدخال اسم المستخدم وكلمة المرور
        </p>
      </div>

      {/* Credentials Form */}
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
              <Button type="submit" disabled={loading}>
                {loading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      {/* Messages */}
      {errorMessage && (
        <p className="text-red-500 text-center mt-2">{errorMessage}</p>
      )}
      {successMessage && (
        <p className="text-green-500 text-center mt-2">{successMessage}</p>
      )}
    </section>
  );
};

export default Login;
