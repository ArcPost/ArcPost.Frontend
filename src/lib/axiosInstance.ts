import axios, { type InternalAxiosRequestConfig, type AxiosError } from "axios";
import { backendUrl } from "$lib/storages";
import { auth } from "$lib/auth";

const createAxiosInstance = () => {
  const instance = axios.create({
    baseURL: backendUrl,
    withCredentials: true,
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    }
  });

  instance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      if (auth.isAuthenticated) {
        const AT = await auth.getAT();
        if (AT) {
          config.headers.Authorization = `Bearer ${AT}`;
        }
      }
      return config;
    },
    (error: AxiosError) => {
      return Promise.reject(error);
    }
  );

  return instance;
};

export const axiosInstance = createAxiosInstance();
