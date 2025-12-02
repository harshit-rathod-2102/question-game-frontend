import { Navigate, useLocation } from "react-router-dom";
import { useUserStore } from "@/store/user";
import { RouteConstants } from "@/routes/RouteConstants";

interface PublicRouteProps {
  children: React.ReactNode;
}

interface LocationState {
  from?: {
    pathname: string;
  };
}

/**
 * PublicRoute - Wrapper for routes that should not be accessible when authenticated
 * Redirects to dashboard if user is already logged in
 */
function PublicRoute({ children }: PublicRouteProps) {
  const { userDetails } = useUserStore();
  const location = useLocation();
  const state = location.state as LocationState;

  if (userDetails) {
    // Redirect to the page they came from, or dashboard
    const redirectTo = state?.from?.pathname || RouteConstants.HOME.ROOT;
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
}

export default PublicRoute;

