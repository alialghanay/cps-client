"use client";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import CalaculateAge from "@/lib/utils/calaculate-age";
import { GetFile } from "file";
import { userType } from "next-auth";
import { assignFileSchema } from "./schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import ComboBox from "@/components/ui/combobox";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { GetDataEntryList, GetShoList } from "@/lib/features/user/action";
import { AssignFile as AssignFileAction } from "@/lib/features/file/action";
const allowedUserTypes = ["admin", "specialist", "consultant"];
interface IAssignFileProps {
  token?: string;
  userTypes?: userType;
  setOpened: (opened: boolean) => void;
  file: GetFile;
}
const AssignFile = ({
  token,
  setOpened,
  file,
  userTypes,
}: IAssignFileProps) => {
  const dispatch = useAppDispatch();
  const { dataEntryList, shoList } = useAppSelector((state) => state.user);
  const age = CalaculateAge(file.patient.birthDate);
  const form = useForm<z.infer<typeof assignFileSchema>>({
    resolver: zodResolver(assignFileSchema),
    defaultValues: {
      id: file.id,
      dataEntryId: file.assignedDataEntry?.id ?? undefined,
      shoId: file.assignedSho?.id ?? undefined,
    },
  });
  useEffect(() => {
    if (!token) return;
    if (allowedUserTypes.includes(userTypes as string)) {
      dispatch(GetDataEntryList({ token }));
      dispatch(GetShoList({ token }));
    }
  }, [dispatch, token, userTypes]);
  const onAssign = (data: z.infer<typeof assignFileSchema>) => {
    dispatch(AssignFileAction({ token, body: data })).then((res) =>
      res.meta.requestStatus === "fulfilled" ? setOpened(false) : null
    );
  };
  return (
    <div className="flex flex-col gap-4">
      <h1>بيانات المريض:</h1>
      <div className="flex flex-col gap-2">
        <p>اسم المريض: {file.patient.fullNameInArabic ?? file.patient.name}.</p>
        <p>العمر: {age}.</p>
        <p>الجنس: {file.patient.gender}.</p>
      </div>
      <h1>البيانات الساريرية:</h1>
      <div className="flex flex-col items-center justify-center gap-2">
        <p dir="ltr" className="text-center">
          {file.clinicData.histroy}
        </p>
      </div>
      <div>
        <h1>العينات:</h1>
        <p>عدد العينات: {file.sample.length}.</p>
        {file.sample.map((sample, index) => (
          <span dir="ltr" key={index}>
            {sample.sampleType} - {sample.sampleDate}.
            <br />
          </span>
        ))}
      </div>
      {dataEntryList.length > 0 && shoList.length > 0 && (
        <Form {...form}>
          <form className="my-2 space-y-8">
            <FormField
              control={form.control}
              name="dataEntryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>موظف الادخل:</FormLabel>
                  <FormControl>
                    <ComboBox
                      data={dataEntryList.map((item) => ({
                        label: item.name,
                        value: item.id.toString(),
                      }))}
                      value={field.value?.toString() ?? ""}
                      onChange={(t) => field.onChange(parseInt(t))}
                      placeholder="اختر موظف الادخل"
                      name="موظف الادخل"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="shoId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الطبيب:</FormLabel>
                  <FormControl>
                    <ComboBox
                      data={shoList.map((item) => ({
                        label: item.name,
                        value: item.id.toString(),
                      }))}
                      value={field.value?.toString() ?? ""}
                      onChange={(t) => field.onChange(parseInt(t))}
                      placeholder="اختر الطبيب"
                      name="الطبيب"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end items-center mx-4">
              <Button onClick={form.handleSubmit(onAssign)} variant="secondary">
                تعيين
              </Button>
            </div>
          </form>
        </Form>
      )}
    </div>
  );
};

export default AssignFile;
