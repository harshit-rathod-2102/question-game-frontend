export interface LoginPayload {
  email: string;
  password: string;
  platform: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  profilePicture?: File;
  birthdate: string;
  phoneNumber: string;
  password: string;
  platform: string;
}

export type LoginFormState = {
  email: string;
  password: string;
};

export type RegisterFormState = {
  firstName: string;
  lastName: string;
  email: string;
  profilePicture?: File;
  birthdate: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
};
