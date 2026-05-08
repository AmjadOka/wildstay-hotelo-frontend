import { useState, useRef, useEffect } from "react";
import { Star, X, MessageSquare, Loader2, CheckCircle2 } from "lucide-react";

interface ReviewModalProps {
  cabinId: string;
  cabinName: string;
  cabinImage?: string;
  dateRange: string;
  onClose: () => void;
  onSubmit: (cabinId: string, rating: number, comment: string) => void;
  isLoading: boolean;
}

const LABELS: Record<number, { text: string; color: string }> = {
  1: { text: "Poor", color: "text-red-500" },
  2: { text: "Fair", color: "text-orange-500" },
  3: { text: "Good", color: "text-yellow-500" },
  4: { text: "Great", color: "text-lime-600" },
  5: { text: "Excellent", color: "text-emerald-600" },
};

export function ReviewModal({
  cabinId,
  cabinName,
  cabinImage,
  dateRange,
  onClose,
  onSubmit,
  isLoading,
}: ReviewModalProps) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();

    window.addEventListener("keydown", handler);

    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;

    textareaRef.current?.focus();

    return () => prev?.focus();
  }, []);

  const activeRating = hovered || rating;
  const canSubmit = rating > 0 && !isLoading;

  const handleSubmit = () => {
    if (!canSubmit) return;

    onSubmit(cabinId, rating, comment.trim());
    setSubmitted(true);
  };

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === backdropRef.current && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" />

      {/* Panel */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-0">
          <div className="flex items-center gap-3">
            {cabinImage && (
              <img
                src={cabinImage}
                alt={cabinName}
                className="w-12 h-12 rounded-xl object-cover flex-shrink-0 border border-stone-100"
              />
            )}

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-0.5">
                Rate your stay
              </p>

              <h2
                id="review-modal-title"
                className="font-semibold text-stone-900 text-base leading-tight"
              >
                {cabinName}
              </h2>

              <p className="text-xs text-stone-400 mt-0.5">{dateRange}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors flex-shrink-0 ml-2"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Divider */}
        <div className="mx-6 mt-5 border-t border-stone-100" />

        {submitted && !isLoading ? (
          /* Success */
          <div className="flex flex-col items-center justify-center gap-3 py-12 px-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="text-emerald-500" size={32} />
            </div>

            <p className="font-semibold text-stone-800 text-lg">
              Thanks for your review!
            </p>

            <p className="text-sm text-stone-500">
              Your feedback helps others find their perfect escape.
            </p>

            <button
              onClick={onClose}
              className="mt-2 px-6 py-2.5 bg-stone-900 text-white text-sm font-medium rounded-xl hover:bg-stone-700 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          /* Form */
          <div className="p-6 pt-5 space-y-5">
            {/* Stars */}
            <div>
              <p className="text-sm font-medium text-stone-700 mb-3">
                How was your experience?
              </p>

              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    onMouseEnter={() => setHovered(n)}
                    onMouseLeave={() => setHovered(0)}
                    className="group transition-transform active:scale-95 focus:outline-none"
                    aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
                  >
                    <Star
                      size={36}
                      strokeWidth={1.4}
                      className={`transition-all duration-150 ${
                        n <= activeRating
                          ? "fill-amber-400 text-amber-400 scale-110"
                          : "fill-stone-100 text-stone-200 group-hover:fill-amber-200 group-hover:text-amber-300"
                      }`}
                    />
                  </button>
                ))}

                {/* Label */}
                <span
                  className={`ml-2 text-sm font-semibold transition-all duration-200 ${
                    activeRating > 0
                      ? LABELS[activeRating].color
                      : "text-transparent"
                  }`}
                >
                  {activeRating > 0 ? LABELS[activeRating].text : "—"}
                </span>
              </div>

              {rating === 0 && (
                <p className="text-xs text-stone-400 mt-2">
                  Click a star to rate
                </p>
              )}
            </div>

            {/* Comment */}
            <div>
              <label
                htmlFor="review-comment"
                className="flex items-center gap-1.5 text-sm font-medium text-stone-700 mb-2"
              >
                <MessageSquare size={14} className="text-stone-400" />
                Tell us more
                <span className="text-stone-400 font-normal">(optional)</span>
              </label>

              <textarea
                ref={textareaRef}
                id="review-comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                maxLength={500}
                rows={4}
                placeholder="What made your stay memorable? Any tips for future guests?"
                className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-shadow"
              />

              <p className="text-right text-xs text-stone-400 mt-1">
                {comment.length}/500
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-xl border border-stone-200 text-sm font-medium text-stone-600 hover:bg-stone-50 transition-colors"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canSubmit}
                className={`flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                  canSubmit
                    ? "bg-stone-900 text-white hover:bg-stone-700 shadow-sm hover:shadow-md"
                    : "bg-stone-100 text-stone-400 cursor-not-allowed"
                }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Submitting…
                  </>
                ) : (
                  <>
                    <Star size={14} className={canSubmit ? "fill-white" : ""} />
                    Submit review
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
