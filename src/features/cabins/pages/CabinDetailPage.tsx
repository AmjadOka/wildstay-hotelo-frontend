import { useParams, Link } from 'react-router-dom';
import { useCabin } from '../api/cabins.query';
import { useCabinReviews } from '@/features/reviews/api/reviews.query';
import { useCreateReview } from '@/features/reviews/api/reviews.mutation';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { formatCurrency } from '@/shared/utils/format';
import { ArrowLeft, Star, Users, DollarSign, Tag } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { CreateBookingModal } from '@/features/bookings/components/CreateBookingModal';

function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button"
          onMouseEnter={() => setHovered(n)} onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(n)}
          className={`text-2xl transition ${(hovered || value) >= n ? 'text-amber-400' : 'text-stone-200'}`}>
          ★
        </button>
      ))}
    </div>
  );
}

export default function CabinDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: cabin, isLoading } = useCabin(id!);
  const { data: reviewsData } = useCabinReviews(id!);
  const { isAuthenticated, user } = useAuth();
  const createReview = useCreateReview();

  const [showBooking, setShowBooking] = useState(false);
  const [comment, setComment] = useState('');

  if (isLoading) return (
    <div className="flex h-48 items-center justify-center">
      <div className="h-7 w-7 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />
    </div>
  );
  if (!cabin) return <p className="text-stone-400">Cabin not found</p>;

  const reviews = reviewsData?.data.data ?? [];
  const effectivePrice = cabin.regularPrice - (cabin.discount ?? 0);

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return toast.error('Please select a rating');
    createReview.mutate(
      { cabinId: id!, rating, comment: comment || undefined },
      {
        onSuccess: () => { toast.success('Review submitted'); setRating(0); setComment(''); },
        onError: (err) => toast.error(err.message),
      },
    );
  };

  return (
    <div>
      <Link to="/cabins" className="mb-6 flex items-center gap-2 text-sm text-stone-500 hover:text-stone-800">
        <ArrowLeft size={16} /> All Cabins
      </Link>

      {/* Hero */}
      <div className="mb-8 overflow-hidden rounded-2xl">
        <img src={cabin.image} alt={cabin.name} className="h-80 w-full object-cover" />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Info */}
        <div className="lg:col-span-2">
          <h1 className="mb-2 text-3xl font-bold text-stone-900">{cabin.name}</h1>
          <div className="mb-4 flex flex-wrap gap-4">
            <span className="flex items-center gap-1.5 text-sm text-stone-600"><Users size={15} />{cabin.maxCapacity} guests max</span>
            <span className="flex items-center gap-1.5 text-sm text-amber-500">
              <Star size={15} className="fill-amber-400" />{cabin.ratingAvg.toFixed(1)} ({cabin.ratingCount} reviews)
            </span>
          </div>
          <p className="mb-8 leading-relaxed text-stone-600">{cabin.description}</p>

          {/* Pricing */}
          <div className="mb-8 flex gap-4">
            <div className="rounded-xl border border-stone-200 bg-white p-4 flex-1 text-center">
              <p className="text-xs text-stone-400 mb-1 flex items-center justify-center gap-1"><DollarSign size={12}/>Regular Price</p>
              <p className="text-xl font-bold text-stone-800">{formatCurrency(cabin.regularPrice)}<span className="text-sm font-normal text-stone-400">/night</span></p>
            </div>
            {cabin.discount > 0 && (
              <>
                <div className="rounded-xl border border-stone-200 bg-white p-4 flex-1 text-center">
                  <p className="text-xs text-stone-400 mb-1 flex items-center justify-center gap-1"><Tag size={12}/>Discount</p>
                  <p className="text-xl font-bold text-green-600">{formatCurrency(cabin.discount)}</p>
                </div>
                <div className="rounded-xl border border-teal-200 bg-teal-50 p-4 flex-1 text-center">
                  <p className="text-xs text-teal-500 mb-1">You Pay</p>
                  <p className="text-xl font-bold text-teal-700">{formatCurrency(effectivePrice)}<span className="text-sm font-normal">/night</span></p>
                </div>
              </>
            )}
          </div>

          {/* Reviews */}
          <h2 className="mb-4 text-lg font-semibold text-stone-800">Reviews</h2>
          {reviews.length === 0 ? (
            <p className="text-stone-400 text-sm">No reviews yet. Be the first!</p>
          ) : (
            <div className="space-y-3 mb-6">
              {reviews.map((r) => (
                <div key={r.id} className="rounded-xl border border-stone-100 bg-stone-50 p-4">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="text-amber-400">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                    {r.isEdited && <span className="text-xs text-stone-400">(edited)</span>}
                  </div>
                  {r.comment && <p className="text-sm text-stone-700">{r.comment}</p>}
                </div>
              ))}
            </div>
          )}

          {/* Leave review */}
          {isAuthenticated && (
            <div className="rounded-xl border border-stone-200 bg-white p-5">
              <h3 className="mb-4 font-medium text-stone-800">Leave a Review</h3>
              <form onSubmit={handleReview} className="space-y-3">
                <StarRating value={rating} onChange={setRating} />
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience…"
                  rows={3}
                  className="w-full rounded-lg border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 resize-none"
                />
                <button type="submit" disabled={createReview.isPending}
                  className="rounded-lg bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60">
                  {createReview.isPending ? 'Submitting…' : 'Submit Review'}
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Sidebar — book */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm h-fit">
          <p className="mb-1 text-2xl font-bold text-stone-900">{formatCurrency(effectivePrice)}<span className="text-sm font-normal text-stone-400"> / night</span></p>
          {cabin.discount > 0 && (
            <p className="mb-4 text-sm text-stone-400 line-through">{formatCurrency(cabin.regularPrice)}</p>
          )}
          <button
            onClick={() => setShowBooking(true)}
            className="mt-4 block w-full rounded-lg bg-teal-600 py-3 text-center text-sm font-semibold text-white hover:bg-teal-700">
            Book This Cabin
          </button>
          <p className="mt-3 text-center text-xs text-stone-400">Up to {cabin.maxCapacity} guests</p>
        </div>
      </div>

      {showBooking && (
        <CreateBookingModal cabinId={cabin.id} onClose={() => setShowBooking(false)} />
      )}
    </div>
  );
}
