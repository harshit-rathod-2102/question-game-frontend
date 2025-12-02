import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginHandler } from "@/api/auth";
import { type LoginFormState } from "@/common/interfaces/auth";
import { type userType } from "@/store/user";
import { ToastConstants } from "@/utils/constants";
import { showToast } from "@/utils/toast/showToast";
import { RouteConstants } from "@/routes/RouteConstants";
import { extractErrorMessage } from "@/utils/extractErrorMessage";

type UseLoginFormProps = {
  setUserDetails: (data: userType) => void;
};

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const useLoginForm = ({ setUserDetails }: UseLoginFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string>("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormState>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormState) => {
    setApiError("");
    setIsLoading(true);

    try {
      const response = await loginHandler({
        ...data,
        platform: "web",
      });

      if (response?.success && response.data) {
        setUserDetails(response.data.user);
        showToast(ToastConstants.SUCCESS, "Login successful! Welcome back!");
        navigate(RouteConstants.HOME.ROOT);
      } else {
        setApiError("Invalid credentials");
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
  };
};
