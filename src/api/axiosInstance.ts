import axios, { AxiosError } from "axios";

import { API_URLS } from "@/api/api-urls";
import type { ErrorDetail } from "@/common/interfaces/api";
import { raiseErrorToast } from "@/utils/toast/raiseToast";

// Storage key for JWT token
const TOKEN_KEY = "accessToken";

// Get token from storage
export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

// Set token in storage
export const setToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

// Remove token from storage
export const removeToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
};

// Axios instance with default configurations
const axiosInstance = axios.create({
  baseURL:
    import.meta.env.VITE_PUBLIC_API_AXIOS_BASE_URL ||
    "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

interface ApiErrorResponse {
  success: boolean;
  error: {
    statusCode: number;
    message: string;
    details: ErrorDetail[];
    timestamp: string;
  };
}

// Paths where we don't want to show error toasts (silent failures)
const disabledPathsForToast = [
  { path: API_URLS.AUTH.ME, method: "get" },
];

// Request interceptor to add auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    const errorMethod = error?.config?.method?.toLowerCase();
    const errorUrl = error?.config?.url;
    const responseData = error?.response?.data;

    // Handle network errors
    if (!error.response) {
      raiseErrorToast(undefined, "Network error. Please check your connection.");
      return Promise.reject({ 
        error: { 
          message: "Network error", 
          details: [{ message: "Please check your internet connection." }] 
        } 
      });
    }

    // Handle 401 Unauthorized - clear token and redirect to login
    if (error.response.status === 401) {
      removeToken();
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/register')) {
        window.location.href = '/login';
      }
    }

    // Check if toast should be shown
    const shouldDisableToast = disabledPathsForToast.some((config) => {
      return config.method === errorMethod && errorUrl?.includes(config.path);
    });

    // Show toast with error message
    if (!shouldDisableToast && responseData?.error) {
      raiseErrorToast(
        responseData.error.details,
        responseData.error.message || "An error occurred"
      );
    }

    // Return the error data for form-level error handling
    return Promise.reject(responseData || { 
      error: { 
        message: "Unknown error", 
        details: [{ message: "An unexpected error occurred" }] 
      } 
    });
  }
);

export default axiosInstance;
