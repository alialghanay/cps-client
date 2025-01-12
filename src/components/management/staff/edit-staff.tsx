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
import { PutAdmin, PutReception } from "@/lib/features/user/action";
import { useAppDispatch } from "@/hooks/redux-hooks";
import {
  PutAdmin as IPutAdmin,
  PutReception as IPutReception,
  GetStaff,
} from "next-auth";
import nameSpliter from "@/hooks/name-spliter";
import { editFormSchema as formSchema } from "./schemas";

interface EditStaffProps {
  token?: string;
  setOpened: (opened: boolean) => void;
  staff: GetStaff;
}

const EditStaff = ({ staff, setOpened, token }: EditStaffProps) => {
  const dispatch = useAppDispatch();
  const { firstName, lastName } = nameSpliter(staff.name);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: staff.username ?? "",
      firstName: firstName ?? "",
      lastName: lastName ?? "",
      email: staff.email ?? "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (staff.role === "Admin") {
      const admin: IPutAdmin = {
        id: staff.id,
        username: values.username,
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
      };
      await dispatch(PutAdmin({ putreq: admin, token: token }));
    } else {
      const reception: IPutReception = {
        id: staff.id,
        username: values.username,
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
      };
      await dispatch(PutReception({ putreq: reception, token: token }));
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

        <div className="flex justify-center">
          <Button type="submit" variant="secondary">
            تعديل
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default EditStaff;
