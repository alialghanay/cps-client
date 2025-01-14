import { createSlice } from "@reduxjs/toolkit";
import { ManagementState } from "state";
import {
  GetMedicalFacilities,
  GetMedicalFacilitiesNames,
  GetDepartmentNames,
  PostMedicalFacility,
  DeleteMedicalFacility,
  PutMedicalFacility,
  GetNationality,
  GetCity,
  GetCytologyNames,
  GetSubOrgansNames,
  GetTumor,
} from "./action";
import { toast } from "sonner";
const initialState: ManagementState = {
  isLoading: false,
  Error: null,
  medcalFacilities: null,
  medcalFacilityNames: [],
  departmentsNames: [],
  sampleSource: [],
  departments: null,
  cities: null,
  nationalities: null,
  cytologies: null,
  subOrgans: null,
  tumors: [],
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
    builder.addCase(GetMedicalFacilitiesNames.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل أسماء المرافق الطبية");
      state.Error = null;
    });
    builder.addCase(GetMedicalFacilitiesNames.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل أسماء المرافق الطبية بنجاح");
      state.medcalFacilityNames = action.payload;
    });
    builder.addCase(GetMedicalFacilitiesNames.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetDepartmentNames.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل أسماء الأقسام");
      state.Error = null;
    });
    builder.addCase(GetDepartmentNames.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل أسماء الأقسام بنجاح");
      state.departmentsNames = action.payload;
    });
    builder.addCase(GetDepartmentNames.rejected, (state, action) => {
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
    builder.addCase(GetNationality.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل الجنسيات");
      state.Error = null;
    });
    builder.addCase(GetNationality.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل الجنسيات بنجاح");
      state.nationalities = action.payload;
    });
    builder.addCase(GetNationality.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetCity.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل المدن");
      state.Error = null;
    });
    builder.addCase(GetCity.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل المدن بنجاح");
      state.cities = action.payload;
    });
    builder.addCase(GetCity.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetCytologyNames.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل أسماء السيتولوجي");
      state.Error = null;
    });
    builder.addCase(GetCytologyNames.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل أسماء السيتولوجي بنجاح");
      state.sampleSource = action.payload;
    });
    builder.addCase(GetCytologyNames.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetSubOrgansNames.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل أسماء الأعضاء الفرعية");
      state.Error = null;
    });
    builder.addCase(GetSubOrgansNames.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل أسماء الأعضاء الفرعية بنجاح");
      state.sampleSource = action.payload;
    });
    builder.addCase(GetSubOrgansNames.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetTumor.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل الأورام");
      state.Error = null;
    });
    builder.addCase(GetTumor.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل الأورام بنجاح");
      state.tumors = action.payload;
    });
    builder.addCase(GetTumor.rejected, (state, action) => {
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
