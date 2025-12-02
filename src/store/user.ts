import { fetchAuthStatus } from '@/api/auth';
import { getToken, removeToken } from '@/api/axiosInstance';
import { create } from 'zustand';

export type userType = {
  id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  profilePicture?: string;
  birthdate?: string;
  phoneNumber?: string;
  isVerified?: boolean;
  permissions: number[];
  role?: string;
  image?: string;
};

export type userStoreType = {
  userDetails: userType | null;
  setUserDetails: (userDetails: userType) => void;
  clearUserDetails: () => void;
  fetchAuthStatus: () => Promise<void>;
};

export const useUserStore = create<userStoreType>(set => ({
  userDetails: null,
  setUserDetails: (userDetails: userType) => set({ userDetails }),
  clearUserDetails: () => {
    removeToken();
    set({ userDetails: null });
  },
  fetchAuthStatus: async () => {
    // Check if we have a token first
    const token = getToken();
    if (!token) {
      set({ userDetails: null });
      return;
    }

    try {
      const response = await fetchAuthStatus();
      if (response?.success && response?.data) {
        set({ userDetails: response.data as userType });
      } else {
        set({ userDetails: null });
      }
    } catch (error) {
      console.warn('Auth status check failed:', error);
      set({ userDetails: null });
    }
  },
}));
