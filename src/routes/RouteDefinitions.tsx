import { Navigate, Route, Routes } from "react-router-dom";
import { RouteConstants } from "@/routes/RouteConstants";
import ProtectedRoute from "@/routes/ProtectedRoute";
import PublicRoute from "@/routes/PublicRoute";

import Login from "@/feature/auth/login";
import Register from "@/feature/auth/register";
import Home from "@/feature/home";
import Game from "@/feature/game";
import Results from "@/feature/results";
import AuthContainer from "@/app/wrapper";

function RouteDefinitions() {
  return (
    <AuthContainer>
      <Routes>
        {/* Public Routes - Only accessible when NOT logged in */}
        <Route
          path={RouteConstants.AUTH.LOGIN}
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path={RouteConstants.AUTH.REGISTER}
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        {/* Protected Routes - Only accessible when logged in */}
        <Route
          path={RouteConstants.HOME.ROOT}
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path={RouteConstants.GAME.PLAY}
          element={
            <ProtectedRoute>
              <Game />
            </ProtectedRoute>
          }
        />
        <Route
          path={RouteConstants.GAME.RESULTS}
          element={
            <ProtectedRoute>
              <Results />
            </ProtectedRoute>
          }
        />

        {/* Default Redirect */}
        <Route path="/" element={<Navigate to={RouteConstants.AUTH.LOGIN} replace />} />
        <Route path="*" element={<Navigate to={RouteConstants.HOME.ROOT} replace />} />
      </Routes>
    </AuthContainer>
  );
}

export default RouteDefinitions;
