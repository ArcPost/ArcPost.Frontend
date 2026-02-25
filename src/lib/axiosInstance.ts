import axios, { type InternalAxiosRequestConfig, type AxiosError } from "axios";
import { backendUrl } from "$lib/storages";
import { auth } from "$lib/auth";

const axiosInstance = axios.create({
  baseURL: backendUrl,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json"
  },
  validateStatus: (status) => status < 500
});

axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const AT = await auth.getAT();

    console.log("at: ", AT);
    if (AT) {
      config.headers.Authorization = `Bearer ${AT}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
