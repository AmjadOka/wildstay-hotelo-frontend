import { useQuery } from '@tanstack/react-query';
import { gqlFetcher } from '@/lib/graphql/fetcher';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { FIND_ME_QUERY } from './auth.gql';
import type { User } from '@/lib/graphql/gql.types';
import { useAuthStore } from '../store/auth.store';

export function useMe() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: queryKeys.auth.me(),
    queryFn: () => gqlFetcher<{ findMe: User }>({ query: FIND_ME_QUERY }).then((d) => d.findMe),
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 10,
  });
}
