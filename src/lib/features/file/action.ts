import useAxios from "@/hooks/use-axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  GetFileReception as IGetFileReception,
  GetFileReport,
  GetFileDiagnoses as IGetFileDiagnoses,
  PostFileResponse,
  PostFileReception as IPostFileReception,
  PutFileReception as IPutFileReception,
} from "file";
import { DjangoPaginated } from "state";

export const GetFileReports = createAsyncThunk(
  "file/GetFileReports",
  async ({
    token,
  }: {
    token?: string;
  }): Promise<DjangoPaginated<GetFileReport>> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { data } = await axios.get("/file/file-report/");
      return data as DjangoPaginated<GetFileReport>;
    } catch (error) {
      throw error;
    }
  }
);

export const GetFileReception = createAsyncThunk(
  "file/GetFileReception",
  async ({
    token,
    name,
    page,
  }: {
    token?: string;
    name?: string;
    page?: number;
  }): Promise<DjangoPaginated<IGetFileReception>> => {
    const axios = useAxios({ auth: true, token });
    try {
      const route = "/file/file-reception/";
      const prams = new URLSearchParams();
      if (name) prams.append("search", name);
      if (page) prams.append("page", page.toString());
      const { data } = await axios.get(`${route}?${prams.toString()}`);
      return data as DjangoPaginated<IGetFileReception>;
    } catch (error) {
      throw error;
    }
  }
);
export const GetFileReceptionByid = createAsyncThunk(
  "file/GetFileReceptionByid",
  async ({
    token,
    id,
  }: {
    token?: string;
    id: number;
  }): Promise<IGetFileReception> => {
    const axios = useAxios({ auth: true, token });
    try {
      const route = "/file/file-reception/";
      const { data } = await axios.get(`${route}${id}`);
      return data as IGetFileReception;
    } catch (error) {
      throw error;
    }
  }
);

export const GetFileDiagnoses = createAsyncThunk(
  "file/GetFileDiagnoses",
  async ({
    token,
  }: {
    token?: string;
  }): Promise<DjangoPaginated<IGetFileDiagnoses>> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { data } = await axios.get("/file/file-diagnosis/");
      return data as DjangoPaginated<IGetFileDiagnoses>;
    } catch (error) {
      throw error;
    }
  }
);

export const PostFileReception = createAsyncThunk(
  "file/PostFileReception",
  async ({
    token,
    postreq,
  }: {
    token?: string;
    postreq: IPostFileReception;
  }): Promise<PostFileResponse> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { data } = await axios.post("/file/file-reception/", postreq);
      return data as PostFileResponse;
    } catch (error) {
      throw error;
    }
  }
);

export const PutFileReception = createAsyncThunk(
  "file/PutFileReception",
  async ({
    token,
    postreq,
  }: {
    token?: string;
    postreq: IPutFileReception;
  }): Promise<IGetFileReception> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { data } = await axios.put(
        `/file/file-reception/${postreq.id}/`,
        postreq
      );
      return data as IGetFileReception;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
);
