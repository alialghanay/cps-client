import { createSlice } from "@reduxjs/toolkit";
import { FileState } from "state";
import {
  GetFiles,
  GetFileById,
  PostFile,
  PutFile,
  AssignFile,
  ApproveFile,
  GetReports,
  GetGeneratePdf,
} from "./action";
import { toast } from "sonner";

const initialState: FileState = {
  isLoading: false,
  Error: null,
  file: null,
  files: null,
  reportResponse: null,
  postFileResponse: null,
};

const fileSlice = createSlice({
  name: "file",
  initialState,
  reducers: {
    clearError: (state) => {
      state.Error = null;
    },
    clearPostReceptionResponse: (state) => {
      state.file = null;
    },
    setFile: (state, action) => {
      state.file = action.payload;
    },
    clearFile: (state) => {
      state.file = null;
    },
    clearReport: (state) => {
      state.reportResponse = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(GetFiles.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل الملفات");
      state.Error = null;
    });
    builder.addCase(GetFiles.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل الملفات بنجاح");
      state.files = action.payload;
    });
    builder.addCase(GetFiles.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetFileById.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل الملف");
      state.Error = null;
    });
    builder.addCase(GetFileById.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل الملف بنجاح");
      state.file = action.payload;
    });
    builder.addCase(GetFileById.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PostFile.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري إنشاء الملف");
      state.Error = null;
    });
    builder.addCase(PostFile.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم إنشاء الملف بنجاح");
      state.postFileResponse = action.payload;
    });
    builder.addCase(PostFile.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PutFile.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحديث الملف");
      state.Error = null;
    });
    builder.addCase(PutFile.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحديث الملف بنجاح");
      state.file = action.payload;
    });
    builder.addCase(PutFile.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(AssignFile.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تعيين الملف");
      state.Error = null;
    });
    builder.addCase(AssignFile.fulfilled, (state) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تعيين الملف بنجاح");
    });
    builder.addCase(AssignFile.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(ApproveFile.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري الموافقة على الملف");
      state.Error = null;
    });
    builder.addCase(ApproveFile.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      action.meta.arg.body.isApproved === true
        ? toast.success("تم الموافقة على الملف بنجاح")
        : toast.success("تم رفض الموافقة على الملف بنجاح");
    });
    builder.addCase(ApproveFile.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetReports.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل التقارير");
      state.Error = null;
    });
    builder.addCase(GetReports.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      state.files = action.payload;
      toast.success("تم تحميل التقارير بنجاح");
    });
    builder.addCase(GetReports.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetGeneratePdf.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل الملف");
      state.Error = null;
    });
    builder.addCase(GetGeneratePdf.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      // Create Blob URL and store it in the state
      const pdfBlob = new Blob([action.payload], { type: "application/pdf" });
      const pdfUrl = URL.createObjectURL(pdfBlob);
      state.reportResponse = pdfUrl;
      toast.success("تم تحميل الملف بنجاح");
    });
    builder.addCase(GetGeneratePdf.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
  },
});

export const {
  clearError,
  clearPostReceptionResponse,
  setFile,
  clearFile,
  clearReport,
} = fileSlice.actions;
export default fileSlice.reducer;
