import { BookingStatus, PaymentStatus } from '@/lib/graphql/gql.types';

// ─── Currency ─────────────────────────────────────────────────────────────────
export function formatCurrency(amount: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

// ─── Date ─────────────────────────────────────────────────────────────────────
export function formatDate(date: string | null | undefined, opts?: Intl.DateTimeFormatOptions) {
  if (!date) return '—';
  return new Intl.DateTimeFormat('en-US', opts ?? { dateStyle: 'medium' }).format(new Date(date));
}

export function formatDateRange(start: string, end: string) {
  return `${formatDate(start)} → ${formatDate(end)}`;
}

export function daysBetween(start: string, end: string) {
  const ms = new Date(end).getTime() - new Date(start).getTime();
  return Math.round(ms / 86_400_000);
}

// ─── Booking Status Labels ─────────────────────────────────────────────────────
export const BOOKING_STATUS_LABEL: Record<BookingStatus, string> = {
  [BookingStatus.PENDING]: 'Pending',
  [BookingStatus.CONFIRMED]: 'Confirmed',
  [BookingStatus.CHECKED_IN]: 'Checked In',
  [BookingStatus.CHECKED_OUT]: 'Checked Out',
  [BookingStatus.CANCELLED_BY_GUEST]: 'Cancelled (Guest)',
  [BookingStatus.CANCELLED_BY_ADMIN]: 'Cancelled (Admin)',
  [BookingStatus.CANCELLED_SYSTEM]: 'Cancelled (System)',
  [BookingStatus.NO_SHOW]: 'No Show',
  [BookingStatus.EXPIRED]: 'Expired',
};

export const BOOKING_STATUS_COLOR: Record<BookingStatus, string> = {
  [BookingStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
  [BookingStatus.CONFIRMED]: 'bg-blue-100 text-blue-800',
  [BookingStatus.CHECKED_IN]: 'bg-green-100 text-green-800',
  [BookingStatus.CHECKED_OUT]: 'bg-gray-100 text-gray-700',
  [BookingStatus.CANCELLED_BY_GUEST]: 'bg-red-100 text-red-700',
  [BookingStatus.CANCELLED_BY_ADMIN]: 'bg-red-100 text-red-700',
  [BookingStatus.CANCELLED_SYSTEM]: 'bg-red-100 text-red-700',
  [BookingStatus.NO_SHOW]: 'bg-orange-100 text-orange-700',
  [BookingStatus.EXPIRED]: 'bg-gray-100 text-gray-500',
};

// ─── Payment Status Labels ────────────────────────────────────────────────────
export const PAYMENT_STATUS_LABEL: Record<PaymentStatus, string> = {
  [PaymentStatus.UNPAID]: 'Unpaid',
  [PaymentStatus.AUTHORIZED]: 'Authorized',
  [PaymentStatus.PAID]: 'Paid',
  [PaymentStatus.PARTIALLY_REFUNDED]: 'Partial Refund',
  [PaymentStatus.REFUNDED]: 'Refunded',
  [PaymentStatus.FAILED]: 'Failed',
};

export const PAYMENT_STATUS_COLOR: Record<PaymentStatus, string> = {
  [PaymentStatus.UNPAID]: 'bg-red-100 text-red-700',
  [PaymentStatus.AUTHORIZED]: 'bg-yellow-100 text-yellow-800',
  [PaymentStatus.PAID]: 'bg-green-100 text-green-800',
  [PaymentStatus.PARTIALLY_REFUNDED]: 'bg-orange-100 text-orange-700',
  [PaymentStatus.REFUNDED]: 'bg-purple-100 text-purple-700',
  [PaymentStatus.FAILED]: 'bg-red-200 text-red-800',
};
