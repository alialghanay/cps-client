import { createSlice } from "@reduxjs/toolkit";
import { AnalysisState } from "state";
import {
  GetTumorDistribution,
  GetStatusDistribution,
  GetFilesCreatedOverTime,
  GetSampleTypeAnalysis,
  PostSpeechRecognition,
} from "./action";
import { toast } from "sonner";
const initialState: AnalysisState = {
  isLoading: false,
  Error: null,
  tumorDistribution: [],
  filesCreatedOverTime: [],
  sampleTypeAnalysis: [],
  statusDistribution: [],
  speechText: "",
};

const analysisSlice = createSlice({
  name: "analysis",
  initialState,
  reducers: {
    clearError: (state) => {
      state.Error = null;
    },
    clearSpeechText: (state) => {
      state.speechText = "";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(GetTumorDistribution.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل توزيع الأورام");
      state.Error = null;
    });
    builder.addCase(GetTumorDistribution.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل توزيع الأورام بنجاح");
      state.tumorDistribution = action.payload;
    });
    builder.addCase(GetTumorDistribution.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetSampleTypeAnalysis.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل تحليل أنواع العينات");
      state.Error = null;
    });
    builder.addCase(GetSampleTypeAnalysis.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل تحليل أنواع العينات بنجاح");
      state.sampleTypeAnalysis = action.payload;
    });
    builder.addCase(GetSampleTypeAnalysis.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetFilesCreatedOverTime.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل الملفات المنشأة");
      state.Error = null;
    });
    builder.addCase(GetFilesCreatedOverTime.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل الملفات المنشأة بنجاح");
      state.filesCreatedOverTime = action.payload;
    });
    builder.addCase(GetFilesCreatedOverTime.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(GetStatusDistribution.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري تحميل توزيع الحالات");
      state.Error = null;
    });
    builder.addCase(GetStatusDistribution.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم تحميل توزيع الحالات بنجاح");
      state.statusDistribution = action.payload;
    });
    builder.addCase(GetStatusDistribution.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
    builder.addCase(PostSpeechRecognition.pending, (state) => {
      state.isLoading = true;
      toast.loading("جاري التحليل");
      state.Error = null;
    });
    builder.addCase(PostSpeechRecognition.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      toast.success("تم التحليل بنجاح");
      state.speechText = action.payload.text;
    });
    builder.addCase(PostSpeechRecognition.rejected, (state, action) => {
      const error = action.error.message || "حدث خطأ ما";
      state.isLoading = false;
      toast.dismiss();
      toast.error(error);
      state.Error = error;
    });
  },
});

export default analysisSlice.reducer;
export const { clearError } = analysisSlice.actions;
