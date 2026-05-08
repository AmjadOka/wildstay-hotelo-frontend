import { useAuthStore } from "../store/auth.store";
import { useMe } from "../api/auth.query";
import { UserRole } from "@/lib/graphql/gql.types";

export function useAuth() {
  const store = useAuthStore();
  const { data: me, isLoading } = useMe();

  const user = me ?? store.user;
  const isManager = user?.role === UserRole.MANAGER;
  const isEmployee = user?.role === UserRole.EMPLOYEE || isManager;
  const isGuest = user?.role === UserRole.GUEST;

  return {
    user,
    isAuthenticated: store.isAuthenticated,
    isLoading,
    isManager,
    isEmployee,
    isGuest,
    clearAuth: store.logout,
  };
}
