import { createContext, useContext, type ReactNode } from 'react';
import { useMe } from '../api/auth.query';
import { useAuthStore } from '../store/auth.store';
import type { User } from '@/lib/graphql/gql.types';
import { UserRole } from '@/lib/graphql/gql.types';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isManager: boolean;
  isEmployee: boolean;
  isGuest: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const store = useAuthStore();
  const { data: me, isLoading } = useMe();

  const user = me ?? store.user;
  const isManager = user?.role === UserRole.MANAGER;
  const isEmployee = user?.role === UserRole.EMPLOYEE || isManager;
  const isGuest = user?.role === UserRole.GUEST;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: store.isAuthenticated,
        isLoading,
        isManager,
        isEmployee,
        isGuest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
}
