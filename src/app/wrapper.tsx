import { useEffect, useState, type ReactNode } from "react";

import { type userStoreType, useUserStore } from "@/store/user";
import Spinner from "@/components/spinner/Spinner";

interface AuthContainerProps {
  children: ReactNode;
}

/**
 * AuthContainer - Wrapper that initializes authentication state
 * Shows a loading spinner while checking auth status
 * Route guards (ProtectedRoute/PublicRoute) handle the actual access control
 */
function AuthContainer({ children }: AuthContainerProps) {
  const { userDetails, fetchAuthStatus } = useUserStore(
    (state: userStoreType) => state
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (userDetails === null) {
        try {
          await fetchAuthStatus();
        } catch (error) {
          console.warn("Auth check failed:", error);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <Spinner size="md" color="border-blue-500" />
      </div>
    );
  }

  return children;
}

export default AuthContainer;
