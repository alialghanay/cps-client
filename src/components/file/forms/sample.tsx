"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useFormContext } from "react-hook-form";
import ComboBox from "@/components/ui/combobox";
import { Input } from "@/components/ui/input";
import sampleTypes from "@/lib/jsons/sample-types.json";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import {
  GetCytologyNames,
  GetSubOrgansNames,
} from "@/lib/features/management/action";
import { Textarea } from "@/components/ui/textarea";

interface SampleProps {
  sampleIndex: number;
  token?: string;
}

const SampleForm = ({ sampleIndex, token }: SampleProps) => {
  const { control, getValues, watch } = useFormContext();
  const dispatch = useAppDispatch();
  const { sampleSource } = useAppSelector((state) => state.management);
  const [sampleType, setSampleType] = useState<string | undefined>(undefined);
  useEffect(() => {
    if (!token) return;
    if (sampleType === "cytology") {
      dispatch(
        GetCytologyNames({
          token: token,
        })
      );
    } else {
      dispatch(
        GetSubOrgansNames({
          token: token,
        })
      );
    }
  }, [token, sampleIndex, dispatch, sampleType]);

  useEffect(() => {
    const subscription = watch((value) => {
      const sample = value.samples?.[sampleIndex];
      if (sample?.sampleType) {
        setSampleType(sample.sampleType);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, sampleIndex]);

  return (
    <form className="my-2 space-y-8 grid grid-cols-2 md:grid-cols-3 gap-4">
      <h1 className="text-primary text-2xl font-bold col-span-2 md:col-span-3">
        {sampleIndex + 1}.
      </h1>
      <FormField
        control={control}
        name={`samples.${sampleIndex}.id`}
        render={({ field }) => (
          <FormItem hidden>
            <FormLabel>id</FormLabel>
            <FormControl>
              <Input {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name={`samples.${sampleIndex}.sampleType`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>نوع العينة</FormLabel>
            <FormControl>
              <ComboBox
                data={sampleTypes}
                value={field.value?.toString() ?? ""}
                onChange={field.onChange}
                name="نوع العينة"
                placeholder="اختر نوع العينة"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name={`samples.${sampleIndex}.sampleSource`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>مصدر العينة</FormLabel>
            <FormControl>
              <ComboBox
                data={sampleSource.map((item) => ({
                  label: item.name,
                  value: item.id.toString(),
                }))}
                value={field.value?.toString() ?? ""}
                onChange={(t) => field.onChange(parseInt(t))}
                name="مصدر العينة"
                placeholder="اختر مصدر العينة"
                disabled={!getValues(`samples.${sampleIndex}.sampleType`)}
                disabledText="يجب اختيار نوع العينة أولاً"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name={`samples.${sampleIndex}.sampleDate`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>تاريخ العينة</FormLabel>
            <FormControl>
              <Input
                {...field}
                value={
                  field.value ?? `${new Date().toISOString().split("T")[0]}`
                }
                type="date"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name={`samples.${sampleIndex}.specimen`}
        render={({ field }) => (
          <FormItem className="col-span-2 md:col-span-3">
            <FormLabel>وصف العينة (specimen):</FormLabel>
            <FormControl>
              <Textarea {...field} dir="ltr" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </form>
  );
};

export default SampleForm;
