import useAxios from "@/hooks/use-axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  GetMedicalFacility,
  GetNationality as IGetNationality,
  GetCity as IGetCity,
  PostMedicalFacility as IPost,
  PutMedicalFacility as IPut,
} from "management";
import { DjangoPaginated } from "state";
import { INames } from "ui";

export const GetMedicalFacilities = createAsyncThunk(
  "management/GetMedicalFacilities",
  async ({
    token,
    page,
    search,
  }: {
    token?: string;
    page?: number;
    search?: string;
  }): Promise<DjangoPaginated<GetMedicalFacility>> => {
    const axios = useAxios({ auth: true, token });
    const route = "/management/api/medical-facility/";

    try {
      // Build query parameters dynamically
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (page) params.append("page", page.toString());

      // Make the request
      const { data } = await axios.get(`${route}?${params.toString()}`);
      return data as DjangoPaginated<GetMedicalFacility>;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const PostMedicalFacility = createAsyncThunk(
  "management/PostMedicalFacility",
  async ({
    token,
    postreq,
  }: {
    token?: string;
    postreq: IPost;
  }): Promise<GetMedicalFacility> => {
    const axios = useAxios({ auth: true, token });
    const route = "/management/api/medical-facility/";

    try {
      const { data } = await axios.post(route, postreq);
      return data as GetMedicalFacility;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const DeleteMedicalFacility = createAsyncThunk(
  "management/DeleteMedicalFacility",
  async ({ token, id }: { token?: string; id: number }): Promise<void> => {
    const axios = useAxios({ auth: true, token });
    const route = `/management/api/medical-facility/${id}/`;

    try {
      await axios.delete(route);
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const PutMedicalFacility = createAsyncThunk(
  "management/PutMedicalFacility",
  async ({
    token,
    id,
    putreq,
  }: {
    token?: string;
    id: number;
    putreq: IPut;
  }): Promise<GetMedicalFacility> => {
    const axios = useAxios({ auth: true, token });
    const route = `/management/api/medical-facility/${id}/`;

    try {
      const { data } = await axios.put(route, putreq);
      return data as GetMedicalFacility;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetNationality = createAsyncThunk(
  "management/GetNationality",
  async ({ token }: { token?: string }): Promise<IGetNationality[]> => {
    const axios = useAxios({ auth: true, token });
    const route = "/management/api/nationality/";
    try {
      const { data } = await axios.get(route);
      return data as IGetNationality[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetCity = createAsyncThunk(
  "management/GetCity",
  async ({ token }: { token?: string }): Promise<IGetCity[]> => {
    const axios = useAxios({ auth: true, token });
    const route = "/management/api/city/";
    try {
      const { data } = await axios.get(route);
      return data as IGetCity[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetMedicalFacilitiesNames = createAsyncThunk(
  "management/GetMedicalFacilitiesNames",
  async ({ token }: { token?: string }): Promise<INames[]> => {
    const axios = useAxios({ auth: true, token });
    const route = "/management/api/medical-facility-name/";
    try {
      const { data } = await axios.get(route);
      return data as INames[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetDepartmentNames = createAsyncThunk(
  "management/GetDepartmentNames",
  async ({ token }: { token?: string }): Promise<INames[]> => {
    const axios = useAxios({ auth: true, token });
    const route = "/management/api/department-name/";
    try {
      const { data } = await axios.get(route);
      return data as INames[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetSubOrgansNames = createAsyncThunk(
  "management/GetSubOrgansNames",
  async ({ token }: { token?: string }): Promise<INames[]> => {
    const axios = useAxios({ auth: true, token });
    const route = "/management/api/sub-organ-name/";
    const { data } = await axios.get(route);
    return data as INames[];
  }
);

export const GetCytologyNames = createAsyncThunk(
  "management/GetCytologyNames",
  async ({ token }: { token?: string }): Promise<INames[]> => {
    const axios = useAxios({ auth: true, token });
    const route = "/management/api/cytology-name/";
    try {
      const { data } = await axios.get(route);
      return data as INames[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetTumor = createAsyncThunk(
  "management/GetTumor",
  async ({ token }: { token?: string }): Promise<INames[]> => {
    const axios = useAxios({ auth: true, token });
    const route = "/management/api/tumor/";
    try {
      const { data } = await axios.get(route);
      return data as INames[];
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);
