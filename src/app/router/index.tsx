import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import AppLayout from "@/app/layouts/AppLayout";
import {
  ProtectedRoute,
  ManagerRoute,
  EmployeeRoute,
  GuestOnlyRoute,
} from "@/shared/components/RouteGuards";
import { lazy, Suspense } from "react";

const Landing = lazy(() => import("@/shared/pages/LandingPage.tsx"));
const Login = lazy(() => import("@/features/auth/pages/LoginPage"));
const SignUp = lazy(() => import("@/features/auth/pages/SignUpPage"));
const ForgotPwd = lazy(
  () => import("@/features/auth/pages/ForgotPasswordPage")
);
const Dashboard = lazy(
  () => import("@/features/dashboard/pages/DashboardPage")
);
const CabinsPage = lazy(() => import("@/features/cabins/pages/CabinsPage"));
const CabinDetail = lazy(
  () => import("@/features/cabins/pages/CabinDetailPage")
);
const BookingsPage = lazy(
  () => import("@/features/bookings/pages/BookingsPage")
);
const MyBookings = lazy(
  () => import("@/features/bookings/pages/MyBookingsPage")
);
const BookingDetail = lazy(
  () => import("@/features/bookings/pages/BookingDetailPage")
);
const UsersPage = lazy(() => import("@/features/users/pages/UsersPage"));
const ReviewsPage = lazy(() => import("@/features/reviews/pages/ReviewsPage"));
const SettingsPage = lazy(
  () => import("@/features/settings/pages/SettingsPage")
);
const ProfilePage = lazy(() => import("@/features/auth/pages/ProfilePage"));
const Unauthorized = lazy(() => import("@/shared/pages/UnauthorizedPage"));
const NotFound = lazy(() => import("@/shared/pages/NotFoundPage"));

const Spin = () => (
  <div className="flex h-screen items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600" />
  </div>
);
function S({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<Spin />}>{children}</Suspense>;
}

const router = createBrowserRouter([
  // ── Public landing page (always accessible) ───────────────────────────────
  {
    path: "/",
    element: (
      <S>
        <Landing />
      </S>
    ),
  },

  // ── Guest-only auth pages (redirect if logged in) ─────────────────────────
  {
    element: <GuestOnlyRoute />,
    children: [
      {
        path: "/login",
        element: (
          <S>
            <Login />
          </S>
        ),
      },
      {
        path: "/signup",
        element: (
          <S>
            <SignUp />
          </S>
        ),
      },
      {
        path: "/forgot-password",
        element: (
          <S>
            <ForgotPwd />
          </S>
        ),
      },
    ],
  },

  // ── Authenticated app shell ───────────────────────────────────────────────
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: "/dashboard",
            element: (
              <S>
                <Dashboard />
              </S>
            ),
          },
          {
            path: "/cabins",
            element: (
              <S>
                <CabinsPage />
              </S>
            ),
          },
          {
            path: "/cabins/:id",
            element: (
              <S>
                <CabinDetail />
              </S>
            ),
          },
          {
            path: "/profile",
            element: (
              <S>
                <ProfilePage />
              </S>
            ),
          },
          {
            path: "/my-bookings",
            element: (
              <S>
                <MyBookings />
              </S>
            ),
          },

          // Employee+ routes
          {
            element: <EmployeeRoute />,
            children: [
              {
                path: "/bookings",
                element: (
                  <S>
                    <BookingsPage />
                  </S>
                ),
              },
              {
                path: "/bookings/:id",
                element: (
                  <S>
                    <BookingDetail />
                  </S>
                ),
              },
            ],
          },

          // Manager-only routes
          {
            element: <ManagerRoute />,
            children: [
              {
                path: "/users",
                element: (
                  <S>
                    <UsersPage />
                  </S>
                ),
              },
              {
                path: "/reviews",
                element: (
                  <S>
                    <ReviewsPage />
                  </S>
                ),
              },
              {
                path: "/settings",
                element: (
                  <S>
                    <SettingsPage />
                  </S>
                ),
              },
            ],
          },
        ],
      },
    ],
  },

  {
    path: "/unauthorized",
    element: (
      <S>
        <Unauthorized />
      </S>
    ),
  },
  {
    path: "*",
    element: (
      <S>
        <NotFound />
      </S>
    ),
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
