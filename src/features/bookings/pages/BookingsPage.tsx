import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAllBookings } from '../api/bookings.query';
import { useConfirmBooking, useCheckIn, useCheckOut, useCancelBooking, useMarkNoShow } from '../api/bookings.mutation';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { BookingStatus, BookingQueryInput } from '@/lib/graphql/gql.types';
import {
  formatCurrency, formatDate,
  BOOKING_STATUS_LABEL, BOOKING_STATUS_COLOR,
  PAYMENT_STATUS_LABEL, PAYMENT_STATUS_COLOR,
} from '@/shared/utils/format';
import toast from 'react-hot-toast';
import { Search, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useDebounce } from '@/shared/hooks';

const STATUS_OPTIONS = ['', ...Object.values(BookingStatus)];

export default function BookingsPage() {
  const { isManager } = useAuth();
  const [query, setQuery] = useState<BookingQueryInput>({ page: 1, limit: 15 });
  const [search, setSearchRaw] = useState('');
  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading } = useAllBookings({ ...query, search: debouncedSearch || undefined });
  const confirm   = useConfirmBooking();
  const checkIn   = useCheckIn();
  const checkOut  = useCheckOut();
  const cancel    = useCancelBooking();
  const noShow    = useMarkNoShow();

  const bookings = data?.data ?? [];
  const meta = data?.meta;

  const act = (fn: () => void) => fn();

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">Bookings</h1>
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input value={search} onChange={(e) => setSearchRaw(e.target.value)}
            placeholder="Search…"
            className="rounded-lg border border-stone-200 bg-white pl-9 pr-4 py-2 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100" />
        </div>
        <select
          onChange={(e) => setQuery((q) => ({ ...q, status: (e.target.value as BookingStatus) || undefined, page: 1 }))}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm outline-none">
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s ? BOOKING_STATUS_LABEL[s as BookingStatus] : 'All statuses'}</option>)}
        </select>
        <select
          onChange={(e) => setQuery((q) => ({ ...q, sortOrder: e.target.value as 'asc' | 'desc' }))}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm outline-none">
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white shadow-sm overflow-x-auto">
        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <div className="h-7 w-7 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />
          </div>
        ) : bookings.length === 0 ? (
          <p className="py-16 text-center text-stone-400">No bookings found</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-stone-100 bg-stone-50">
              <tr>
                {['Guest', 'Cabin', 'Dates', 'Nights', 'Total', 'Status', 'Payment', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-stone-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {bookings.map((b) => (
                <tr key={b.id} className="group hover:bg-stone-50/60">
                  <td className="px-4 py-3">
                    <p className="font-medium text-stone-800">{b.guest?.fullName ?? '—'}</p>
                    <p className="text-xs text-stone-400">{b.guest?.email}</p>
                  </td>
                  <td className="px-4 py-3 text-stone-600">{b.cabin?.name ?? b.cabinId}</td>
                  <td className="px-4 py-3 text-stone-600 whitespace-nowrap">
                    {formatDate(b.startDate, { month: 'short', day: 'numeric' })} →{' '}
                    {formatDate(b.endDate, { month: 'short', day: 'numeric' })}
                  </td>
                  <td className="px-4 py-3 text-stone-600">{b.numNights}</td>
                  <td className="px-4 py-3 font-semibold text-stone-800">{formatCurrency(b.totalPrice)}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${BOOKING_STATUS_COLOR[b.status]}`}>
                      {BOOKING_STATUS_LABEL[b.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${PAYMENT_STATUS_COLOR[b.paymentStatus]}`}>
                      {PAYMENT_STATUS_LABEL[b.paymentStatus]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link to={`/bookings/${b.id}`} className="rounded p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700">
                        <ExternalLink size={14} />
                      </Link>
                      {isManager && (
                        <>
                          {b.status === BookingStatus.PENDING && (
                            <button onClick={() => act(() => confirm.mutate(b.id, { onSuccess: () => toast.success('Confirmed'), onError: (e) => toast.error(e.message) }))}
                              className="rounded px-2 py-1 text-xs bg-blue-50 text-blue-600 hover:bg-blue-100">Confirm</button>
                          )}
                          {b.status === BookingStatus.CONFIRMED && (
                            <button onClick={() => act(() => checkIn.mutate(b.id, { onSuccess: () => toast.success('Checked in'), onError: (e) => toast.error(e.message) }))}
                              className="rounded px-2 py-1 text-xs bg-green-50 text-green-600 hover:bg-green-100">Check In</button>
                          )}
                          {b.status === BookingStatus.CHECKED_IN && (
                            <button onClick={() => act(() => checkOut.mutate(b.id, { onSuccess: () => toast.success('Checked out'), onError: (e) => toast.error(e.message) }))}
                              className="rounded px-2 py-1 text-xs bg-gray-50 text-gray-600 hover:bg-gray-100">Check Out</button>
                          )}
                          {[BookingStatus.PENDING, BookingStatus.CONFIRMED].includes(b.status) && (
                            <button onClick={() => {
                              const reason = prompt('Cancel reason (optional):') ?? undefined;
                              cancel.mutate({ id: b.id, reason }, { onSuccess: () => toast.success('Cancelled'), onError: (e) => toast.error(e.message) });
                            }}
                              className="rounded px-2 py-1 text-xs bg-red-50 text-red-500 hover:bg-red-100">Cancel</button>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {meta && meta.totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm text-stone-500">
          <p>{meta.total} bookings</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setQuery((q) => ({ ...q, page: (q.page ?? 1) - 1 }))} disabled={(query.page ?? 1) <= 1}
              className="rounded-lg border border-stone-200 p-2 hover:bg-stone-50 disabled:opacity-40"><ChevronLeft size={16} /></button>
            <span>Page {meta.page} / {meta.totalPages}</span>
            <button onClick={() => setQuery((q) => ({ ...q, page: (q.page ?? 1) + 1 }))} disabled={(query.page ?? 1) >= meta.totalPages}
              className="rounded-lg border border-stone-200 p-2 hover:bg-stone-50 disabled:opacity-40"><ChevronRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
