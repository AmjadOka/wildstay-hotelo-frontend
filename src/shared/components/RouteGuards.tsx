import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { useAuth } from "@/features/auth/hooks/useAuth";

// ─── Require auth ─────────────────────────────────────────────────────────────
export function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
}

// ─── Require manager role ─────────────────────────────────────────────────────
export function ManagerRoute() {
  const { isManager, isLoading } = useAuth();
  if (isLoading) return null;
  if (!isManager) return <Navigate to="/unauthorized" replace />;
  return <Outlet />;
}

// ─── Require employee or manager ─────────────────────────────────────────────
export function EmployeeRoute() {
  const { isEmployee, isLoading } = useAuth();
  if (isLoading) return null;
  if (!isEmployee) return <Navigate to="/unauthorized" replace />;
  return <Outlet />;
}

// ─── Redirect authenticated users away from login/signup ─────────────────────
export function GuestOnlyRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (isAuthenticated) return <Navigate to="/cabins" replace />;
  return <Outlet />;
}
