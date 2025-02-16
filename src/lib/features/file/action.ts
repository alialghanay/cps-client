import useAxios from "@/hooks/use-axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { DjangoMessageResponse, DjangoPaginated } from "state";

// Import only the types we need
import {
  GetFile,
  PostFile as IPostFile,
  PostFileResponse,
  PutFile as IPutFile,
  AssignFile as IAssignFile,
  ApproveFile as IApproveFile,
} from "file";

/**
 * Fetch a paginated list of all Files.
 * Optionally accept search and page query parameters.
 */
export const GetFiles = createAsyncThunk(
  "file/GetFiles",
  async ({
    token,
    search,
    page,
  }: {
    token?: string;
    search?: string;
    page?: number;
  }): Promise<DjangoPaginated<GetFile>> => {
    const axios = useAxios({ auth: true, token });
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (page) params.append("page", page.toString());

      const { data } = await axios.get(`/file/api/files?${params.toString()}`);
      return data as DjangoPaginated<GetFile>;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

/**
 * Fetch detail for a specific File by ID.
 */
export const GetFileById = createAsyncThunk(
  "file/GetFileById",
  async ({ token, id }: { token?: string; id: number }): Promise<GetFile> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { data } = await axios.get(`/file/api/files/${id}/`);
      return data as GetFile;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

/**
 * Create a new File with patient/clinicData/samples data.
 */
export const PostFile = createAsyncThunk(
  "file/PostFile",
  async ({
    token,
    body,
  }: {
    token?: string;
    body: IPostFile;
  }): Promise<PostFileResponse> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { data } = await axios.post("/file/api/files/", body);
      return data as PostFileResponse;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
);

/**
 * Update (PUT) an existing File by ID.
 */
export const PutFile = createAsyncThunk(
  "file/PutFile",
  async ({
    token,
    body,
  }: {
    token?: string;
    body: IPutFile;
  }): Promise<GetFile> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { id } = body;
      const { data } = await axios.put(`/file/api/files/${id}/`, body);
      return data as GetFile;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
);

export const AssignFile = createAsyncThunk(
  "file/AssignFile",
  async ({
    token,
    body,
  }: {
    token?: string;
    body: IAssignFile;
  }): Promise<GetFile> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { id } = body;
      const { data } = await axios.patch(`/file/api/files/${id}/assign/`, body);
      return data as GetFile;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const ApproveFile = createAsyncThunk(
  "file/ApproveFile",
  async ({
    token,
    body,
  }: {
    token?: string;
    body: IApproveFile;
  }): Promise<DjangoMessageResponse> => {
    const axios = useAxios({ auth: true, token });
    try {
      const { id } = body;
      const { data } = await axios.patch(
        `/file/api/files/${id}/approve-diagnosis/`,
        body
      );
      return data as DjangoMessageResponse;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
);

export const GetReports = createAsyncThunk(
  "file/GetReports",
  async ({
    token,
    search,
    page,
  }: {
    token?: string;
    search?: string;
    page?: number;
  }): Promise<DjangoPaginated<GetFile>> => {
    const axios = useAxios({ auth: true, token });
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (page) params.append("page", page.toString());

      const { data } = await axios.get(
        `/file/api/reports?${params.toString()}`
      );
      return data as DjangoPaginated<GetFile>;
    } catch (error: any) {
      if (error.response)
        throw new Error(Object.values(error.response.data).join(", "));
      else throw error;
    }
  }
);

export const GetGeneratePdf = createAsyncThunk(
  "file/GetGeneratePdf",
  async ({ token, id }: { token?: string; id: number }): Promise<Blob> => {
    const axios = useAxios({ auth: true, token });
    try {
      const response = await axios.get(
        `/file/api/reports/${id}/generate-pdf/`,
        {
          responseType: "blob",
        }
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
);
