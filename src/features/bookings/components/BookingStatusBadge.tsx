import { Badge } from '@/shared/components/UI';
import { BOOKING_STATUS_COLOR, BOOKING_STATUS_LABEL, PAYMENT_STATUS_COLOR, PAYMENT_STATUS_LABEL } from '@/shared/utils/format';
import type { BookingStatus, PaymentStatus } from '@/lib/graphql/gql.types';

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <Badge className={BOOKING_STATUS_COLOR[status]}>
      {BOOKING_STATUS_LABEL[status]}
    </Badge>
  );
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <Badge className={PAYMENT_STATUS_COLOR[status]}>
      {PAYMENT_STATUS_LABEL[status]}
    </Badge>
  );
}
