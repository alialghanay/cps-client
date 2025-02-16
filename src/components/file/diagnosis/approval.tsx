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
import { approvalSchema } from "./schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppDispatch } from "@/hooks/redux-hooks";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { ApproveFile as ApproveFileAction } from "@/lib/features/file/action";
const allowedUserTypes = ["admin", "specialist", "consultant"];
interface IApproveFileProps {
  token?: string;
  userType?: userType;
  setOpened: (opened: boolean) => void;
  file: GetFile;
}
const ApproveFile = ({
  token,
  setOpened,
  file,
  userType,
}: IApproveFileProps) => {
  const dispatch = useAppDispatch();
  const age = CalaculateAge(file.patient.birthDate);
  const form = useForm<z.infer<typeof approvalSchema>>({
    resolver: zodResolver(approvalSchema),
    defaultValues: {
      id: file.id,
      isApproved: file.diagnosis?.isApproved ?? false,
    },
  });

  const onApprove = (data: z.infer<typeof approvalSchema>) => {
    dispatch(ApproveFileAction({ token, body: data })).then((res) =>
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
      {file.diagnosis && (
        <div dir="ltr" className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h1>Macroscopic:</h1>
            <p dir="ltr">{file.diagnosis.macroscopic}</p>
          </div>
          <div className="flex flex-col gap-2">
            <h1>Microscopic:</h1>
            <p dir="ltr">{file.diagnosis.microscopic}</p>
          </div>
          <div className="flex flex-col gap-2">
            <h1>Reserve:</h1>
            <p dir="ltr">{file.diagnosis.reserve ? "POSITVE" : "NIGITIVE"}</p>
          </div>
          <div className="flex flex-col gap-2">
            <h1>Dignosis :</h1>
            <p dir="ltr">{file.diagnosis.diagnosis}</p>
          </div>
        </div>
      )}
      {file.diagnosis && userType && allowedUserTypes.includes(userType) && (
        <Form {...form}>
          <form className="my-2 space-y-8" dir="ltr">
            <FormField
              control={form.control}
              name="isApproved"
              render={({ field }) => (
                <FormItem className="flex flex-col items-center justify-center gap-4">
                  <FormLabel dir="rtl">موافقة علي الملف:</FormLabel>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      name={field.name}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end items-center mx-4">
              <Button
                onClick={form.handleSubmit(onApprove)}
                variant="secondary"
              >
                تأكيد
              </Button>
            </div>
          </form>
        </Form>
      )}
    </div>
  );
};

export default ApproveFile;
