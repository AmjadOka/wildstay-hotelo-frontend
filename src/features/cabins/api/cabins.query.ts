import { useQuery } from '@tanstack/react-query';
import { gqlFetcher } from '@/lib/graphql/fetcher';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { CABINS_QUERY, CABIN_QUERY } from './cabins.gql';
import type { Cabin, CabinQueryInput, CabinsResponse } from '@/lib/graphql/gql.types';

export function useCabins(query?: CabinQueryInput) {
  return useQuery({
    queryKey: queryKeys.cabins.list(query),
    queryFn: () =>
      gqlFetcher<{ cabins: CabinsResponse }>({ query: CABINS_QUERY, variables: { query } }).then(
        (d) => d.cabins,
      ),
  });
}

export function useCabin(id: string) {
  return useQuery({
    queryKey: queryKeys.cabins.detail(id),
    queryFn: () =>
      gqlFetcher<{ cabin: Cabin }>({ query: CABIN_QUERY, variables: { id } }).then((d) => d.cabin),
    enabled: !!id,
  });
}
