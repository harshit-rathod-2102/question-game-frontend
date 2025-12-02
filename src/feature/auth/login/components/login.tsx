import { type userStoreType, useUserStore } from "@/store/user";
import { useLoginForm } from "../hooks/useLoginForm";
import { Input, InputLabel } from "@/components/form";

const LoginForm = () => {
  const setUserDetails = useUserStore(
    (state: userStoreType) => state.setUserDetails
  );

  const { register, handleSubmit, errors, isLoading, apiError } = useLoginForm({
    setUserDetails,
  });

  return (
    <form onSubmit={handleSubmit}>
      {apiError && (
        <div className="p-3 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
          {apiError}
        </div>
      )}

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

      <div>
        <InputLabel htmlFor="password" required>
          Password
        </InputLabel>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          error={errors?.password?.message}
          {...register("password")}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
};

export default LoginForm;
