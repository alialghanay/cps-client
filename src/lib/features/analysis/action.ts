import { createAsyncThunk } from "@reduxjs/toolkit";
import useAxios from "@/hooks/use-axios";
import {
  ChartData,
  SpeechRecognitionRequest,
  SpeechRecognitionResponse,
} from "analysis";
import convertToFormData from "@/lib/utils/convert-to-form-data";

export const GetTumorDistribution = createAsyncThunk(
  "analysis/GetTumorDistribution",
  async ({ token }: { token: string }): Promise<ChartData[]> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { data } = await axios.get("/analysis/tumor-distribution");
      return data as ChartData[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetSampleTypeAnalysis = createAsyncThunk(
  "analysis/GetSampleTypeAnalysis",
  async ({ token }: { token: string }): Promise<ChartData[]> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { data } = await axios.get("/analysis/sample-type-analysis");
      return data as ChartData[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetFilesCreatedOverTime = createAsyncThunk(
  "analysis/GetFilesCreatedOverTime",
  async ({ token }: { token: string }): Promise<ChartData[]> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { data } = await axios.get("/analysis/files-created-over-time/");
      return data as ChartData[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetStatusDistribution = createAsyncThunk(
  "analysis/GetStatusDistribution",
  async ({ token }: { token: string }): Promise<ChartData[]> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { data } = await axios.get("/analysis/status-distribution");
      return data as ChartData[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const PostSpeechRecognition = createAsyncThunk(
  "analysis/PostSpeechRecognition",
  async ({
    token,
    data,
  }: {
    token?: string;
    data: SpeechRecognitionRequest;
  }): Promise<SpeechRecognitionResponse> => {
    const axios = useAxios({ auth: true, token, formData: true });
    const formData = convertToFormData(data);
    try {
      const { data } = await axios.post(
        "/analysis/speech-recognition/",
        formData
      );
      return data as SpeechRecognitionResponse;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);
