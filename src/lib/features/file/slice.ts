import { createSlice } from "@reduxjs/toolkit";
import { FileState } from "state";
import { GetFiles, GetFileById, PostFile, PutFile, AssignFile } from "./action";
import { toast } from "sonner";

const initialState: FileState = {
  isLoading: false,
  Error: null,
  file: null,
  files: null,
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
  },
});

export const { clearError, clearPostReceptionResponse, setFile, clearFile } =
  fileSlice.actions;
export default fileSlice.reducer;
