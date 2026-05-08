import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './useAuth';
import { UserRole } from '@/lib/graphql/gql.types';

interface Options {
  requiredRole?: UserRole | UserRole[];
  redirectTo?: string;
}

export function useRequireAuth({ requiredRole, redirectTo = '/login' }: Options = {}) {
  const { isAuthenticated, user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      navigate(redirectTo, { replace: true });
      return;
    }

    if (requiredRole && user) {
      const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
      if (!roles.includes(user.role)) {
        navigate('/unauthorized', { replace: true });
      }
    }
  }, [isAuthenticated, isLoading, user, requiredRole, redirectTo, navigate]);

  return { isAuthenticated, user, isLoading };
}
