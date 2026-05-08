import { useState, useCallback } from 'react';
import type { UserQueryInput } from '@/lib/graphql/gql.types';
import { UserRole } from '@/lib/graphql/gql.types';

const DEFAULT_FILTERS: UserQueryInput = {
  page: 1,
  limit: 15,
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export function useUsersFilters() {
  const [filters, setFilters] = useState<UserQueryInput>(DEFAULT_FILTERS);

  const setPage  = useCallback((page: number) => setFilters((f) => ({ ...f, page })), []);
  const setSearch = useCallback((search: string) => setFilters((f) => ({ ...f, search: search || undefined, page: 1 })), []);
  const setRole  = useCallback((role: UserRole | '') => setFilters((f) => ({ ...f, role: role || undefined, page: 1 })), []);
  const setActive = useCallback((active?: boolean) => setFilters((f) => ({ ...f, active, page: 1 })), []);
  const setSort  = useCallback((sortBy: string, sortOrder: 'asc' | 'desc' = 'asc') => setFilters((f) => ({ ...f, sortBy, sortOrder })), []);
  const reset    = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  return { filters, setPage, setSearch, setRole, setActive, setSort, reset };
}
