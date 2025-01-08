import { createSlice } from "@reduxjs/toolkit";
import { ManagementState } from "state";
import {
  GetMedicalFacilities,
  PostMedicalFacility,
  DeleteMedicalFacility,
  PutMedicalFacility,
} from "./action";
import { toast } from "sonner";
const initialState: ManagementState = {
  isLoading: false,
  Error: null,
  medcalFacilities: null,
};

const managementSlice = createSlice({
  name: "management",
  initialState,
  reducers: {
    clearError: (state) => {
      state.Error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(GetMedicalFacilities.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل المرافق الطبية");
      state.Error = null;
    });
    builder.addCase(GetMedicalFacilities.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل المرافق الطبية بنجاح");
      state.medcalFacilities = action.payload;
    });
    builder.addCase(GetMedicalFacilities.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PostMedicalFacility.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري إضافة المرفق الطبي");
      state.Error = null;
    });
    builder.addCase(PostMedicalFacility.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم إضافة المرفق الطبي بنجاح");
      state.medcalFacilities?.results.push(action.payload);
    });
    builder.addCase(PostMedicalFacility.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(DeleteMedicalFacility.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري حذف المرفق الطبي");
      state.Error = null;
    });
    builder.addCase(DeleteMedicalFacility.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم حذف المرفق الطبي بنجاح");
    });
    builder.addCase(DeleteMedicalFacility.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PutMedicalFacility.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تعديل المرفق الطبي");
      state.Error = null;
    });
    builder.addCase(PutMedicalFacility.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تعديل المرفق الطبي بنجاح");
    });
    builder.addCase(PutMedicalFacility.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
  },
});

export const { clearError } = managementSlice.actions;
export default managementSlice.reducer;
