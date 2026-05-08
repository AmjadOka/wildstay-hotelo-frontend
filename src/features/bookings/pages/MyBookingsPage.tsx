import { useMemo, useState } from "react";

import { useMyBookings } from "../api/bookings.query";
import { useCancelBooking } from "../api/bookings.mutation";

import { useCreateReview, useMyReviews } from "@/features/reviews";

import type { Booking, Review } from "@/lib/graphql/gql.types";

import {
  formatCurrency,
  formatDateRange,
  BOOKING_STATUS_LABEL,
  BOOKING_STATUS_COLOR,
  PAYMENT_STATUS_LABEL,
  PAYMENT_STATUS_COLOR,
} from "@/shared/utils/format";

import {
  SpinnerPage,
  Empty,
  Badge,
  Card,
  PageHeader,
  Button,
} from "@/shared/components";

import toast from "react-hot-toast";

import { Calendar, Users, Coffee, BedDouble, Star, Ban } from "lucide-react";

import { ReviewModal } from "../components/ReviewModal";

/* ───────────────────────────────────────────────────────────── */

interface ReviewTarget {
  bookingId: string;
  cabinId: string;
  cabinName: string;
  cabinImage?: string;
  dateRange: string;
}

/* ───────────────────────────────────────────────────────────── */

export default function MyBookingsPage() {
  const { data, isLoading } = useMyBookings();

  const { data: reviewsResponse, isLoading: reviewsLoading } = useMyReviews();

  const myReviews = reviewsResponse ?? [];

  const cancelMutation = useCancelBooking();
  const reviewMutation = useCreateReview();

  const [reviewTarget, setReviewTarget] = useState<ReviewTarget | null>(null);

  const bookings = data?.data ?? [];

  const reviewedBookingIds = useMemo(() => {
    return new Set(
      myReviews.map((review) => {
        console.log(review, "xxx");
        return review.bookingId;
      })
    );
  }, [myReviews]);
  /**
   * Build fast lookup set
   * Prevents duplicate reviews
   */

  /* ─────────────────────────────────────────────────────────── */

  const handleCancel = (id: string) => {
    if (!confirm("Cancel this booking?")) return;

    const reason = prompt("Reason for cancellation (optional):") ?? undefined;

    cancelMutation.mutate(
      { id, reason },
      {
        onSuccess: () => toast.success("Booking cancelled"),

        onError: (e: Error) => toast.error(e.message),
      }
    );
  };

  /* ─────────────────────────────────────────────────────────── */

  const openReviewModal = (b: Booking) => {
    if (!b.cabinId) return;

    setReviewTarget({
      bookingId: b.id,
      cabinId: b.cabinId,
      cabinName: b.cabin?.name ?? "Cabin",
      cabinImage: b.cabin?.image,
      dateRange: formatDateRange(b.startDate, b.endDate),
    });
  };

  /* ─────────────────────────────────────────────────────────── */

  const handleSubmitReview = (
    bookingId: string,
    rating: number,
    comment: string
  ) => {
    reviewMutation.mutate(
      {
        bookingId,
        rating,
        comment: comment || undefined,
      },
      {
        onSuccess: () => {
          toast.success("Review submitted — thanks!");

          setReviewTarget(null);
        },

        onError: (e: Error) => toast.error(e.message),
      }
    );
  };

  /* ─────────────────────────────────────────────────────────── */

  if (isLoading || reviewsLoading) {
    return <SpinnerPage />;
  }

  /* ─────────────────────────────────────────────────────────── */

  return (
    <div>
      <PageHeader title="My Bookings" />

      {bookings.length === 0 ? (
        <Empty message="You have no bookings yet." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {bookings.map((b) => {
            /**
             * Check if already reviewed
             */
            const alreadyReviewed = reviewedBookingIds.has(b.id);
            console.log(b.id, "hi", reviewedBookingIds);
            /**
             * Only checked out bookings
             * can be reviewed
             */
            const canReview = b.status === "CHECKED_OUT" && !alreadyReviewed;

            /**
             * Pending & confirmed
             * bookings can be cancelled
             */
            const canCancel =
              b.status === "PENDING" || b.status === "CONFIRMED";

            return (
              <Card key={b.id} className="flex flex-col gap-4">
                {/* ── Cabin ── */}
                {b.cabin && (
                  <div className="flex gap-3">
                    <img
                      src={b.cabin.image}
                      alt={b.cabin.name}
                      className="h-16 w-24 rounded-xl object-cover flex-shrink-0"
                    />

                    <div>
                      <p className="font-semibold text-stone-800">
                        {b.cabin.name}
                      </p>

                      <p className="text-xs text-stone-400">
                        {formatCurrency(b.cabin.regularPrice)}
                        /night
                      </p>
                    </div>
                  </div>
                )}

                {/* ── Status ── */}
                <div className="flex flex-wrap gap-2">
                  <Badge className={BOOKING_STATUS_COLOR[b.status]}>
                    {BOOKING_STATUS_LABEL[b.status]}
                  </Badge>

                  <Badge className={PAYMENT_STATUS_COLOR[b.paymentStatus]}>
                    {PAYMENT_STATUS_LABEL[b.paymentStatus]}
                  </Badge>

                  {alreadyReviewed && b.status === "CHECKED_OUT" && (
                    <Badge className="bg-amber-50 text-amber-700 flex items-center gap-1">
                      <Star
                        size={11}
                        className="fill-amber-400 text-amber-400"
                      />
                      Reviewed
                    </Badge>
                  )}
                </div>

                {/* ── Details ── */}
                <div className="space-y-1.5 text-sm text-stone-600">
                  <div className="flex items-center gap-2">
                    <Calendar
                      size={14}
                      className="text-stone-400 flex-shrink-0"
                    />

                    <span>{formatDateRange(b.startDate, b.endDate)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <BedDouble size={14} className="text-stone-400" />

                    <span>
                      {b.numNights} {b.numNights === 1 ? "night" : "nights"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Users size={14} className="text-stone-400" />

                    <span>
                      {b.numGuests} {b.numGuests === 1 ? "guest" : "guests"}
                    </span>
                  </div>

                  {b.hasBreakfast && (
                    <div className="flex items-center gap-2">
                      <Coffee size={14} className="text-stone-400" />

                      <span>Breakfast included</span>
                    </div>
                  )}
                </div>

                {/* ── Price ── */}
                <div className="flex items-center justify-between border-t border-stone-100 pt-3">
                  <span className="text-sm text-stone-500">Total</span>

                  <span className="text-lg font-bold text-stone-900">
                    {formatCurrency(b.totalPrice)}
                  </span>
                </div>

                {/* ── Cancel ── */}
                {canCancel && (
                  <Button
                    variant="danger"
                    size="sm"
                    loading={cancelMutation.isPending}
                    onClick={() => handleCancel(b.id)}
                    className="w-full"
                  >
                    <Ban size={14} />
                    Cancel Booking
                  </Button>
                )}

                {/* ── Review ── */}
                {canReview && (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full flex items-center justify-center gap-2"
                    onClick={() => openReviewModal(b)}
                  >
                    <Star size={14} className="text-amber-400" />
                    Rate your stay
                  </Button>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* ── Review Modal ── */}
      {reviewTarget && (
        <ReviewModal
          cabinId={reviewTarget.bookingId}
          cabinName={reviewTarget.cabinName}
          cabinImage={reviewTarget.cabinImage}
          dateRange={reviewTarget.dateRange}
          onClose={() => setReviewTarget(null)}
          onSubmit={handleSubmitReview}
          isLoading={reviewMutation.isPending}
        />
      )}
    </div>
  );
}
