import { useParams, Link } from 'react-router-dom';
import { useBooking } from '../api/bookings.query';
import { useConfirmBooking, useCheckIn, useCheckOut, useCancelBooking, useMarkNoShow } from '../api/bookings.mutation';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { BookingStatus } from '@/lib/graphql/gql.types';
import {
  formatCurrency, formatDate,
  BOOKING_STATUS_LABEL, BOOKING_STATUS_COLOR,
  PAYMENT_STATUS_LABEL, PAYMENT_STATUS_COLOR,
} from '@/shared/utils/format';
import toast from 'react-hot-toast';
import { ArrowLeft, Calendar, Users, Coffee, MessageSquare, Star } from 'lucide-react';

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between py-3 border-b border-stone-100 last:border-0">
      <span className="text-sm text-stone-500">{label}</span>
      <span className="text-sm font-medium text-stone-800 text-right">{value}</span>
    </div>
  );
}

export default function BookingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: res, isLoading } = useBooking(id!);
  const { isManager } = useAuth();
  const confirm  = useConfirmBooking();
  const checkIn  = useCheckIn();
  const checkOut = useCheckOut();
  const cancel   = useCancelBooking();
  const noShow   = useMarkNoShow();

  if (isLoading) return (
    <div className="flex h-48 items-center justify-center">
      <div className="h-7 w-7 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />
    </div>
  );

  const b = res?.data;
  if (!b) return <p className="text-stone-400">Booking not found</p>;

  const actions: { label: string; fn: () => void; color: string }[] = [];
  if (isManager) {
    if (b.status === BookingStatus.PENDING)
      actions.push({ label: 'Confirm', color: 'bg-blue-600 hover:bg-blue-700', fn: () => confirm.mutate(b.id, { onSuccess: () => toast.success('Confirmed'), onError: (e) => toast.error(e.message) }) });
    if (b.status === BookingStatus.CONFIRMED)
      actions.push({ label: 'Check In', color: 'bg-green-600 hover:bg-green-700', fn: () => checkIn.mutate(b.id, { onSuccess: () => toast.success('Checked in'), onError: (e) => toast.error(e.message) }) });
    if (b.status === BookingStatus.CHECKED_IN)
      actions.push({ label: 'Check Out', color: 'bg-stone-600 hover:bg-stone-700', fn: () => checkOut.mutate(b.id, { onSuccess: () => toast.success('Checked out'), onError: (e) => toast.error(e.message) }) });
    if ([BookingStatus.PENDING, BookingStatus.CONFIRMED].includes(b.status)) {
      actions.push({ label: 'Mark No-Show', color: 'bg-orange-500 hover:bg-orange-600', fn: () => noShow.mutate(b.id, { onSuccess: () => toast.success('Marked no-show'), onError: (e) => toast.error(e.message) }) });
      actions.push({ label: 'Cancel', color: 'bg-red-500 hover:bg-red-600', fn: () => { const reason = prompt('Cancel reason:') ?? undefined; cancel.mutate({ id: b.id, reason }, { onSuccess: () => toast.success('Cancelled'), onError: (e) => toast.error(e.message) }); } });
    }
  }

  return (
    <div>
      <Link to="/bookings" className="mb-6 flex items-center gap-2 text-sm text-stone-500 hover:text-stone-800">
        <ArrowLeft size={16} /> All Bookings
      </Link>

      <div className="mb-6 flex items-center gap-4">
        <h1 className="text-2xl font-bold text-stone-900">Booking #{b.id.slice(-6).toUpperCase()}</h1>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${BOOKING_STATUS_COLOR[b.status]}`}>
          {BOOKING_STATUS_LABEL[b.status]}
        </span>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${PAYMENT_STATUS_COLOR[b.paymentStatus]}`}>
          {PAYMENT_STATUS_LABEL[b.paymentStatus]}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Details */}
        <div className="lg:col-span-2 space-y-4">
          {/* Cabin */}
          {b.cabin && (
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 font-semibold text-stone-800">Cabin</h2>
              <div className="flex gap-4">
                <img src={b.cabin.image} alt={b.cabin.name} className="h-24 w-36 rounded-xl object-cover" />
                <div>
                  <p className="font-semibold text-stone-800">{b.cabin.name}</p>
                  <div className="mt-1 flex items-center gap-2 text-sm text-stone-400">
                    <Star size={13} className="fill-amber-400 text-amber-400" />
                    {b.cabin.ratingAvg?.toFixed(1)}
                    <span className="text-stone-300">·</span>
                    <Users size={13} /> up to {b.cabin.maxCapacity} guests
                  </div>
                  <p className="mt-2 text-sm font-medium text-stone-700">{formatCurrency(b.cabin.regularPrice)}/night</p>
                </div>
              </div>
            </div>
          )}

          {/* Guest */}
          {b.guest && (
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 font-semibold text-stone-800">Guest</h2>
              <div className="flex items-center gap-3">
                {b.guest.avatar ? (
                  <img src={b.guest.avatar} className="h-12 w-12 rounded-full object-cover" alt="" />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-700 font-bold">
                    {b.guest.fullName?.[0]}
                  </div>
                )}
                <div>
                  <p className="font-medium text-stone-800">{b.guest.fullName}</p>
                  <p className="text-sm text-stone-400">{b.guest.email}</p>
                  {b.guest.phoneNumber && <p className="text-sm text-stone-400">{b.guest.phoneNumber}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Stay */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-semibold text-stone-800">Stay Details</h2>
            <Row label={<span className="flex items-center gap-1.5"><Calendar size={14}/>Check-in</span>} value={formatDate(b.startDate)} />
            <Row label={<span className="flex items-center gap-1.5"><Calendar size={14}/>Check-out</span>} value={formatDate(b.endDate)} />
            <Row label="Nights" value={`${b.numNights} nights`} />
            <Row label={<span className="flex items-center gap-1.5"><Users size={14}/>Guests</span>} value={b.numGuests} />
            <Row label={<span className="flex items-center gap-1.5"><Coffee size={14}/>Breakfast</span>} value={b.hasBreakfast ? 'Included' : 'Not included'} />
            {b.observations && (
              <Row label={<span className="flex items-center gap-1.5"><MessageSquare size={14}/>Notes</span>} value={b.observations} />
            )}
            {b.cancelReason && (
              <Row label="Cancel reason" value={b.cancelReason} />
            )}
          </div>
        </div>

        {/* Pricing & Actions */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-semibold text-stone-800">Pricing</h2>
            <Row label="Cabin price" value={formatCurrency(b.cabinPrice)} />
            <Row label="Extras" value={formatCurrency(b.extrasPrice)} />
            <div className="flex items-center justify-between pt-3">
              <span className="font-semibold text-stone-800">Total</span>
              <span className="text-xl font-bold text-teal-700">{formatCurrency(b.totalPrice)}</span>
            </div>
            <p className="mt-2 text-right text-xs text-stone-400">{b.isPaid ? '✓ Paid' : 'Unpaid'}</p>
          </div>

          {/* Timeline */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 font-semibold text-stone-800">Timeline</h2>
            <div className="space-y-2 text-xs text-stone-500">
              <p>Created: {formatDate(b.createdAt, { dateStyle: 'medium', timeStyle: 'short' })}</p>
              {b.checkedInAt && <p>Checked in: {formatDate(b.checkedInAt, { dateStyle: 'medium', timeStyle: 'short' })}</p>}
              {b.checkedOutAt && <p>Checked out: {formatDate(b.checkedOutAt, { dateStyle: 'medium', timeStyle: 'short' })}</p>}
              {b.cancelledAt && <p>Cancelled: {formatDate(b.cancelledAt, { dateStyle: 'medium', timeStyle: 'short' })}</p>}
            </div>
          </div>

          {/* Actions */}
          {actions.length > 0 && (
            <div className="space-y-2">
              {actions.map(({ label, fn, color }) => (
                <button key={label} onClick={fn}
                  className={`w-full rounded-lg py-2.5 text-sm font-semibold text-white transition ${color}`}>
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
