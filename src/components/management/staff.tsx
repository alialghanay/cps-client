"use client";
import { useSession } from "next-auth/react";
import CPSTable from "../ui/general-table/table";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { useEffect, useState } from "react";
import {
  GetStaffs,
  DeleteAdmin,
  DeleteReception,
  ToggleUserActive,
} from "@/lib/features/user/action";
import { Column } from "ui";
import { GetStaff } from "next-auth";
import DialogUi from "../ui/general-dialog/dialog";
import { closeDialog } from "@/lib/features/ui/slice";
import AddStaff from "./staff/add-staff";
import EditStaff from "./staff/edit-staff";
import WarningDialog from "../ui/general-dialog/warning-dialog";
import { Switch } from "../ui/switch";

const StaffUi = () => {
  const { data } = useSession();
  const { staffs } = useAppSelector((state) => state.user);
  const { search, isDialogOpen } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();
  const [page, setPage] = useState<number>();
  const [openEdit, setOpenEdit] = useState(false);
  const [staff, setStaff] = useState<GetStaff>();
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    const token = data?.user?.access;
    if (!token) return;
    dispatch(GetStaffs({ token, page, search }));
  }, [dispatch, data, search, page, isDialogOpen, openEdit]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const columns: Column<GetStaff>[] = [
    { header: "رقم", accessor: "id" },
    { header: "الاسم", accessor: "name" },
    { header: "الصفة", accessor: "role" },
    { header: "الحالة", accessor: "isActive" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-primary text-2xl font-bold my-4 lg:mr-12">
        سجل الموظفين:
      </h1>
      {staffs ? (
        <CPSTable
          columns={columns}
          data={staffs.results}
          pagination={{
            count: staffs.count,
            countPerPage: 5,
            page: page || 1,
            setPage: (page) => setPage(page),
          }}
          renderCell={(item, column) => {
            if (column === "isActive") {
              return (
                <div className="flex items-center justify-center gap-2">
                  <Switch
                    checked={item[column as keyof GetStaff] ? true : false}
                    onCheckedChange={(isActive) => {
                      dispatch(
                        ToggleUserActive({
                          token: data?.user.access,
                          toggle: {
                            id: item.id,
                            isActive: isActive,
                          },
                        })
                      ).then(() => {
                        dispatch(GetStaffs({ token: data?.user.access }));
                      });
                    }}
                    dir="ltr"
                  />
                  {item[column as keyof GetStaff] ? "فعال" : "غير فعال"}
                </div>
              );
            }
            if (column === "role") {
              return item[column as keyof GetStaff] === "Admin"
                ? "مدير"
                : "موظف";
            }
            return item[column as keyof GetStaff];
          }}
          events={{
            onEdit: (item) => {
              setStaff(item);
              setOpenEdit(true);
            },
            onDelete: (item) => {
              setStaff(item);
              setOpenDelete(true);
            },
          }}
        />
      ) : (
        <CPSTable columns={columns} data={[]} />
      )}
      <DialogUi
        title="إضافة موظف"
        description="يمكنك إضافة موظف جديد من هنا"
        open={isDialogOpen}
        onOpenChange={(isOpen) => dispatch(closeDialog())}
      >
        <AddStaff
          token={data?.user.access}
          setOpened={(opened) => dispatch(closeDialog())}
        />
      </DialogUi>
      {staff && (
        <DialogUi
          title="تعديل موظف"
          description="يمكنك تعديل بيانات الموظف من هنا"
          open={openEdit}
          onOpenChange={(isOpen) => setOpenEdit(isOpen)}
        >
          <EditStaff
            staff={staff}
            setOpened={(opened) => setOpenEdit(opened)}
            token={data?.user.access}
          />
        </DialogUi>
      )}
      <WarningDialog
        open={openDelete}
        onOpenChange={setOpenDelete}
        processDescription={"حذف الموظف" + " " + staff?.name}
        item={staff}
        onSubmit={(item) => {
          if (item.role === "Admin") {
            dispatch(
              DeleteAdmin({ token: data?.user.access, id: item.id })
            ).then(() => dispatch(GetStaffs({ token: data?.user.access })));
          } else {
            dispatch(
              DeleteReception({ token: data?.user.access, id: item.id })
            ).then(() => dispatch(GetStaffs({ token: data?.user.access })));
          }
        }}
      />
    </div>
  );
};

export default StaffUi;
