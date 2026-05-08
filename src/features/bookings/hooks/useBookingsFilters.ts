import { useState, useCallback } from 'react';
import type { BookingQueryInput } from '@/lib/graphql/gql.types';
import { BookingStatus } from '@/lib/graphql/gql.types';

const DEFAULT_FILTERS: BookingQueryInput = {
  page: 1,
  limit: 15,
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export function useBookingsFilters() {
  const [filters, setFilters] = useState<BookingQueryInput>(DEFAULT_FILTERS);

  const setPage = useCallback((page: number) => setFilters((f) => ({ ...f, page })), []);

  const setSearch = useCallback(
    (search: string) => setFilters((f) => ({ ...f, search: search || undefined, page: 1 })),
    [],
  );

  const setStatus = useCallback(
    (status: BookingStatus | '') =>
      setFilters((f) => ({ ...f, status: status || undefined, page: 1 })),
    [],
  );

  const setCabin = useCallback(
    (cabinId: string) => setFilters((f) => ({ ...f, cabinId: cabinId || undefined, page: 1 })),
    [],
  );

  const setGuest = useCallback(
    (guestId: string) => setFilters((f) => ({ ...f, guestId: guestId || undefined, page: 1 })),
    [],
  );

  const setSort = useCallback(
    (sortBy: string, sortOrder: 'asc' | 'desc' = 'desc') =>
      setFilters((f) => ({ ...f, sortBy, sortOrder })),
    [],
  );

  const setDateRange = useCallback(
    (startDate?: string, endDate?: string) =>
      setFilters((f) => ({ ...f, startDate, endDate, page: 1 })),
    [],
  );

  const reset = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  return {
    filters,
    setPage,
    setSearch,
    setStatus,
    setCabin,
    setGuest,
    setSort,
    setDateRange,
    reset,
  };
}
