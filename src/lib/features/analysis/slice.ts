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
import { handleAxiosError } from "@/lib/utils/handle-axios-error";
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
    builder.addCase(GetTumorDistribution.rejected, handleAxiosError);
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
    builder.addCase(GetSampleTypeAnalysis.rejected, handleAxiosError);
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
    builder.addCase(GetFilesCreatedOverTime.rejected, handleAxiosError);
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
    builder.addCase(GetStatusDistribution.rejected, handleAxiosError);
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
    builder.addCase(PostSpeechRecognition.rejected, handleAxiosError);
  },
});

export default analysisSlice.reducer;
export const { clearError } = analysisSlice.actions;
