"use client";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import CPSTable from "../ui/general-table/table";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Column } from "ui";
import { GetFileDiagnoses as IGetFileDiagnoses } from "file";
import { GetFileDiagnoses } from "@/lib/features/file/action";
import fileStatus from "@/lib/jsons/file-status.json";

const DiagnosisUi = () => {
  const { data } = useSession();
  const { diagnosesFiles } = useAppSelector((state) => state.file);
  const { isDialogOpen, search } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();
  const [page, setPage] = useState<number>();

  useEffect(() => {
    const token = data?.user?.access;
    if (!token) return;
    dispatch(GetFileDiagnoses({ token }));
  }, [dispatch, data, search, page, isDialogOpen]);

  interface IColumn extends IGetFileDiagnoses {
    birthDate?: string;
    sampleDetails?: string;
    approval?: boolean;
  }

  const columns: Column<IColumn>[] = [
    { header: "رقم الملف", accessor: "fileNo" },
    { header: "اسم المريض", accessor: "patient" },
    { header: "تاريخ الميلاد", accessor: "birthDate" }, // New Column
    { header: "المرفق الطبي", accessor: "clinicData" },
    { header: "عدد العينات", accessor: "sample" },
    { header: "تفاصيل العينات", accessor: "sampleDetails" }, // New Column
    { header: "الحالة", accessor: "status" },
    { header: "الموافقة", accessor: "approval" },
  ];

  type IGetFileDiagnosesKeys = keyof IColumn;
  return (
    <div className="flex flex-col gap-4 mt-8">
      <h1 className="text-primary text-2xl font-bold my-4 lg:mr-12">
        جدول المرضي :
      </h1>
      {diagnosesFiles ? (
        <CPSTable
          columns={columns}
          data={diagnosesFiles.results}
          pagination={{
            count: diagnosesFiles.count,
            countPerPage: 5,
            page: page || 1,
            setPage: (page) => {
              setPage(page);
            },
          }}
          renderCell={(item, column) => {
            switch (column as IGetFileDiagnosesKeys) {
              case "fileNo":
                return item.fileNo;
              case "patient":
                return item.patient?.fullNameInArabic || item.patient?.name;
              case "birthDate":
                return item.patient?.birthDate || "N/A";
              case "clinicData":
                return item.clinicData.medicalFacilityName || "N/A";
              case "sample":
                return item.sample.length.toString();
              case "sampleDetails":
                return (
                  <div className="">
                    {item.sample.map((sample, index) => (
                      <span key={index}>
                        {sample.sampleType} - {sample.sampleDate}
                        <br />
                      </span>
                    ))}
                  </div>
                );
              case "status":
                return fileStatus.map((status) =>
                  status.value === item.status ? status.label : ""
                );
              case "approval":
                return item.diagnosis.isApproved ? "موافق" : "غير موافق";
              default:
                return;
            }
          }}
          events={{
            onEdit(item) {
              // setEditData(item);
              // setEditOpen(true);
            },
          }}
        />
      ) : (
        <CPSTable columns={columns} data={[]} />
      )}
    </div>
  );
};

export default DiagnosisUi;
