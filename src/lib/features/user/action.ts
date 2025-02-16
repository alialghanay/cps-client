import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  ForgetPasswordStepOneRequest,
  ForgetPasswordStepThreeRequest,
  ForgetPasswordStepTwoRequest,
  ForgetPasswordStepOneResponse,
  ForgetPasswordStepTwoResponse,
  ForgetPasswordStepThreeResponse,
  GetEmployee as IGetEmployee,
  PostEmployee as IPostEmployee,
  PutEmployee as IPutEmployee,
  GetDoctor,
  PostDoctor as IPostDoctor,
  PutDoctor as IPutDoctor,
  ToggleUserActive as IToggleUserActive,
} from "next-auth";

import useAxios from "@/hooks/use-axios";
import convertToFormData from "@/lib/utils/convert-to-form-data";
import { DjangoPaginated } from "state";
import { INames } from "ui";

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
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetEmployees = createAsyncThunk(
  "user/getEmployees",
  async ({
    token,
    page,
    search,
  }: {
    token?: string;
    page?: number;
    search?: string;
  }): Promise<DjangoPaginated<IGetEmployee>> => {
    const axios = useAxios({ auth: true, token: token });
    const route = "/auth/api/employees/";
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (page) params.append("page", page.toString());
      const { data } = await axios.get(`${route}?${params.toString()}`);
      return data as DjangoPaginated<IGetEmployee>;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const PostEmployee = createAsyncThunk(
  "user/postEmployee",
  async ({
    postreq,
    token,
  }: {
    token?: string;
    postreq: IPostEmployee;
  }): Promise<IGetEmployee> => {
    const axios = useAxios({ auth: true, token: token });
    console.log(postreq);
    try {
      const response = await axios.post("/auth/api/employees/", postreq);
      console.log(response.data);
      return response.data as IGetEmployee;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const PutEmployee = createAsyncThunk(
  "user/putEmployee",
  async ({
    putreq,
    token,
  }: {
    token?: string;
    putreq: IPutEmployee;
  }): Promise<IGetEmployee> => {
    const axios = useAxios({ auth: true, token: token });
    console.log(putreq);
    try {
      const response = await axios.put(
        `/auth/api/employees/${putreq.id}/`,
        putreq
      );
      console.log(response.data);
      return response.data as IGetEmployee;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const DeleteEmployee = createAsyncThunk(
  "user/deleteEmployee",
  async ({ id, token }: { id: number; token?: string }): Promise<void> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      await axios.delete(`/auth/api/employees/${id}/`);
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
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
      if (search) params.append("search", search);
      if (page) params.append("page", page.toString());
      const { data } = await axios.get(`${route}?${params.toString()}`);
      return data as DjangoPaginated<GetDoctor>;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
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
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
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
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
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
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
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
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetDataEntryList = createAsyncThunk(
  "user/getDataEntryList",
  async ({ token }: { token?: string }): Promise<INames[]> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      const { data } = await axios.get("/auth/api/data-entry-names/");
      return data as INames[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetShoList = createAsyncThunk(
  "user/getShoList",
  async ({ token }: { token?: string }): Promise<INames[]> => {
    const axios = useAxios({ auth: true, token: token });
    try {
      const { data } = await axios.get("/auth/api/sho-names/");
      return data as INames[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);
