import axios from "axios";

export type ApiResponse<T = unknown> = {
  success: boolean;
  message?: string;
  errors?: string[];
} & T;

export const api = axios.create({
  // Same site as the page: next.config.ts forwards /api to the backend
  baseURL: "/api",
});

export const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError<ApiResponse>(error)) {
    if (!error.response)
      return "Can't reach the server. Is the backend running?";
    const { errors, message } = error.response.data ?? {};
    return errors?.join(", ") || message || "Something went wrong";
  }
  return "Something went wrong";
};
