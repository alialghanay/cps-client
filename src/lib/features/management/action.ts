import useAxios from "@/hooks/use-axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  GetMedicalFacility,
  PostMedicalFacility as IPost,
  PutMedicalFacility as IPut,
} from "management";
import { DjangoPaginated } from "state";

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
      if (search) params.append("name", search);
      if (page) params.append("page", page.toString());

      // Make the request
      const { data } = await axios.get(`${route}?${params.toString()}`);
      return data as DjangoPaginated<GetMedicalFacility>;
    } catch (error) {
      throw error;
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
    } catch (error) {
      throw error;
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
    } catch (error) {
      throw error;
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
    } catch (error) {
      throw error;
    }
  }
);
