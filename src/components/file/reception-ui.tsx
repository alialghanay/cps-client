"use client";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import CPSTable from "../ui/general-table/table";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Column } from "ui";
import { GetFile as IGetFile } from "file";
import { GetFiles, GetFileById } from "@/lib/features/file/action";
import fileStatus from "@/lib/jsons/file-status.json";
import { useRouter } from "next/navigation";
import { clearPostReceptionResponse } from "@/lib/features/file/slice";
import DialogUi from "../ui/general-dialog/dialog";
import AssignFile from "./reception/assign-file";
const allowedUserTypes = ["admin", "specialist", "consultant", "reception"];

const ReceptionUi = () => {
  const { data } = useSession();
  const { files, file } = useAppSelector((state) => state.file);
  const { isDialogOpen, search } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();
  const [page, setPage] = useState<number>();
  const router = useRouter();
  const [assignFile, setAssignFile] = useState<boolean>(false);
  useEffect(() => {
    const token = data?.user?.access;
    console.log(data?.user.userType);
    if (data?.user.userType && !allowedUserTypes.includes(data.user.userType)) {
      router.push("/");
    }
    if (!token) return;
    dispatch(GetFiles({ token, search, page })).then(() => {
      dispatch(clearPostReceptionResponse());
    });
  }, [dispatch, data, search, page, isDialogOpen, assignFile]);

  interface IColumn extends IGetFile {
    birthDate?: string;
    sampleDetails?: string;
  }

  const columns: Column<IColumn>[] = [
    { header: "رقم الملف", accessor: "fileNo" },
    { header: "اسم المريض", accessor: "patient" },
    { header: "تاريخ الميلاد", accessor: "birthDate" }, // New Column
    { header: "المرفق الطبي", accessor: "clinicData" },
    { header: "عدد العينات", accessor: "sample" },
    { header: "تفاصيل العينات", accessor: "sampleDetails" }, // New Column
    { header: "الحالة", accessor: "status" },
  ];

  type IGetFileReceptioKeys = keyof IColumn;
  useEffect(() => {
    if (isDialogOpen) {
      router.push("/reception/add/");
    }
  }, [isDialogOpen, router]);
  return (
    <div className="flex flex-col gap-4 mt-8">
      <h1 className="text-primary text-2xl font-bold my-4 lg:mr-12">
        جدول المرضي :
      </h1>
      {files ? (
        <CPSTable
          columns={columns}
          data={files.results}
          pagination={{
            count: files.count,
            countPerPage: 5,
            page: page || 1,
            setPage: (page) => {
              setPage(page);
            },
          }}
          renderCell={(item, column) => {
            switch (column as IGetFileReceptioKeys) {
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
              default:
                return;
            }
          }}
          events={{
            onEdit(item) {
              dispatch(
                GetFileById({ token: data?.user.access, id: item.id })
              ).then((res) => {
                res.meta.requestStatus === "fulfilled" &&
                  router.push(`/reception/edit/${item.id}`);
              });
            },
            onView(item) {
              dispatch(
                GetFileById({ token: data?.user.access, id: item.id })
              ).then(() => {
                setAssignFile(true);
              });
            },
          }}
        />
      ) : (
        <CPSTable columns={columns} data={[]} />
      )}
      {file && (
        <DialogUi
          title={`رقم الملف: ${file.fileNo}`}
          description={`تم انشائه بواسطة: ${file.createdBy.username} في
        ${new Date(file.createdAt).toLocaleDateString()}`}
          open={assignFile}
          onOpenChange={setAssignFile}
        >
          <AssignFile
            token={data?.user.access}
            setOpened={setAssignFile}
            file={file}
            userTypes={data?.user.userType}
          />
        </DialogUi>
      )}
    </div>
  );
};

export default ReceptionUi;
