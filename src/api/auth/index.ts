import type { UserData } from '@/common/interfaces/user';
import axiosInstance, { setToken, removeToken } from '@/api/axiosInstance';
import type { LoginPayload, RegisterPayload } from '@/common/interfaces/auth';
import type { ApiResponse } from '@/common/interfaces/api';
import { API_URLS } from '@/api/api-urls';

interface AuthResponse {
  user: UserData;
  accessToken: string;
}

const loginHandler = async (
  payload: LoginPayload,
): Promise<ApiResponse<{ user: UserData }>> => {
  const response = await axiosInstance.post<ApiResponse<AuthResponse>>(
    API_URLS.AUTH.LOGIN,
    payload,
  );

  // Store the access token
  if (response.data?.success && response.data?.data?.accessToken) {
    setToken(response.data.data.accessToken);
  }

  return {
    success: response.data.success,
    data: response.data.data ? { user: response.data.data.user } : undefined,
  };
};

const registerHandler = async (
  payload: RegisterPayload,
): Promise<ApiResponse<{ user: UserData }>> => {
  // Use FormData for file upload
  const formData = new FormData();
  formData.append('firstName', payload.firstName);
  formData.append('lastName', payload.lastName);
  formData.append('email', payload.email);
  formData.append('birthdate', payload.birthdate);
  formData.append('phoneNumber', payload.phoneNumber);
  formData.append('password', payload.password);
  formData.append('platform', payload.platform);

  if (payload.profilePicture) {
    formData.append('profilePicture', payload.profilePicture);
  }

  const response = await axiosInstance.post<ApiResponse<AuthResponse>>(
    API_URLS.AUTH.REGISTER,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  // Store the access token
  if (response.data?.success && response.data?.data?.accessToken) {
    setToken(response.data.data.accessToken);
  }

  return {
    success: response.data.success,
    data: response.data.data ? { user: response.data.data.user } : undefined,
  };
};

const fetchAuthStatus = async (): Promise<ApiResponse<UserData>> => {
  const response = await axiosInstance.get(API_URLS.AUTH.ME);
  return response.data;
};

const logoutHandler = async (userId: string): Promise<void> => {
  try {
    await axiosInstance.post(API_URLS.AUTH.LOGOUT, { userId });
  } finally {
    // Always remove the token on logout
    removeToken();
  }
};

export { loginHandler, registerHandler, fetchAuthStatus, logoutHandler };
