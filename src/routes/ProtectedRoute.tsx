import { Navigate, useLocation } from "react-router-dom";
import { useUserStore } from "@/store/user";
import { RouteConstants } from "@/routes/RouteConstants";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * ProtectedRoute - Wrapper for routes that require authentication
 * Redirects to login if user is not authenticated
 */
function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { userDetails } = useUserStore();
  const location = useLocation();

  if (!userDetails) {
    // Redirect to login page, but save the attempted location
    return <Navigate to={RouteConstants.AUTH.LOGIN} state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;

