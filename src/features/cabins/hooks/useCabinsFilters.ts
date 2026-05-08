import { useState, useCallback } from 'react';
import type { CabinQueryInput } from '@/lib/graphql/gql.types';

const DEFAULT_FILTERS: CabinQueryInput = {
  page: 1,
  limit: 10,
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export function useCabinsFilters() {
  const [filters, setFilters] = useState<CabinQueryInput>(DEFAULT_FILTERS);

  const setPage = useCallback((page: number) => setFilters((f) => ({ ...f, page })), []);

  const setSearch = useCallback(
    (search: string) => setFilters((f) => ({ ...f, search: search || undefined, page: 1 })),
    [],
  );

  const setSort = useCallback(
    (sortBy: string, sortOrder: 'asc' | 'desc' = 'asc') =>
      setFilters((f) => ({ ...f, sortBy, sortOrder })),
    [],
  );

  const setCapacity = useCallback(
    (minCapacity?: number) => setFilters((f) => ({ ...f, minCapacity, page: 1 })),
    [],
  );

  const setPriceRange = useCallback(
    (minPrice?: number, maxPrice?: number) =>
      setFilters((f) => ({ ...f, minPrice, maxPrice, page: 1 })),
    [],
  );

  const reset = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  return { filters, setPage, setSearch, setSort, setCapacity, setPriceRange, reset };
}
