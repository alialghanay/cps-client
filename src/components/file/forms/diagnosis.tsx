"use client";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useFormContext } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useAppSelector } from "@/hooks/redux-hooks";
import ComboBox from "@/components/ui/combobox";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

const DiagnosisForm = () => {
  const { control } = useFormContext();
  const { tumors } = useAppSelector((state) => state.management);
  return (
    <form className="my-2 space-y-8 grid grid-cols-2 md:grid-cols-3 gap-4">
      <h1 className="text-primary text-2xl font-bold col-span-2 md:col-span-3">
        التشخيص:
      </h1>
      <FormField
        control={control}
        name="diagnosis.macroscopic"
        render={({ field }) => (
          <FormItem className="col-span-2 md:col-span-3">
            <FormLabel className="text-left">Gross examinitaion :</FormLabel>
            <FormControl>
              <Textarea dir="ltr" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="diagnosis.microscopic"
        render={({ field }) => (
          <FormItem className="col-span-2 md:col-span-3">
            <FormLabel className="text-left">Microscopically :</FormLabel>
            <FormControl>
              <Textarea dir="ltr" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="diagnosis.diagnosis"
        render={({ field }) => (
          <FormItem className="col-span-2 md:col-span-3">
            <FormLabel className="text-left">Diagnosis :</FormLabel>
            <FormControl>
              <Textarea dir="ltr" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="diagnosis.reserve"
        render={({ field }) => (
          <FormItem
            className="flex items-center justify-center gap-4 col-span-2 md:col-span-3"
            dir="ltr"
          >
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
                onBlur={field.onBlur}
                name={field.name}
                className="mt-2"
              />
            </FormControl>
            <FormLabel className="text-left text-lg">
              is reserve postive?
            </FormLabel>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="diagnosis.toummorType"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-left">Tumor Type :</FormLabel>
            <FormControl>
              <ComboBox
                data={tumors?.map((item) => ({
                  label: item.name,
                  value: item.id.toString(),
                }))}
                value={field.value?.toString() ?? ""}
                onChange={(t) => field.onChange(parseInt(t))}
                placeholder="اختر نوع الورم"
                name="نوع الورم"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </form>
  );
};

export default DiagnosisForm;
