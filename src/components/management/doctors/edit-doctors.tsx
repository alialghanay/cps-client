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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useAppDispatch } from "@/hooks/redux-hooks";
import { PutDoctor } from "@/lib/features/user/action";
import doctorRoles from "@/lib/jsons/doctors-roles.json";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DocotorRole, GetDoctor } from "next-auth";
import nameSpliter from "@/lib/utils/name-spliter";
import { editFormSchema as formSchema } from "./schemas";

interface EditDoctorProps {
  token?: string;
  setOpened: (opened: boolean) => void;
  doctor: GetDoctor;
}

const EditDoctor = ({ setOpened, token, doctor }: EditDoctorProps) => {
  const dispatch = useAppDispatch();
  const { firstName, middleName, lastName } = nameSpliter(doctor.name);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: doctor.username ?? "",
      firstName: firstName ?? "",
      middleName: middleName ?? "",
      lastName: lastName ?? "",
      email: doctor.email ?? "",
      role: doctor.role ?? "",
      phoneNumber: doctor.phoneNumber ?? "",
      address: doctor.address ?? "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    dispatch(
      PutDoctor({
        token,
        putreq: { ...values, role: values.role as DocotorRole, id: doctor.id },
      })
    ).then((res) => {
      res.meta.requestStatus === "fulfilled" ? setOpened(false) : null;
    });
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
          name="middleName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الاسم الأوسط</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="الاسم الأوسط"
                  {...field}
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
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>رقم الهاتف</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="رقم الهاتف"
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
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>العنوان</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="العنوان"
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
                    {doctorRoles.map((type) => (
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
            تعديل
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default EditDoctor;
