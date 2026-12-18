import axios from "axios";

export type ApiResponse<T = unknown> = {
  success: boolean;
  message?: string;
  errors?: string[];
} & T;

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000",
  // Send and save the login cookie on every request
  withCredentials: true,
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
