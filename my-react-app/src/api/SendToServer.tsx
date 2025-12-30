import axios from "axios";
import type { AxiosResponse } from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL as string;

type HttpMethod = "get" | "post" | "put" | "delete" | "patch";

export const apiCall = async (
  path: string,
  method: HttpMethod,
  data?: unknown,
) => {
  try {
    const fullUrl = BASE_URL + path;

    const response: AxiosResponse = await axios({
      url: fullUrl,
      method,
      data,
    });

    return response.data;
  } catch (error) {
    console.error(`שגיאה בבקשת ${method} לנתיב ${path}:`, error);
  }
};
