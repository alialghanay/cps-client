import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  ForgetPasswordStepOneRequest,
  ForgetPasswordStepThreeRequest,
  ForgetPasswordStepTwoRequest,
  ForgetPasswordStepOneResponse,
  ForgetPasswordStepTwoResponse,
  ForgetPasswordStepThreeResponse,
} from "next-auth";

import useAxios from "@/hooks/use-axios";
import convertToFormData from "@/hooks/convert-to-form-data";

export const ForgetPassword = createAsyncThunk(
  "user/forgetPassword",
  async (
    requestData:
      | ForgetPasswordStepOneRequest
      | ForgetPasswordStepTwoRequest
      | ForgetPasswordStepThreeRequest
  ): Promise<
    | ForgetPasswordStepOneResponse
    | ForgetPasswordStepTwoResponse
    | ForgetPasswordStepThreeResponse
  > => {
    const axios = useAxios({ formData: true });
    try {
      const formDaata = convertToFormData(requestData);
      switch (requestData.step) {
        case 1:
          const response1 = await axios.post(
            "/auth/reset-password/",
            formDaata
          );
          return response1.data as ForgetPasswordStepOneResponse;
        case 2:
          const response2 = await axios.post(
            "/auth/reset-password/",
            formDaata
          );
          return response2.data as ForgetPasswordStepTwoResponse;
        case 3:
          const response3 = await axios.post(
            "/auth/reset-password/",
            formDaata
          );
          return response3.data as ForgetPasswordStepThreeResponse;
        default:
          throw new Error("Invalid step");
      }
    } catch (error: any) {
      throw error;
    }
  }
);
