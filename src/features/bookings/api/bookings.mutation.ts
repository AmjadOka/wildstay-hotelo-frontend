import { useMutation, useQueryClient } from '@tanstack/react-query';
import { gqlFetcher } from '@/lib/graphql/fetcher';
import { queryKeys } from '@/lib/react-query/queryKeys';
import {
  CREATE_BOOKING_MUTATION,
  UPDATE_BOOKING_MUTATION,
  CANCEL_BOOKING_MUTATION,
  CONFIRM_BOOKING_MUTATION,
  CHECK_IN_MUTATION,
  CHECK_OUT_MUTATION,
  MARK_NO_SHOW_MUTATION,
} from './bookings.gql';
import type {
  BookingResponse,
  CreateBookingInput,
  DeleteResponse,
  UpdateBookingInput,
} from '@/lib/graphql/gql.types';

function useInvalidateBookings() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: queryKeys.bookings.all() });
  };
}

export function useCreateBooking() {
  const invalidate = useInvalidateBookings();

  return useMutation({
    mutationFn: (input: CreateBookingInput) =>
      gqlFetcher<{ createBooking: BookingResponse }>({
        query: CREATE_BOOKING_MUTATION,
        variables: { input },
      }).then((d) => d.createBooking),
    onSuccess: invalidate,
  });
}

export function useUpdateBooking() {
  const invalidate = useInvalidateBookings();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateBookingInput }) =>
      gqlFetcher<{ updateBooking: BookingResponse }>({
        query: UPDATE_BOOKING_MUTATION,
        variables: { id, input },
      }).then((d) => d.updateBooking),
    onSuccess: invalidate,
  });
}

export function useCancelBooking() {
  const invalidate = useInvalidateBookings();

  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) =>
      gqlFetcher<{ cancelBooking: DeleteResponse }>({
        query: CANCEL_BOOKING_MUTATION,
        variables: { id, reason },
      }).then((d) => d.cancelBooking),
    onSuccess: invalidate,
  });
}

export function useConfirmBooking() {
  const invalidate = useInvalidateBookings();

  return useMutation({
    mutationFn: (id: string) =>
      gqlFetcher<{ confirmBooking: BookingResponse }>({
        query: CONFIRM_BOOKING_MUTATION,
        variables: { id },
      }).then((d) => d.confirmBooking),
    onSuccess: invalidate,
  });
}

export function useCheckIn() {
  const invalidate = useInvalidateBookings();

  return useMutation({
    mutationFn: (id: string) =>
      gqlFetcher<{ checkIn: BookingResponse }>({
        query: CHECK_IN_MUTATION,
        variables: { id },
      }).then((d) => d.checkIn),
    onSuccess: invalidate,
  });
}

export function useCheckOut() {
  const invalidate = useInvalidateBookings();

  return useMutation({
    mutationFn: (id: string) =>
      gqlFetcher<{ checkOut: BookingResponse }>({
        query: CHECK_OUT_MUTATION,
        variables: { id },
      }).then((d) => d.checkOut),
    onSuccess: invalidate,
  });
}

export function useMarkNoShow() {
  const invalidate = useInvalidateBookings();

  return useMutation({
    mutationFn: (id: string) =>
      gqlFetcher<{ markNoShow: BookingResponse }>({
        query: MARK_NO_SHOW_MUTATION,
        variables: { id },
      }).then((d) => d.markNoShow),
    onSuccess: invalidate,
  });
}
