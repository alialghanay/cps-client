"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import PatientForm from "../forms/patient";
import { useEffect, useState } from "react";
import {
  GetCity,
  GetDepartmentNames,
  GetMedicalFacilitiesNames,
  GetNationality,
  GetTumor,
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
import { PutFile } from "@/lib/features/file/action";
import { GetSample, PutFile as IPutFile, SampleType } from "file";
import nameSpliter from "@/hooks/name-spliter";
import { useParams, useRouter } from "next/navigation";
import DiagnosisForm from "../forms/diagnosis";

const EditFile = () => {
  const dispatch = useAppDispatch();
  const { data } = useSession();
  const { id } = useParams();
  const { Error, isLoading, file } = useAppSelector((state) => state.file);
  const [sampleCount, setSampleCount] = useState(1);

  const router = useRouter();
  useEffect(() => {
    const token = data?.user.access;
    console.log(file);
    if (!token) return;
    dispatch(GetNationality({ token }));
    dispatch(GetCity({ token }));
    dispatch(GetMedicalFacilitiesNames({ token }));
    dispatch(GetDepartmentNames({ token }));
    dispatch(GetTumor({ token }));
  }, [dispatch, data, id]);

  useEffect(() => {
    setSampleCount(file?.sample.length ?? 1);
  }, [file]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const { firstName, middleName, lastName } = nameSpliter(
      values.patient.fullNameInEnglish ?? values.patient.fullNameInArabic
    );
    const samples = values.samples.filter((_, i) => i < sampleCount);
    const body: IPutFile = {
      id: file?.id ?? 0,
      clinicData: {
        ...values.clinicData,
        id: file?.clinicData.id ?? 0,
      },
      patient: {
        ...values.patient,
        firstName,
        middleName,
        lastName,
        id: file?.patient.id ?? 0,
      },
      sample: [
        ...samples.map((sample, i) => ({
          ...sample,
          sampleType: sample.sampleType as SampleType,
          image: null,
          id: file?.sample[i]?.id ?? 0,
        })),
      ],
      diagnosis: values.diagnosis
        ? {
            id: file?.diagnosis?.id ?? undefined,
            ...values.diagnosis,
            isApproved: false,
          }
        : undefined,
    };
    dispatch(PutFile({ body, token: data?.user.access })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        router.back();
      }
    });
  };

  const methods = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patient: {
        fullNameInArabic: file?.patient.fullNameInArabic ?? "",
        fullNameInEnglish: file?.patient.name ?? "",
        birthDate: file?.patient.birthDate ?? "",
        motherName: file?.patient.motherName ?? "",
        address: file?.patient.address ?? "",
        phoneNumber: file?.patient.phoneNumber ?? "",
        email: file?.patient.email ?? "",
        nationality: file?.patient.nationality ?? undefined,
        nationalId:
          file?.patient.nationality === 10
            ? file?.patient.idOrPassport
            : undefined,
        passportNumber:
          file?.patient.nationality !== 10
            ? file?.patient.idOrPassport
            : undefined,
        city: file?.patient.city ?? undefined,
        residence: file?.patient.residence ?? undefined,
        gender: file?.patient.gender ?? undefined,
      },
      clinicData: {
        hbvStatus: file?.clinicData.hbvStatus ?? false,
        hcvStatus: file?.clinicData.hcvStatus ?? false,
        hivStatus: file?.clinicData.hivStatus ?? false,
        doctor: file?.clinicData.doctor ?? "",
        histroy: file?.clinicData.histroy ?? "",
        medicalFacility: file?.clinicData.medicalFacility ?? undefined,
        department: file?.clinicData.department ?? undefined,
      },
      samples: file?.sample.map((sample) => ({
        id: sample.id ?? undefined,
        sampleType: sample.sampleType,
        specimen: sample.specimen,
        sampleDate: sample.sampleDate,
        sampleSource: sample.sampleSource,
        image: null,
      })) ?? [
        {
          id: undefined,
          sampleType: "",
          specimen: "",
          sampleDate: new Date().toISOString().split("T")[0],
          sampleSource: undefined,
        },
      ],
      diagnosis: {
        macroscopic: file?.diagnosis?.macroscopic ?? "",
        microscopic: file?.diagnosis?.microscopic ?? "",
        diagnosis: file?.diagnosis?.diagnosis ?? "",
        reserve: file?.diagnosis?.reserve ?? false,
        tumorType: file?.diagnosis?.tumorType ?? undefined,
      },
    },
  });

  const handleSampleDelete = (sampleIndex: number) => {
    if (sampleCount > 1) {
      setSampleCount(sampleCount - 1);
      methods.setValue(
        "samples",
        methods.getValues("samples").filter((_, i) => i !== sampleIndex)
      );
    }
  };

  const hanldeAddSample = () => {
    setSampleCount(sampleCount + 1);
  };

  return (
    <FormProvider {...methods}>
      <div className="flex justify-between items-center p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-primary text-4xl font-bold">
            تعديل الملف {file?.fileNo}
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
              onClick={() => hanldeAddSample()}
            >
              <PlusIcon size={24} />
            </Button>
            <Button
              className="mb-4"
              variant="destructive"
              size={"icon"}
              onClick={() => handleSampleDelete(sampleCount - 1)}
              disabled={sampleCount === 1}
            >
              <Trash size={24} />
            </Button>
          </div>
        </div>
        {Array.from({ length: sampleCount }).map((_, i) => (
          <SampleForm key={i} sampleIndex={i} token={data?.user.access} />
        ))}
        <DiagnosisForm />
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
