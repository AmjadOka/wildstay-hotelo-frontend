import type {
  BookingQueryInput,
  CabinQueryInput,
  ReviewQueryInput,
  UserQueryInput,
} from '@/lib/graphql/gql.types';

export const queryKeys = {
  // ── Auth ──────────────────────────────────────────────────────────────────
  auth: {
    me: () => ['auth', 'me'] as const,
  },

  // ── Cabins ────────────────────────────────────────────────────────────────
  cabins: {
    all: () => ['cabins'] as const,
    list: (query?: CabinQueryInput) => ['cabins', 'list', query ?? {}] as const,
    detail: (id: string) => ['cabins', 'detail', id] as const,
  },

  // ── Users ─────────────────────────────────────────────────────────────────
  users: {
    all: () => ['users'] as const,
    list: (query?: UserQueryInput) => ['users', 'list', query ?? {}] as const,
    detail: (id: string) => ['users', 'detail', id] as const,
  },

  // ── Bookings ──────────────────────────────────────────────────────────────
  bookings: {
    all: () => ['bookings'] as const,
    list: (query?: BookingQueryInput) => ['bookings', 'list', query ?? {}] as const,
    detail: (id: string) => ['bookings', 'detail', id] as const,
    my: () => ['bookings', 'my'] as const,
  },

  // ── Reviews ───────────────────────────────────────────────────────────────
  reviews: {
    all: () => ['reviews'] as const,
    byCabin: (cabinId: string, query?: ReviewQueryInput) =>
      ['reviews', 'cabin', cabinId, query ?? {}] as const,
    my: (query?: ReviewQueryInput) => ['reviews', 'my', query ?? {}] as const,
    list: (query?: ReviewQueryInput) => ['reviews', 'list', query ?? {}] as const,
  },

  // ── Settings ──────────────────────────────────────────────────────────────
  settings: {
    all: () => ['settings'] as const,
  },
} as const;
