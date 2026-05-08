import { useQuery } from '@tanstack/react-query';
import { gqlFetcher } from '@/lib/graphql/fetcher';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { FIND_ALL_USERS_QUERY, GET_USER_QUERY } from './users.gql';
import type { User, UserQueryInput, UsersResponse } from '@/lib/graphql/gql.types';

export function useUsers(query?: UserQueryInput) {
  return useQuery({
    queryKey: queryKeys.users.list(query),
    queryFn: () =>
      gqlFetcher<{ findAllUsers: UsersResponse }>({
        query: FIND_ALL_USERS_QUERY,
        variables: { query },
      }).then((d) => d.findAllUsers),
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () =>
      gqlFetcher<{ getUser: User }>({ query: GET_USER_QUERY, variables: { input: id } }).then(
        (d) => d.getUser,
      ),
    enabled: !!id,
  });
}
