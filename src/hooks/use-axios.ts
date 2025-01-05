import axios from "axios";
import { autoSignOut } from "./auto-signout";
const url = process.env.NEXT_PUBLIC_API_URL;
interface AxiosOptionsProps {
  auth?: boolean;
  formData?: boolean;
  baseURL?: string;
  token?: string | undefined;
}

const useAxios = (
  options: AxiosOptionsProps = {
    auth: false,
    formData: false,
    baseURL: url,
  }
) => {
  console.log(url);
  let headers: any = { "Content-Type": "application/json" };
  if (options.auth && options.token) {
    headers["Authorization"] = `Bearer ${options.token}`;
  }

  if (options.formData) {
    headers["Content-Type"] = "multipart/form-data";
  }

  const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: headers,
  });

  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      if (
        (error.response && error.response.status === 401) ||
        (error.response && error.response.status === 403)
      ) {
        autoSignOut();
      }
      return Promise.reject(error);
    }
  );

  return axiosInstance;
};

export default useAxios;
