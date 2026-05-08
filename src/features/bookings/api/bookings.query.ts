import { useQuery } from '@tanstack/react-query';
import { gqlFetcher } from '@/lib/graphql/fetcher';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { MY_BOOKINGS_QUERY, ALL_BOOKINGS_QUERY, BOOKING_QUERY } from './bookings.gql';
import type { BookingListResponse, BookingQueryInput, BookingResponse } from '@/lib/graphql/gql.types';
import { useAuthStore } from '@/features/auth/store/auth.store';

export function useMyBookings() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: queryKeys.bookings.my(),
    queryFn: () =>
      gqlFetcher<{ myBookings: BookingListResponse }>({ query: MY_BOOKINGS_QUERY }).then(
        (d) => d.myBookings,
      ),
    enabled: isAuthenticated,
  });
}

export function useAllBookings(query?: BookingQueryInput) {
  return useQuery({
    queryKey: queryKeys.bookings.list(query),
    queryFn: () =>
      gqlFetcher<{ allBookings: BookingListResponse }>({
        query: ALL_BOOKINGS_QUERY,
        variables: { query },
      }).then((d) => d.allBookings),
  });
}

export function useBooking(id: string) {
  return useQuery({
    queryKey: queryKeys.bookings.detail(id),
    queryFn: () =>
      gqlFetcher<{ booking: BookingResponse }>({ query: BOOKING_QUERY, variables: { id } }).then(
        (d) => d.booking,
      ),
    enabled: !!id,
  });
}
