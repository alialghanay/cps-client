"use client";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import CPSTable from "../ui/general-table/table";
import { useEffect, useState } from "react";
import { DeleteDoctor, GetDoctors } from "@/lib/features/user/action";
import { useSession } from "next-auth/react";
import { Column } from "ui";
import { GetDoctor } from "next-auth";
import DialogUi from "../ui/general-dialog/dialog";
import { closeDialog } from "@/lib/features/ui/slice";
import AddDoctor from "./doctors/add-doctors";
import EditDoctor from "./doctors/edit-doctors";
import doctorRoles from "@/lib/jsons/doctors-roles.json";

const DoctorsUi = () => {
  const { data } = useSession();
  const { doctors } = useAppSelector((state) => state.user);
  const { search, isDialogOpen } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();
  const [page, setPage] = useState<number>();
  const [editOpen, setEditOpen] = useState<boolean>(false);
  const [editData, setEditData] = useState<GetDoctor>();
  useEffect(() => {
    const token = data?.user?.access;
    if (!token) return;
    dispatch(GetDoctors({ token, page, search }));
  }, [dispatch, data, search, page, isDialogOpen, editOpen]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const columns: Column<GetDoctor>[] = [
    { header: "رقم", accessor: "id" },
    { header: "الاسم", accessor: "name" },
    { header: "التخصص", accessor: "role" },
    { header: "الحالة", accessor: "isActive" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-primary text-2xl font-bold my-4 lg:mr-12">
        سجل الأطباء :
      </h1>
      {doctors ? (
        <CPSTable
          columns={columns}
          data={doctors.results}
          pagination={{
            count: doctors.count,
            countPerPage: 5,
            page: page || 1,
            setPage: (page) => console.log(page),
          }}
          renderCell={(item, column) => {
            if (column === "isActive") {
              return item[column as keyof GetDoctor] ? "فعال" : "غير فعال";
            }
            if (column === "role") {
              return doctorRoles.find(
                (role) => role.value === item[column as keyof GetDoctor]
              )?.label;
            }
            return item[column as keyof GetDoctor];
          }}
          events={{
            onEdit: (item) => {
              setEditData(item);
              setEditOpen(true);
            },
            onDelete: (item) =>
              dispatch(
                DeleteDoctor({ token: data?.user.access, id: item.id })
              ).then(() => {
                dispatch(
                  GetDoctors({ token: data?.user.access, page, search })
                );
              }),
          }}
        />
      ) : (
        <CPSTable columns={columns} data={[]} />
      )}
      <DialogUi
        open={isDialogOpen}
        onOpenChange={() => dispatch(closeDialog())}
        title="إضافة طبيب جديد"
        description="يمكنك اضافة طبيب جديد من هنا"
      >
        <AddDoctor
          setOpened={() => dispatch(closeDialog())}
          token={data?.user.access}
        />
      </DialogUi>
      {editData && (
        <DialogUi
          open={editOpen}
          onOpenChange={() => setEditOpen(false)}
          title="تعديل بيانات الطبيب"
          description="يمكنك تعديل بيانات الطبيب من هنا"
        >
          <EditDoctor
            setOpened={() => setEditOpen(false)}
            token={data?.user.access}
            doctor={editData}
          />
        </DialogUi>
      )}
    </div>
  );
};

export default DoctorsUi;
