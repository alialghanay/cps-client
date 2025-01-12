"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFormContext } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import genderList from "@/lib/jsons/gender.json";
import ComboBox from "@/components/ui/combobox";
import { useAppSelector } from "@/hooks/redux-hooks";

const PatientForm = () => {
  const { control, getValues } = useFormContext();
  const { nationalities, cities } = useAppSelector((state) => state.management);
  return (
    <form className="my-2 space-y-8 grid grid-cols-2 md:grid-cols-3 gap-4">
      <h1 className="text-primary text-2xl font-bold col-span-2 md:col-span-3">
        البيانات الشخصية:
      </h1>
      <FormField
        control={control}
        name="patient.fullNameInArabic"
        render={({ field }) => (
          <FormItem>
            <FormLabel>الاسم باللغة العربية</FormLabel>
            <FormControl>
              <Input className="bg-white text-black" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="patient.fullNameInEnglish"
        render={({ field }) => (
          <FormItem>
            <FormLabel>الاسم باللغة الانجليزية</FormLabel>
            <FormControl>
              <Input className="bg-white text-black" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="patient.motherName"
        render={({ field }) => (
          <FormItem>
            <FormLabel>اسم الام</FormLabel>
            <FormControl>
              <Input className="bg-white text-black" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="patient.birthDate"
        render={({ field }) => (
          <FormItem>
            <FormLabel>تاريخ الميلاد</FormLabel>
            <FormControl>
              <Input className="bg-white text-black" {...field} type="date" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="patient.gender"
        render={({ field }) => (
          <FormItem>
            <FormLabel>الجنس</FormLabel>
            <FormControl>
              <Select
                onValueChange={(t) => field.onChange(t)}
                name={field.name}
                value={field.value}
                dir="rtl"
              >
                <SelectTrigger>
                  <SelectValue placeholder="ذكر او انثي" />
                </SelectTrigger>
                <SelectContent>
                  {genderList.map((type) => (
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
      <FormField
        control={control}
        name="patient.nationality"
        render={({ field }) => (
          <FormItem>
            <FormLabel>الجنسية</FormLabel>
            <FormControl>
              <ComboBox
                data={nationalities?.map((item) => ({
                  label: item.name,
                  value: item.id.toString(),
                }))}
                value={field.value?.toString() ?? ""}
                onChange={(t) => field.onChange(parseInt(t))}
                placeholder="اختر الجنسية"
                name="الجنسية"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name={
          getValues("patient.nationality") === 10
            ? "patient.nationalId"
            : "patient.passportNumber"
        }
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              {getValues("patient.nationality") === 10
                ? "الرقم الوطني"
                : "رقم الجواز السفر"}
            </FormLabel>
            <FormControl>
              <Input className="bg-white text-black" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="patient.city"
        render={({ field }) => (
          <FormItem>
            <FormLabel>المدينة</FormLabel>
            <FormControl>
              <ComboBox
                data={cities?.map((item) => ({
                  label: item.name,
                  value: item.id.toString(),
                }))}
                value={field.value?.toString() ?? ""}
                onChange={(t) => field.onChange(parseInt(t))}
                placeholder="اختر المدينة"
                name="المدينة"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="patient.residence"
        render={({ field }) => (
          <FormItem>
            <FormLabel>مكان الإقامة</FormLabel>
            <FormControl>
              <ComboBox
                data={cities?.map((item) => ({
                  label: item.name,
                  value: item.id.toString(),
                }))}
                value={field.value?.toString() ?? ""}
                onChange={(t) => field.onChange(parseInt(t))}
                placeholder="اختر مكان الإقامة"
                name="مكان الإقامة"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="patient.email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>البريد الإلكتروني</FormLabel>
            <FormControl>
              <Input className="bg-white text-black" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="patient.phoneNumber"
        render={({ field }) => (
          <FormItem>
            <FormLabel>رقم الهاتف</FormLabel>
            <FormControl>
              <Input type="tel" className="bg-white text-black" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="patient.address"
        render={({ field }) => (
          <FormItem>
            <FormLabel>العنوان</FormLabel>
            <FormControl>
              <Input className="bg-white text-black" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </form>
  );
};

export default PatientForm;
