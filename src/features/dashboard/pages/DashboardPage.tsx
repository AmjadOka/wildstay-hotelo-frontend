import { Navigate } from "react-router-dom";
import { useAllBookings } from "@/features/bookings/api/bookings.query";
import { useCabins } from "@/features/cabins/api/cabins.query";
import { useUsers } from "@/features/users";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { BookingStatus, PaymentStatus } from "@/lib/graphql/gql.types";
import {
  formatCurrency,
  formatDate,
  BOOKING_STATUS_COLOR,
  BOOKING_STATUS_LABEL,
} from "@/shared/utils/format";
import { BedDouble, Users, CalendarCheck, TrendingUp } from "lucide-react";
import { Spinner } from "@/shared/components";
import UnauthorizedPage from "@/shared/pages/UnauthorizedPage";

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-stone-500">{label}</p>
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${color}`}
        >
          <Icon size={18} />
        </span>
      </div>
      <p className="text-3xl font-bold text-stone-900">{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  // — Guard: only employees and managers may view the dashboard
  const { isEmployee, isManager, isLoading } = useAuth();

  if (isLoading) return <Spinner />;

  // Guests get redirected to cabins (public listing)
  if (!isEmployee && !isManager) return <UnauthorizedPage />;

  return <DashboardContent />;
}

function DashboardContent() {
  const { data: bookingsData } = useAllBookings({ limit: 100 });
  const { data: cabinsData } = useCabins({ limit: 1 });
  const { data: usersData } = useUsers({ limit: 1 });

  const bookings = bookingsData?.data ?? [];
  const totalRevenue = bookings
    .filter((b) => b.isPaid)
    .reduce((s, b) => s + b.totalPrice, 0);
  const checkedIn = bookings.filter(
    (b) => b.status === BookingStatus.CHECKED_IN
  ).length;

  const recent = bookings.slice(0, 8);

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-stone-900">Dashboard</h1>

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Cabins"
          value={cabinsData?.meta.total ?? "—"}
          icon={BedDouble}
          color="bg-teal-50 text-teal-600"
        />
        <StatCard
          label="Total Users"
          value={usersData?.meta.total ?? "—"}
          icon={Users}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Total Bookings"
          value={bookingsData?.meta?.total ?? "—"}
          icon={CalendarCheck}
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          label="Revenue (Paid)"
          value={formatCurrency(totalRevenue)}
          icon={TrendingUp}
          color="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Quick stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Currently Checked In",
            value: checkedIn,
            color: "text-green-600",
          },
          {
            label: "Pending Bookings",
            value: bookings.filter((b) => b.status === BookingStatus.PENDING)
              .length,
            color: "text-yellow-600",
          },
          {
            label: "Confirmed",
            value: bookings.filter(
              (b) => b.paymentStatus === PaymentStatus.PAID
            ).length,
            color: "text-blue-600",
          },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="rounded-xl border border-stone-200 bg-white px-5 py-4 shadow-sm"
          >
            <p className="text-sm text-stone-500">{label}</p>
            <p className={`mt-1 text-2xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="border-b border-stone-100 px-6 py-4">
          <h2 className="font-semibold text-stone-800">Recent Bookings</h2>
        </div>
        <div className="divide-y divide-stone-50">
          {recent.length === 0 ? (
            <p className="px-6 py-8 text-center text-stone-400">
              No bookings yet
            </p>
          ) : (
            recent.map((b) => (
              <div key={b.id} className="flex items-center gap-4 px-6 py-4">
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-stone-800">
                    {b.guest?.fullName ?? "Guest"}
                  </p>
                  <p className="text-xs text-stone-400">
                    {b.cabin?.name} · {formatDate(b.startDate)} →{" "}
                    {formatDate(b.endDate)}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    BOOKING_STATUS_COLOR[b.status]
                  }`}
                >
                  {BOOKING_STATUS_LABEL[b.status]}
                </span>
                <p className="text-sm font-semibold text-stone-700">
                  {formatCurrency(b.totalPrice)}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
