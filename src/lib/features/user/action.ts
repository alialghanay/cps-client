import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  ForgetPasswordStepOneRequest,
  ForgetPasswordStepThreeRequest,
  ForgetPasswordStepTwoRequest,
  ForgetPasswordStepOneResponse,
  ForgetPasswordStepTwoResponse,
  ForgetPasswordStepThreeResponse,
  GetDoctor,
  GetStaff,
  PostDoctor as IPostDoctor,
  PutDoctor as IPutDoctor,
  PostAdmin as IPostAdmin,
  PostReception as IPostReception,
  GetAdmin,
  GetReception,
  PutAdmin as IPutAdmin,
  PutReception as IPutReception,
  ToggleUserActive as IToggleUserActive,
} from "next-auth";

import convertToFormDtat from "@/hooks/convert-to-form-data";

import useAxios from "@/hooks/use-axios";
import convertToFormData from "@/hooks/convert-to-form-data";
import { DjangoPaginated } from "state";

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

export const GetDoctors = createAsyncThunk(
  "user/getDoctors",
  async ({
    token,
    page,
    search,
  }: {
    token?: string;
    page?: number;
    search?: string;
  }): Promise<DjangoPaginated<GetDoctor>> => {
    const axios = useAxios({ auth: true, token: token });
    const route = "/auth/api/doctors/";
    try {
      const params = new URLSearchParams();
      if (search) params.append("name", search);
      if (page) params.append("page", page.toString());
      const { data } = await axios.get(`${route}?${params.toString()}`);
      return data as DjangoPaginated<GetDoctor>;
    } catch (error: any) {
      throw error;
    }
  }
);

export const GetStaffs = createAsyncThunk(
  "user/getStaff",
  async ({
    token,
    page,
    search,
  }: {
    token?: string;
    page?: number;
    search?: string;
  }): Promise<DjangoPaginated<GetStaff>> => {
    const axios = useAxios({ auth: true, token: token });
    const route = "/auth/api/staff/";
    try {
      const params = new URLSearchParams();
      if (search) params.append("name", search);
      if (page) params.append("page", page.toString());
      const { data } = await axios.get(`${route}?${params.toString()}`);
      return data as DjangoPaginated<GetStaff>;
    } catch (error: any) {
      throw error;
    }
  }
);

export const PostDoctor = createAsyncThunk(
  "user/postDoctor",
  async ({
    postreq,
    token,
  }: {
    token?: string;
    postreq: IPostDoctor;
  }): Promise<GetDoctor> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      const response = await axios.post("/auth/api/doctors/", postreq);
      return response.data as GetDoctor;
    } catch (error: any) {
      throw error;
    }
  }
);

export const PutDoctor = createAsyncThunk(
  "user/putDoctor",
  async ({
    putreq,
    token,
  }: {
    token?: string;
    putreq: IPutDoctor;
  }): Promise<GetDoctor> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      const response = await axios.put(
        `/auth/api/doctors/${putreq.id}/`,
        putreq
      );
      return response.data as GetDoctor;
    } catch (error: any) {
      throw error;
    }
  }
);

export const DeleteDoctor = createAsyncThunk(
  "user/deleteDoctor",
  async ({ id, token }: { id: number; token?: string }): Promise<void> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      await axios.delete(`/auth/api/doctors/${id}/`);
    } catch (error: any) {
      throw error;
    }
  }
);

export const PostAdmin = createAsyncThunk(
  "user/postAdmin",
  async ({
    postreq,
    token,
  }: {
    token?: string;
    postreq: IPostAdmin;
  }): Promise<GetAdmin> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      const response = await axios.post("/auth/api/admins/", postreq);
      return response.data as GetAdmin;
    } catch (error: any) {
      throw error;
    }
  }
);

export const PostReception = createAsyncThunk(
  "user/postReception",
  async ({
    postreq,
    token,
  }: {
    token?: string;
    postreq: IPostReception;
  }): Promise<GetReception> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      const response = await axios.post("/auth/api/receptions/", postreq);
      return response.data as GetReception;
    } catch (error: any) {
      throw error;
    }
  }
);

export const DeleteAdmin = createAsyncThunk(
  "user/deleteAdmin",
  async ({ id, token }: { id: number; token?: string }): Promise<void> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      await axios.delete(`/auth/api/admins/${id}/`);
    } catch (error: any) {
      throw error;
    }
  }
);

export const DeleteReception = createAsyncThunk(
  "user/deleteReception",
  async ({ id, token }: { id: number; token?: string }): Promise<void> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      await axios.delete(`/auth/api/receptions/${id}/`);
    } catch (error: any) {
      throw error;
    }
  }
);

export const PutAdmin = createAsyncThunk(
  "user/putAdmin",
  async ({
    putreq,
    token,
  }: {
    token?: string;
    putreq: IPutAdmin;
  }): Promise<GetAdmin> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      const response = await axios.put(
        `/auth/api/admins/${putreq.id}/`,
        putreq
      );
      return response.data as GetAdmin;
    } catch (error: any) {
      console.log(error);
      throw error;
    }
  }
);

export const PutReception = createAsyncThunk(
  "user/putReception",
  async ({
    putreq,
    token,
  }: {
    token?: string;
    putreq: IPutReception;
  }): Promise<GetReception> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      const response = await axios.put(
        `/auth/api/receptions/${putreq.id}/`,
        putreq
      );
      return response.data as GetReception;
    } catch (error: any) {
      console.log(error);
      throw error;
    }
  }
);

export const ToggleUserActive = createAsyncThunk(
  "user/toggleUserActive",
  async ({
    toggle,
    token,
  }: {
    token?: string;
    toggle: IToggleUserActive;
  }): Promise<void> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      await axios.post(`/auth/user/${toggle.id}/toggle-status/`, toggle);
    } catch (error: any) {
      console.log(error);
      throw error;
    }
  }
);
