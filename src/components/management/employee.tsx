"use client";
import { useSession } from "next-auth/react";
import CPSTable from "../ui/general-table/table";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { useEffect, useState } from "react";
import {
  GetEmployees,
  DeleteEmployee,
  ToggleUserActive,
} from "@/lib/features/user/action";
import { Column } from "ui";
import { GetEmployee } from "next-auth";
import DialogUi from "../ui/general-dialog/dialog";
import { closeDialog } from "@/lib/features/ui/slice";
import AddEmployee from "./employee/add";
import EditEmployee from "./employee/edit";
import WarningDialog from "../ui/general-dialog/warning-dialog";
import { Switch } from "../ui/switch";
import employeeRoles from "@/lib/jsons/employee-roles.json";

const EmployeeUi = () => {
  const { data } = useSession();
  const { employees } = useAppSelector((state) => state.user);
  const { search, isDialogOpen } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();
  const [page, setPage] = useState<number>();
  const [openEdit, setOpenEdit] = useState(false);
  const [employee, setEmployee] = useState<GetEmployee>();
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    const token = data?.user?.access;
    if (!token) return;
    dispatch(GetEmployees({ token, page, search }));
  }, [dispatch, data, search, page, isDialogOpen, openEdit]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const columns: Column<GetEmployee>[] = [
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
      {employees ? (
        <CPSTable
          columns={columns}
          data={employees.results}
          pagination={{
            count: employees.count,
            countPerPage: 5,
            page: page || 1,
            setPage: (page) => setPage(page),
          }}
          renderCell={(item, column, index) => {
            if (column === "id") {
              return index + 1;
            }
            if (column === "isActive") {
              return (
                <div className="flex items-center justify-center gap-2">
                  <Switch
                    checked={item[column as keyof GetEmployee] ? true : false}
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
                        dispatch(GetEmployees({ token: data?.user.access }));
                      });
                    }}
                    dir="ltr"
                  />
                  {item[column as keyof GetEmployee] ? "فعال" : "غير فعال"}
                </div>
              );
            }
            if (column === "role") {
              return (
                employeeRoles.map((role) => {
                  if (role.value === item[column as keyof GetEmployee]) {
                    return role.label;
                  }
                }) || "غير محدد"
              );
            }
            return item[column as keyof GetEmployee];
          }}
          events={{
            onEdit: (item) => {
              setEmployee(item);
              setOpenEdit(true);
            },
            onDelete: (item) => {
              setEmployee(item);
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
        <AddEmployee
          token={data?.user.access}
          setOpened={(opened) => dispatch(closeDialog())}
        />
      </DialogUi>
      {employee && (
        <DialogUi
          title="تعديل موظف"
          description="يمكنك تعديل بيانات الموظف من هنا"
          open={openEdit}
          onOpenChange={(isOpen) => setOpenEdit(isOpen)}
        >
          <EditEmployee
            employee={employee}
            setOpened={(opened) => setOpenEdit(opened)}
            token={data?.user.access}
          />
        </DialogUi>
      )}
      <WarningDialog
        open={openDelete}
        onOpenChange={setOpenDelete}
        processDescription={"حذف الموظف" + " " + employee?.name}
        item={employee}
        onSubmit={(item) => {
          dispatch(
            DeleteEmployee({ token: data?.user.access, id: item.id })
          ).then(() => {
            dispatch(GetEmployees({ token: data?.user.access }));
          });
        }}
      />
    </div>
  );
};

export default EmployeeUi;
