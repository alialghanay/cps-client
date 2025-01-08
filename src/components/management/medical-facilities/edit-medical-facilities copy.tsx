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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppDispatch } from "@/hooks/redux-hooks";
import { isMobilePhone } from "validator";
import medcailTypes from "@/lib/jsons/medical-facility-types.json";
import { PutMedicalFacility } from "@/lib/features/management/action";
import { GetMedicalFacility, MedicalFacilityType } from "management";

const formSchema = z.object({
  name: z.string({
    required_error: "يجب أن تدخل اسم المستشفى.",
    invalid_type_error: "يجب أن يكون اسم المستشفى نصًا.",
  }),
  address: z.string({
    required_error: "يجب أن تدخل عنوان المستشفى.",
    invalid_type_error: "يجب أن يكون عنوان المستشفى نصًا.",
  }),
  phone: z
    .string({
      required_error: "يجب أن تدخل رقم الهاتف.",
      invalid_type_error: "يجب أن يكون رقم الهاتف نصًا.",
    })
    .refine(isMobilePhone, {
      message: "يجب أن يكون رقم الهاتف صالحًا.",
    }),
  email: z
    .string({
      required_error: "يجب أن تدخل البريد الإلكتروني.",
      invalid_type_error: "يجب أن يكون البريد الإلكتروني نصًا.",
    })
    .email({
      message: "يجب أن يكون البريد الإلكتروني صالحًا.",
    }),
  website: z
    .string({
      required_error: "يجب أن تدخل العنوان الإلكتروني.",
      invalid_type_error: "يجب أن يكون العنوان الإلكتروني نصًا.",
    })
    .url({
      message: "يجب أن يكون العنوان الإلكتروني صالحًا.",
    }),
  type: z.enum([
    ...(medcailTypes.map((type) => type.value) as [string, ...string[]]),
  ]),
});

interface EditMedProps {
  token?: string;
  setOpened: (opened: boolean) => void;
  medcalFacilities: GetMedicalFacility;
}

const EditMed = ({ setOpened, token, medcalFacilities }: EditMedProps) => {
  const { id, name, address, email, phone, type, website } = medcalFacilities;
  const dispatch = useAppDispatch();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: name ?? "",
      address: address ?? "",
      phone: phone ?? "",
      email: email ?? "",
      website: website ?? "",
      type: type ?? "other",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    dispatch(
      PutMedicalFacility({
        token,
        id,
        putreq: { ...values, type: values.type as MedicalFacilityType },
      })
    ).then(() => setOpened(false));
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="my-2 space-y-8">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>اسم المستشفى</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="اسم المستشفى"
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
          name="phone"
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
          name="website"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الموقع الإلكتروني</FormLabel>
              <FormControl>
                <Input
                  className="bg-white text-black"
                  placeholder="الموقع الإلكتروني"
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
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>نوع المرفق الطبي</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  name={field.name}
                  value={field.value}
                  dir="rtl"
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="المرفق" />
                  </SelectTrigger>
                  <SelectContent>
                    {medcailTypes.map((type) => (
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

export default EditMed;
