import { useState } from "react";
import { useAllReviews } from "../api/reviews.query";
import { useDeleteReview } from "../api/reviews.mutation";
import { formatDate } from "@/shared/utils/format";
import toast from "react-hot-toast";
import { Trash2, ChevronLeft, ChevronRight } from "lucide-react";

export default function ReviewsPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useAllReviews({ page, limit: 20 });
  const deleteReview = useDeleteReview();

  const reviews = data?.data.data ?? [];
  const meta = data?.data.meta;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-stone-900">Reviews</h1>

      <div className="rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <div className="h-7 w-7 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />
          </div>
        ) : reviews.length === 0 ? (
          <p className="py-16 text-center text-stone-400">No reviews yet</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-stone-100 bg-stone-50">
              <tr>
                {[
                  "Cabin",
                  "User",
                  "Rating",
                  "Comment",
                  "Date",
                  "Actions",
                  "id",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-stone-400"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {reviews.map((r) => (
                <tr key={r.id} className="group hover:bg-stone-50/60">
                  <td className="px-5 py-4 text-stone-600 font-mono text-xs">
                    {r.cabinId}
                  </td>
                  <td className="px-5 py-4 text-stone-600 font-mono text-xs">
                    {r.userId}
                  </td>
                  <td className="px-5 py-4 text-amber-500">
                    {"★".repeat(r.rating)}
                    {"☆".repeat(5 - r.rating)}
                  </td>
                  <td className="px-5 py-4 text-stone-600 max-w-xs">
                    <p className="line-clamp-2">
                      {r.comment ?? <span className="text-stone-300">—</span>}
                    </p>
                    {r.isEdited && (
                      <span className="text-xs text-stone-400">(edited)</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-stone-400 whitespace-nowrap">
                    {formatDate(r.updatedAt)}
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => {
                        if (!confirm("Delete this review?")) return;
                        deleteReview.mutate(r.id, {
                          onSuccess: () => toast.success("Review deleted"),
                          onError: (e) => toast.error(e.message),
                        });
                      }}
                      className="rounded p-1.5 text-stone-400 opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:text-red-500 transition-opacity"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>

                  <td className="px-5 py-4 text-stone-400 whitespace-nowrap">
                    {r.id}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {meta && meta.totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm text-stone-500">
          <p>{meta.total} reviews</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={page <= 1}
              className="rounded-lg border border-stone-200 p-2 hover:bg-stone-50 disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            <span>
              Page {meta.page} / {meta.totalPages}
            </span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= meta.totalPages}
              className="rounded-lg border border-stone-200 p-2 hover:bg-stone-50 disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
