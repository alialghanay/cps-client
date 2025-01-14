import { createSlice } from "@reduxjs/toolkit";
import { UserState } from "state";
import {
  ForgetPassword,
  GetEmployees,
  PostEmployee,
  PutEmployee,
  DeleteEmployee,
  GetDoctors,
  PostDoctor,
  DeleteDoctor,
  PutDoctor,
  ToggleUserActive,
  GetDataEntryList,
  GetShoList,
} from "./action";
import { toast } from "sonner";

const initialState: UserState = {
  isLoading: false,
  Error: null,
  forgetPassword: null,
  employees: null,
  employee: null,
  doctors: null,
  doctor: null,
  dataEntryList: [],
  shoList: [],
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearError: (state) => {
      state.Error = null;
    },
    clearForgetPassword: (state) => {
      state.forgetPassword = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(ForgetPassword.pending, (state, action) => {
      state.isLoading = true;
      state.Error = null;
      action.meta.arg.step === 1 && toast.loading("جاري إرسال الرمز");
      action.meta.arg.step === 2 && toast.loading("جاري التحقق من الرمز");
      action.meta.arg.step === 3 && toast.loading("جاري تغيير كلمة المرور");
    });
    builder.addCase(ForgetPassword.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      switch (action.meta.arg.step) {
        case 1:
          state.forgetPassword = {
            step: 2,
            requestData: {
              step: 2,
              email: action.meta.arg.email,
              username: action.meta.arg.username,
              userType: action.meta.arg.userType,
              otpCode: "",
            },
            responseData: action.payload,
          };
          toast.success("تم إرسال الرمز بنجاح");
          break;
        case 2:
          state.forgetPassword = {
            step: 3,
            requestData: {
              step: 3,
              token: "",
              newPassword: "",
              repeatPassword: "",
            },
            responseData: action.payload,
          };
          toast.success("تم التحقق من الرمز بنجاح");
          break;
        case 3:
          state.forgetPassword = null;
          toast.success("تم تغيير كلمة المرور بنجاح");
          break;
        default:
          break;
      }
    });
    builder.addCase(ForgetPassword.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "البيانات المدخلة غير صحيحة";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetDoctors.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري جلب الأطباء");
    });
    builder.addCase(GetDoctors.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      state.doctors = action.payload;
    });
    builder.addCase(GetDoctors.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "حدث خطأ أثناء جلب الأطباء";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetEmployees.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري جلب الموظفين");
    });
    builder.addCase(GetEmployees.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      state.employees = action.payload;
    });
    builder.addCase(GetEmployees.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "حدث خطأ أثناء جلب الموظفين";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PostEmployee.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري إضافة الموظف");
    });
    builder.addCase(PostEmployee.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      state.employee = action.payload;
      toast.success("تم إضافة الموظف بنجاح");
    });
    builder.addCase(PostEmployee.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "حدث خطأ أثناء إضافة الموظف";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PutEmployee.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري تعديل الموظف");
    });
    builder.addCase(PutEmployee.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      state.employee = action.payload;
      toast.success("تم تعديل الموظف بنجاح");
    });
    builder.addCase(PutEmployee.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "حدث خطأ أثناء تعديل الموظف";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(DeleteEmployee.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري حذف الموظف");
    });
    builder.addCase(DeleteEmployee.fulfilled, (state) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم حذف الموظف بنجاح");
    });
    builder.addCase(DeleteEmployee.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "حدث خطأ أثناء حذف الموظف";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PostDoctor.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري إضافة الطبيب");
    });
    builder.addCase(PostDoctor.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      state.doctor = action.payload;
      toast.success("تم إضافة الطبيب بنجاح");
    });
    builder.addCase(PostDoctor.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      console.log(action.error);
      const error = "حدث خطأ أثناء إضافة الطبيب";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(DeleteDoctor.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري حذف الطبيب");
    });
    builder.addCase(DeleteDoctor.fulfilled, (state) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم حذف الطبيب بنجاح");
    });
    builder.addCase(DeleteDoctor.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "حدث خطأ أثناء حذف الطبيب";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PutDoctor.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري تعديل الطبيب");
    });
    builder.addCase(PutDoctor.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      state.doctor = action.payload;
      toast.success("تم تعديل الطبيب بنجاح");
    });
    builder.addCase(PutDoctor.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "حدث خطأ أثناء تعديل الطبيب";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(ToggleUserActive.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري تغيير حالة المستخدم");
    });
    builder.addCase(ToggleUserActive.fulfilled, (state) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تغيير حالة المستخدم بنجاح");
    });
    builder.addCase(ToggleUserActive.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "حدث خطأ أثناء تغيير حالة المستخدم";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetDataEntryList.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري جلب قائمة موظفي الإدخال");
    });
    builder.addCase(GetDataEntryList.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم جلب قائمة موظفي الإدخال بنجاح");
      state.dataEntryList = action.payload;
    });
    builder.addCase(GetDataEntryList.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "حدث خطأ أثناء جلب قائمة موظفي الإدخال";
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetShoList.pending, (state) => {
      state.isLoading = true;
      state.Error = null;
      toast.loading("جاري جلب قائمة الاطباء");
    });
    builder.addCase(GetShoList.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم جلب قائمة الاطباء بنجاح");
      state.shoList = action.payload;
    });
    builder.addCase(GetShoList.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "حدث خطأ أثناء جلب قائمة الاطباء";
      toast.error(error);
      state.Error = error;
    });
  },
});

export default userSlice.reducer;
export const { clearError, clearForgetPassword } = userSlice.actions;
