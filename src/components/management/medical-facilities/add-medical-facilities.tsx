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
import medcailTypes from "@/lib/jsons/medical-facility-types.json";
import { PostMedicalFacility } from "@/lib/features/management/action";
import { MedicalFacilityType } from "management";
import { formSchema } from "./schemas";

interface AddMedProps {
  token?: string;
  setOpened: (opened: boolean) => void;
}

const AddMed = ({ setOpened, token }: AddMedProps) => {
  const dispatch = useAppDispatch();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      address: "",
      phone: "",
      email: "",
      website: "https://www.health.gov.ly/",
      type: "other",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    dispatch(
      PostMedicalFacility({
        token,
        postreq: { ...values, type: values.type as MedicalFacilityType },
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
                  type="email"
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
            إضافة
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default AddMed;
