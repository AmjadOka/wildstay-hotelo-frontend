import { useQuery } from "@tanstack/react-query";
import { gqlFetcher } from "@/lib/graphql/fetcher";
import { queryKeys } from "@/lib/react-query/queryKeys";
import {
  CABIN_REVIEWS_QUERY,
  MY_REVIEWS_QUERY,
  ALL_REVIEWS_QUERY,
} from "./reviews.gql";
import type {
  ReviewListResponse,
  ReviewQueryInput,
} from "@/lib/graphql/gql.types";

export function useCabinReviews(cabinId: string, query?: ReviewQueryInput) {
  return useQuery({
    queryKey: queryKeys.reviews.byCabin(cabinId, query),
    queryFn: () =>
      gqlFetcher<{ cabinReviews: ReviewListResponse }>({
        query: CABIN_REVIEWS_QUERY,
        variables: { cabinId, query },
      }).then((d) => d.cabinReviews),
    enabled: !!cabinId,
  });
}

export function useMyReviews(query?: ReviewQueryInput) {
  return useQuery({
    queryKey: queryKeys.reviews.my(query),
    queryFn: () =>
      gqlFetcher<{ myReviews: ReviewListResponse }>({
        query: MY_REVIEWS_QUERY,
        variables: { query },
      }).then((d) => d.myReviews.data.data),
  });
}

export function useAllReviews(query?: ReviewQueryInput) {
  return useQuery({
    queryKey: queryKeys.reviews.list(query),
    queryFn: () =>
      gqlFetcher<{ reviews: ReviewListResponse }>({
        query: ALL_REVIEWS_QUERY,
        variables: { query },
      }).then((d) => d.reviews),
  });
}
