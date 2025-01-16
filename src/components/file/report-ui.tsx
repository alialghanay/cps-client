"use client";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import CPSTable from "../ui/general-table/table";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Column } from "ui";
import { GetFile as IGetFile } from "file";
import { GetReports, GetGeneratePdf } from "@/lib/features/file/action";
import fileStatus from "@/lib/jsons/file-status.json";
import {
  clearPostReceptionResponse,
  clearReport,
} from "@/lib/features/file/slice";
import DialogUi from "../ui/general-dialog/dialog";
import { Button } from "../ui/button";
import Link from "next/link";

const ReportUi = () => {
  const { data } = useSession();
  const { files, reportResponse } = useAppSelector((state) => state.file); // Use `reportUrl` here
  const { search } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();
  const [page, setPage] = useState<number>();
  const [reportDialogOpen, setReportDialogOpen] = useState<boolean>(false);

  useEffect(() => {
    const token = data?.user?.access;
    if (!token) return;
    dispatch(GetReports({ token, search, page })).then(() => {
      dispatch(clearPostReceptionResponse());
    });
  }, [dispatch, data, search, page]);

  useEffect(() => {
    if (reportResponse) {
      setReportDialogOpen(true);
    }
  }, [reportResponse]);

  interface IColumn extends IGetFile {
    birthDate?: string;
    sampleDetails?: string;
  }

  const columns: Column<IColumn>[] = [
    { header: "رقم الملف", accessor: "fileNo" },
    { header: "اسم المريض", accessor: "patient" },
    { header: "تاريخ الميلاد", accessor: "birthDate" },
    { header: "المرفق الطبي", accessor: "clinicData" },
    { header: "عدد العينات", accessor: "sample" },
    { header: "تفاصيل العينات", accessor: "sampleDetails" },
    { header: "الحالة", accessor: "status" },
  ];

  const handleDownloadReport = (reportResponse: string) => {
    const a = document.createElement("a");
    a.href = reportResponse;
    a.download = `medical_report_${Date.now()}.pdf`;
    a.click();
    URL.revokeObjectURL(reportResponse); // Revoke the Blob URL to free memory
    dispatch(clearReport());
  };

  return (
    <div className="flex flex-col gap-4 mt-8">
      <h1 className="text-primary text-2xl font-bold my-4 lg:mr-12">
        سجل التقارير الطبية :
      </h1>
      {files ? (
        <CPSTable
          columns={columns}
          data={files.results}
          pagination={{
            count: files.count,
            countPerPage: 5,
            page: page || 1,
            setPage,
          }}
          renderCell={(item, column) => {
            switch (column as keyof IColumn) {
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
                  <div>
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
              default:
                return null;
            }
          }}
          events={{
            onView(item) {
              dispatch(
                GetGeneratePdf({ token: data?.user.access, id: item.id })
              );
            },
          }}
        />
      ) : (
        <CPSTable columns={columns} data={[]} />
      )}

      {reportResponse && (
        <DialogUi
          open={reportDialogOpen}
          onOpenChange={(open) => {
            if (!open) {
              dispatch(clearReport()); // Clear the report URL when the dialog closes
            }
            setReportDialogOpen(open);
          }}
          title="هل تريد عرض ام تحميل التقرير الطبي؟"
        >
          <div className="flex justify-between items-center mx-4">
            <Button variant="default" asChild>
              <Link href={reportResponse} target="_blank">
                عرض
              </Link>
            </Button>
            <Button
              variant="secondary"
              onClick={() => handleDownloadReport(reportResponse)}
            >
              تحميل
            </Button>
          </div>
        </DialogUi>
      )}
    </div>
  );
};

export default ReportUi;
