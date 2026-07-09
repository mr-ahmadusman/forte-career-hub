import { Navigate, useLocation } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute({
  children,
  role,
}: {
  children: ReactNode;
  role?: "user" | "admin";
}) {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-azure-light border-t-azure-dark" />
      </div>
    );
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" search={{ redirect: location.href }} />;
  }
  if (role && user?.role !== role) {
    return <Navigate to={user?.role === "admin" ? "/admin/dashboard" : "/dashboard"} />;
  }
  return <>{children}</>;
}
