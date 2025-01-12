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
import { ArrowLeftIcon, PlusIcon, Trash } from "lucide-react";
import formSchema from "./schema";
import { PutFileReception } from "@/lib/features/file/action";
import { PutFileReception as IPutFileReception, SampleType } from "file";
import nameSpliter from "@/hooks/name-spliter";
import { useParams, useRouter } from "next/navigation";

const EditFile = () => {
  const dispatch = useAppDispatch();
  const { data } = useSession();
  const { id } = useParams();
  const { Error, isLoading, receptionFile } = useAppSelector(
    (state) => state.file
  );
  const [sampleCount, setSampleCount] = useState(1);
  const router = useRouter();
  useEffect(() => {
    const token = data?.user.access;
    if (!token) return;
    dispatch(GetNationality({ token }));
    dispatch(GetCity({ token }));
    dispatch(GetMedicalFacilitiesNames({ token }));
    dispatch(GetDepartmentNames({ token }));
  }, [dispatch, data, id]);

  useEffect(() => {
    setSampleCount(receptionFile?.sample.length ?? 1);
    console.log(receptionFile);
  }, [receptionFile]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const { firstName, middleName, lastName } = nameSpliter(
      values.patient.fullNameInEnglish ?? values.patient.fullNameInArabic
    );
    const postreq: IPutFileReception = {
      id: receptionFile?.id ?? 0,
      clinicData: {
        ...values.clinicData,
        id: receptionFile?.clinicData.id ?? 0,
      },
      patient: {
        ...values.patient,
        firstName,
        middleName,
        lastName,
        id: receptionFile?.patient.id ?? 0,
      },
      sample: [
        ...values.samples.map((sample, i) => ({
          ...sample,
          sampleType: sample.sampleType as SampleType,
          image: null,
          id: receptionFile?.sample[i]?.id ?? 0,
        })),
      ],
    };
    dispatch(PutFileReception({ postreq, token: data?.user.access })).then(
      (res) => {
        if (res.meta.requestStatus === "fulfilled") {
          router.back();
        }
      }
    );
  };

  const methods = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patient: {
        fullNameInArabic: receptionFile?.patient.fullNameInArabic ?? "",
        fullNameInEnglish: receptionFile?.patient.name ?? "",
        birthDate: receptionFile?.patient.birthDate ?? "",
        motherName: receptionFile?.patient.motherName ?? "",
        address: receptionFile?.patient.address ?? "",
        phoneNumber: receptionFile?.patient.phoneNumber ?? "",
        email: receptionFile?.patient.email ?? "",
        nationality: receptionFile?.patient.nationality ?? undefined,
        nationalId:
          receptionFile?.patient.nationality === 10
            ? receptionFile?.patient.username
            : "",
        passportNumber:
          receptionFile?.patient.nationality !== 10
            ? receptionFile?.patient.username
            : "",
        city: receptionFile?.patient.city ?? undefined,
        residence: receptionFile?.patient.residence ?? undefined,
        gender: receptionFile?.patient.gender ?? undefined,
      },
      clinicData: {
        hbvStatus: receptionFile?.clinicData.hbvStatus ?? false,
        hcvStatus: receptionFile?.clinicData.hcvStatus ?? false,
        hivStatus: receptionFile?.clinicData.hivStatus ?? false,
        doctor: receptionFile?.clinicData.doctor ?? "",
        histroy: receptionFile?.clinicData.histroy ?? "",
        medicalFacility: receptionFile?.clinicData.medicalFacility ?? undefined,
        department: receptionFile?.clinicData.department ?? undefined,
      },
      samples:
        receptionFile?.sample.map((sample) => ({
          sampleType: sample.sampleType,
          specimen: sample.specimen,
          sampleDate: sample.sampleDate,
          sampleSource: sample.sampleSource,
          image: null,
        })) ?? [],
    },
  });

  return (
    <FormProvider {...methods}>
      <div className="flex justify-between items-center p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-primary text-4xl font-bold">
            تعديل الملف {receptionFile?.fileNo}
          </h1>
          <p className="text-muted-foreground text-center text-sm">
            تعديل بيانات الملف
          </p>
        </div>
        <Button
          onClick={() => router.back()}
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
          <Button onClick={methods.handleSubmit(onSubmit)} variant="secondary">
            تعديل
          </Button>
        </div>
      </div>
    </FormProvider>
  );
};

export default EditFile;
