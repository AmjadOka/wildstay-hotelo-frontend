# WildStay — Cabin Management Frontend

> React 18 · TypeScript · Vite · React Query v5 · Zustand · GraphQL · Tailwind CSS · MSW · Vitest

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set your GraphQL endpoint
cp .env.example .env
# Edit VITE_GQL_URL=http://localhost:3000/graphql

# 3. Run dev server
npm run dev

# 4. Run tests
npm test
```

---

## Architecture

```
src/
├── app/
│   ├── layouts/          # AppLayout — sidebar + outlet
│   ├── providers/        # QueryClient + AuthProvider + Toaster
│   └── router/           # createBrowserRouter with RBAC guards
│
├── lib/
│   ├── graphql/
│   │   ├── fetcher.ts    # GQL fetch with auth + token refresh
│   │   └── gql.types.ts  # All types from schema (enums, entities, inputs)
│   └── react-query/
│       ├── queryClient.ts
│       └── queryKeys.ts  # Centralized hierarchical key factory
│
├── features/
│   ├── auth/             # Login, SignUp, ForgotPassword, Profile
│   │   ├── api/          # GQL docs, query, mutations
│   │   ├── store/        # Zustand store (persisted)
│   │   ├── hooks/        # useAuth, useRequireAuth
│   │   └── context/      # AuthProvider
│   │
│   ├── cabins/           # Cabin list, detail, CRUD
│   │   ├── api/          # GQL + queries + mutations (optimistic)
│   │   ├── hooks/        # useCabinsFilters
│   │   └── pages/        # CabinsPage, CabinDetailPage
│   │
│   ├── bookings/         # All booking management
│   │   ├── api/          # All 7 status mutations
│   │   ├── components/   # CreateBookingModal, StatusBadge
│   │   ├── hooks/        # useBookingsFilters
│   │   └── pages/        # BookingsPage, BookingDetailPage, MyBookingsPage
│   │
│   ├── users/            # Manager user table + edit
│   ├── reviews/          # Manager review table + cabin reviews
│   └── settings/         # App-wide settings (optimistic)
│
├── shared/
│   ├── components/       # Button, Input, Modal, Table, Badge, Pagination…
│   ├── hooks/            # useDebounce, usePagination, useLocalStorage
│   └── utils/            # formatCurrency, formatDate, status labels/colors
│
└── test/
    ├── mocks/            # MSW handlers + server + browser worker
    ├── setup.ts          # Vitest setup
    ├── utils.tsx          # customRender with all providers
    ├── auth.test.tsx
    └── cabins.test.tsx
```

---

## RBAC

| Route        | GUEST | EMPLOYEE | MANAGER |
| ------------ | ----- | -------- | ------- |
| /dashboard   | -     | ✓        | ✓       |
| /cabins      | ✓     | ✓        | ✓       |
| /my-bookings | ✓     | —        | —       |
| /bookings    | —     | ✓        | ✓       |
| /users       | —     | —        | ✓       |
| /reviews     | —     | —        | ✓       |
| /settings    | —     | —        | ✓       |

---

## Key Patterns

### Optimistic UI

Cabins delete, review update/delete, and settings update all use `onMutate` → rollback on `onError`.

### Token Refresh

`fetcher.ts` catches `UNAUTHENTICATED` GraphQL errors, calls `refreshToken` mutation automatically, and retries the original request.

### Cache Normalization

`queryKeys.ts` uses a hierarchical factory so `invalidateQueries({ queryKey: queryKeys.cabins.all() })` invalidates all cabin queries (list + detail).

### File Upload

Avatar and cabin image uploads use the `multipart/form-data` GraphQL Upload spec (Apollo Server compatible).

---

## Environment Variables

| Variable       | Default                         | Description  |
| -------------- | ------------------------------- | ------------ |
| `VITE_GQL_URL` | `http://localhost:3000/graphql` | GQL endpoint |

---

## Scripts

| Command                 | Description                   |
| ----------------------- | ----------------------------- |
| `npm run dev`           | Start Vite dev server         |
| `npm run build`         | Type-check + production build |
| `npm test`              | Vitest watch mode             |
| `npm run test:ui`       | Vitest browser UI             |
| `npm run test:coverage` | Coverage report               |
| `npm run type-check`    | tsc --noEmit                  |
