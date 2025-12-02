import { useState } from "react";
import { type userStoreType, useUserStore } from "@/store/user";
import { useRegisterForm } from "../hooks/useRegisterForm";
import { Input, InputLabel } from "@/components/form";

const RegisterForm = () => {
  const setUserDetails = useUserStore(
    (state: userStoreType) => state.setUserDetails
  );

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const { register, handleSubmit, errors, isLoading, apiError, setValue } =
    useRegisterForm({
      setUserDetails,
    });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("profilePicture", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {apiError && (
        <div className="p-3 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
          {apiError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <div>
          <InputLabel htmlFor="firstName" required>
            First Name
          </InputLabel>
          <Input
            id="firstName"
            type="text"
            placeholder="First name"
            error={errors?.firstName?.message}
            {...register("firstName")}
          />
        </div>

        <div>
          <InputLabel htmlFor="lastName" required>
            Last Name
          </InputLabel>
          <Input
            id="lastName"
            type="text"
            placeholder="Last name"
            error={errors?.lastName?.message}
            {...register("lastName")}
          />
        </div>
      </div>

      <div>
        <InputLabel htmlFor="email" required>
          Email
        </InputLabel>
        <Input
          id="email"
          type="email"
          placeholder="Enter your email"
          error={errors?.email?.message}
          {...register("email")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <div>
          <InputLabel htmlFor="phoneNumber" required>
            Phone Number
          </InputLabel>
          <Input
            id="phoneNumber"
            type="tel"
            placeholder="+1 234 567 8900"
            error={errors?.phoneNumber?.message}
            {...register("phoneNumber")}
          />
        </div>

        <div>
          <InputLabel htmlFor="birthdate" required>
            Birthdate
          </InputLabel>
          <Input
            id="birthdate"
            type="date"
            max={new Date().toISOString().split("T")[0]}
            error={errors?.birthdate?.message}
            {...register("birthdate")}
          />
        </div>
      </div>

      {/* Profile Picture Upload */}
      <div className="min-h-[88px]">
        <InputLabel htmlFor="profilePicture">Profile Picture</InputLabel>
        <div className="flex items-center gap-4">
          {previewUrl && (
            <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
              <img
                src={previewUrl}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="flex-1">
            <input
              id="profilePicture"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
        </div>
        <div className="h-5 mt-1">
          {errors?.profilePicture?.message && (
            <p className="text-sm text-red-500 leading-tight">
              {errors.profilePicture.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <div>
          <InputLabel htmlFor="password" required>
            Password
          </InputLabel>
          <Input
            id="password"
            type="password"
            placeholder="Password"
            error={errors?.password?.message}
            {...register("password")}
          />
        </div>

        <div>
          <InputLabel htmlFor="confirmPassword" required>
            Confirm Password
          </InputLabel>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Confirm password"
            error={errors?.confirmPassword?.message}
            {...register("confirmPassword")}
          />
        </div>
      </div>

      <div className="bg-gray-50 rounded p-3 text-xs text-gray-600">
        <p className="font-medium mb-1">Password requirements:</p>
        <ul className="list-disc list-inside space-y-0.5">
          <li>At least 8 characters</li>
          <li>One uppercase letter</li>
          <li>One lowercase letter</li>
          <li>One number</li>
        </ul>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
};

export default RegisterForm;
