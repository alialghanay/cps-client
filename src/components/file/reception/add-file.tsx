"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import PatientForm from "../forms/patient";
import { useEffect, useState } from "react";
import {
  GetCity,
  GetDepartmentNames,
  GetMedicalFacilitiesNames,
  GetNationality,
} from "@/lib/features/management/action";
import { useSession } from "next-auth/react";
import ClinicDataForm from "../forms/clinic-data";
import SampleForm from "../forms/sample";
import { Button } from "@/components/ui/button";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeftIcon, PlusIcon, Printer, Trash } from "lucide-react";
import formSchema from "./schema";
import { PostFileReception } from "@/lib/features/file/action";
import { PostFileReception as IPostFileReception, SampleType } from "file";
import nameSpliter from "@/hooks/name-spliter";
import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import Receipt from "./receipt";
import { useRouter } from "next/navigation";
import { closeDialog } from "@/lib/features/ui/slice";

const AddFile = () => {
  const dispatch = useAppDispatch();
  const { data } = useSession();
  const [sampleCount, setSampleCount] = useState(1);
  const { postReceptionResponse } = useAppSelector((state) => state.file);
  const { isDialogOpen } = useAppSelector((state) => state.ui);
  const router = useRouter();
  const methods = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patient: {
        fullNameInArabic: "",
        fullNameInEnglish: "",
        birthDate: "",
        motherName: "",
        address: "",
        phoneNumber: "",
        email: "",
        nationalId: "",
        passportNumber: "",
      },
      clinicData: {
        hbvStatus: false,
        hcvStatus: false,
        hivStatus: false,
        doctor: "",
      },
      samples: [],
    },
  });

  useEffect(() => {
    const token = data?.user.access;
    if (!token) return;
    dispatch(GetNationality({ token }));
    dispatch(GetCity({ token }));
    dispatch(GetMedicalFacilitiesNames({ token }));
    dispatch(GetDepartmentNames({ token }));
  }, [dispatch, data]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const { firstName, middleName, lastName } = nameSpliter(
      values.patient.fullNameInEnglish ?? values.patient.fullNameInArabic
    );
    const postreq: IPostFileReception = {
      clinicData: values.clinicData,
      patient: {
        ...values.patient,
        firstName,
        middleName,
        lastName,
      },
      sample: [
        ...values.samples.map((sample) => ({
          ...sample,
          sampleType: sample.sampleType as SampleType,
          image: null,
        })),
      ],
    };
    dispatch(PostFileReception({ postreq, token: data?.user.access }));
  };
  useEffect(() => {
    if (!isDialogOpen) {
      router.back();
    }
  }, [isDialogOpen, router]);
  return (
    <FormProvider {...methods}>
      <div className="flex justify-between items-center p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-primary text-4xl font-bold">إضافة ملف جديد</h1>
          <p className="text-muted-foreground text-center text-sm">
            يرجى إدخال بيانات المريض والعينات
          </p>
        </div>
        <Button
          onClick={() => dispatch(closeDialog())}
          variant="default"
          size="icon"
          className="rounded-full shadow-lg"
        >
          <ArrowLeftIcon size={24} />
        </Button>
      </div>
      <div className="m-6 flex flex-col gap-4 overflow-y-auto">
        <PatientForm />
        <ClinicDataForm />
        <div className="w-full">
          <h1 className="text-primary text-2xl font-bold ">بيانات العينة:</h1>
          <p className="flex justify-center items-center mb-4 text-muted-foreground text-center text-sm">
            عدد العينات: ({sampleCount})
          </p>
          <div className="flex justify-center items-center gap-4">
            <Button
              className="mb-4"
              variant="secondary"
              size={"icon"}
              onClick={() => setSampleCount(sampleCount + 1)}
            >
              <PlusIcon size={24} />
            </Button>
            <Button
              className="mb-4"
              variant="destructive"
              size={"icon"}
              onClick={() => sampleCount > 1 && setSampleCount(sampleCount - 1)}
              disabled={sampleCount === 1}
            >
              <Trash size={24} />
            </Button>
          </div>
        </div>
        {Array.from({ length: sampleCount }).map((_, i) => (
          <SampleForm key={i} sampleIndex={i} token={data?.user.access} />
        ))}
        <div className="flex justify-end items-center">
          {postReceptionResponse ? (
            <PDFDownloadLink
              document={<Receipt data={postReceptionResponse} />}
              fileName="report.pdf"
            >
              <Button
                size="icon"
                variant="secondary"
                onClick={() => {
                  dispatch(closeDialog());
                }}
              >
                <Printer size={24} />
              </Button>
            </PDFDownloadLink>
          ) : (
            <Button
              onClick={methods.handleSubmit(onSubmit)}
              variant="secondary"
            >
              إضافة
            </Button>
          )}
        </div>
      </div>
    </FormProvider>
  );
};

export default AddFile;
