import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { registerHandler } from "@/api/auth";
import { type userType } from "@/store/user";
import { ToastConstants } from "@/utils/constants";
import { showToast } from "@/utils/toast/showToast";
import { RouteConstants } from "@/routes/RouteConstants";
import { extractErrorMessage } from "@/utils/extractErrorMessage";

type UseRegisterFormProps = {
  setUserDetails: (data: userType) => void;
};

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

// Phone number validation - accepts common formats
const phoneRegex = /^(\+?\d{1,3}[-.\s]?)?(\(?\d{2,4}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{3,4}$/;

const registerSchema = z
  .object({
    firstName: z
      .string()
      .min(1, "First name is required")
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name must be less than 50 characters")
      .regex(/^[a-zA-Z\s'-]+$/, "First name can only contain letters"),
    lastName: z
      .string()
      .min(1, "Last name is required")
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name must be less than 50 characters")
      .regex(/^[a-zA-Z\s'-]+$/, "Last name can only contain letters"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    profilePicture: z
      .instanceof(File)
      .optional()
      .refine(
        (file) => !file || file.size <= MAX_FILE_SIZE,
        "Max file size is 5MB"
      )
      .refine(
        (file) => !file || ACCEPTED_IMAGE_TYPES.includes(file.type),
        "Only .jpg, .jpeg, .png and .webp formats are supported"
      ),
    birthdate: z
      .string()
      .min(1, "Birthdate is required")
      .refine((date) => {
        const birthDate = new Date(date);
        return !isNaN(birthDate.getTime());
      }, "Please enter a valid date")
      .refine((date) => {
        const birthDate = new Date(date);
        const today = new Date();
        return birthDate <= today;
      }, "Birthdate cannot be in the future")
      .refine((date) => {
        const birthDate = new Date(date);
        const today = new Date();
        const minDate = new Date();
        minDate.setFullYear(today.getFullYear() - 120);
        return birthDate >= minDate;
      }, "Please enter a valid birthdate")
      .refine((date) => {
        const birthDate = new Date(date);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        return age >= 13;
      }, "You must be at least 13 years old"),
    phoneNumber: z
      .string()
      .min(1, "Phone number is required")
      .min(10, "Phone number must be at least 10 digits")
      .max(15, "Phone number must be less than 15 digits")
      .refine((phone) => {
        // Remove all non-digit characters for length check
        const digitsOnly = phone.replace(/\D/g, "");
        return digitsOnly.length >= 10 && digitsOnly.length <= 15;
      }, "Phone number must have 10-15 digits")
      .refine((phone) => phoneRegex.test(phone), "Please enter a valid phone number"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export const useRegisterForm = ({ setUserDetails }: UseRegisterFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string>("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      birthdate: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onBlur", // Validate on blur for better UX
  });

  const onSubmit = async (data: RegisterFormData) => {
    setApiError("");
    setIsLoading(true);

    try {
      const { confirmPassword: _, profilePicture, ...restData } = data;

      const response = await registerHandler({
        ...restData,
        profilePicture: profilePicture || undefined,
        platform: "web",
      });

      if (response?.success && response.data) {
        setUserDetails(response.data.user);
        showToast(ToastConstants.SUCCESS, "Registration successful! Welcome to MathQuest!");
        reset();
        navigate(RouteConstants.HOME.ROOT);
      } else {
        setApiError("Registration failed. Please try again.");
      }
    } catch (error) {
      setApiError(extractErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isLoading,
    apiError,
    setValue,
  };
};
