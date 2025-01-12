"use client";
import { useSession } from "next-auth/react";
import CPSTable from "../ui/general-table/table";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { useEffect, useState } from "react";
import {
  DeleteMedicalFacility,
  GetMedicalFacilities,
} from "@/lib/features/management/action";
import { Column } from "ui";
import { GetMedicalFacility } from "management";
import medicalFacilityTpes from "@/lib/jsons/medical-facility-types.json";
import DialogUi from "../ui/general-dialog/dialog";
import { closeDialog } from "@/lib/features/ui/slice";
import AddMed from "./medical-facilities/add-medical-facilities";
import EditMed from "./medical-facilities/edit-medical-facilities copy";
import WarningDialog from "../ui/general-dialog/warning-dialog";
const MedicalFacilitiesUi = () => {
  const { data } = useSession();
  const { medcalFacilities } = useAppSelector((state) => state.management);
  const { search, isDialogOpen } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();
  const [page, setPage] = useState<number>();
  const [editOpen, setEditOpen] = useState<boolean>(false);
  const [editData, setEditData] = useState<GetMedicalFacility>();
  const [openDelete, setOpenDelete] = useState(false);
  useEffect(() => {
    const token = data?.user?.access;
    if (!token) return;
    dispatch(GetMedicalFacilities({ token, search, page }));
  }, [dispatch, data, search, page, isDialogOpen, editOpen]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const columns: Column<GetMedicalFacility>[] = [
    { header: "رقم", accessor: "id" },
    { header: "الاسم", accessor: "name" },
    { header: "نوع المرفق الطبي", accessor: "type" },
  ];
  return (
    <div className="flex flex-col gap-4 mt-8">
      <h1 className="text-primary text-2xl font-bold my-4 lg:mr-12">
        سجل العيادات والمستشفيات:
      </h1>
      {medcalFacilities ? (
        <CPSTable
          columns={columns}
          data={medcalFacilities.results}
          pagination={{
            count: medcalFacilities.count,
            countPerPage: 5,
            page: page || 1,
            setPage: (page) => {
              setPage(page);
            },
          }}
          renderCell={(item, column) => {
            if (column === "type") {
              return medicalFacilityTpes.find(
                (type) =>
                  type.value === item[column as keyof GetMedicalFacility]
              )?.label;
            }
            return item[column as keyof GetMedicalFacility];
          }}
          events={{
            onDelete(item) {
              setEditData(item);
              setOpenDelete(true);
            },
            onEdit(item) {
              setEditData(item);
              setEditOpen(true);
            },
          }}
        />
      ) : (
        <CPSTable columns={columns} data={[]} />
      )}
      <DialogUi
        open={isDialogOpen}
        onOpenChange={(isOpen) => dispatch(closeDialog())}
        title="اضافة مرفق طبي"
        description="يمكنك اضافة مرفق طبي جديد من هنا"
      >
        <AddMed
          token={data?.user.access}
          setOpened={(isOpen) => dispatch(closeDialog())}
        />
      </DialogUi>
      {editData && (
        <DialogUi
          open={editOpen}
          onOpenChange={setEditOpen}
          title="تعديل مرفق طبي"
          description="يمكنك تعديل بيانات المرفق الطبي من هنا"
        >
          <EditMed
            token={data?.user.access}
            setOpened={setEditOpen}
            medcalFacilities={editData}
          />
        </DialogUi>
      )}
      <WarningDialog
        open={openDelete}
        onOpenChange={setOpenDelete}
        processDescription={"حذف المرفق الطبي" + " " + editData?.name}
        item={editData}
        onSubmit={(item) => {
          dispatch(
            DeleteMedicalFacility({ token: data?.user.access, id: item.id })
          ).then(() => {
            dispatch(GetMedicalFacilities({ token: data?.user.access }));
          });
        }}
      />
    </div>
  );
};

export default MedicalFacilitiesUi;
