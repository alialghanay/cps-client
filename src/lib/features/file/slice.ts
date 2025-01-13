import { createSlice } from "@reduxjs/toolkit";
import { FileState } from "state";
import {
  GetFileDiagnoses,
  GetFileReception,
  GetFileReports,
  PostFileReception,
  GetFileReceptionByid,
  PutFileReception,
} from "./action";
import { toast } from "sonner";

const initialState: FileState = {
  isLoading: false,
  Error: null,
  reports: null,
  receptionFiles: null,
  receptionFile: null,
  diagnosesFiles: null,
  postReceptionResponse: null,
};

const fileSlice = createSlice({
  name: "file",
  initialState,
  reducers: {
    clearError: (state) => {
      state.Error = null;
    },
    clearPostReceptionResponse: (state) => {
      state.postReceptionResponse = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(GetFileReports.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل التقارير");
      state.Error = null;
    });
    builder.addCase(GetFileReports.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل التقارير بنجاح");
      state.reports = action.payload;
    });
    builder.addCase(GetFileReports.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetFileReception.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل ملفات الاستقبال");
      state.Error = null;
    });
    builder.addCase(GetFileReception.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل ملفات الاستقبال بنجاح");
      state.receptionFiles = action.payload;
    });
    builder.addCase(GetFileReception.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetFileReceptionByid.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل ملف الاستقبال");
      state.Error = null;
    });
    builder.addCase(GetFileReceptionByid.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل ملف الاستقبال بنجاح");
      state.receptionFile = action.payload;
    });
    builder.addCase(GetFileReceptionByid.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetFileDiagnoses.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل ملفات التشخيص");
      state.Error = null;
    });
    builder.addCase(GetFileDiagnoses.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل ملفات التشخيص بنجاح");
      state.diagnosesFiles = action.payload;
    });
    builder.addCase(GetFileDiagnoses.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PostFileReception.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري إضافة ملف استقبال");
      state.Error = null;
    });
    builder.addCase(PostFileReception.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم إضافة ملف الاستقبال بنجاح");
      state.postReceptionResponse = action.payload;
    });
    builder.addCase(PostFileReception.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PutFileReception.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تعديل ملف الاستقبال");
      state.Error = null;
    });
    builder.addCase(PutFileReception.fulfilled, (state) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تعديل ملف الاستقبال بنجاح");
    });
    builder.addCase(PutFileReception.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
  },
});

export const { clearError, clearPostReceptionResponse } = fileSlice.actions;
export default fileSlice.reducer;
