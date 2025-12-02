interface UserData {
  id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  profilePicture?: string;
  birthdate?: string;
  phoneNumber?: string;
  permissions: number[];
  role?: string;
}

export interface PartnerUser {
  id: string;
  name: string;
  email: string;
  role: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export type { UserData };
