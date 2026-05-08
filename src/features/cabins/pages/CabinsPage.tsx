import { useState } from "react";
import { Link } from "react-router-dom";
import { useCabins } from "../api/cabins.query";
import {
  useDeleteCabin,
  useCreateCabin,
  useUpdateCabin,
} from "../api/cabins.mutation";
import { useCabinsFilters } from "../hooks/useCabinsFilters";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useDebounce } from "@/shared/hooks";
import { formatCurrency } from "@/shared/utils/format";
import type {
  Cabin,
  CreateCabinInput,
  UpdateCabinInput,
} from "@/lib/graphql/gql.types";
import toast from "react-hot-toast";
import {
  Plus,
  Search,
  Star,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
  CalendarPlus,
} from "lucide-react";
import { CreateBookingModal } from "@/features/bookings/components/CreateBookingModal";

// ─── Cabin Form Modal ─────────────────────────────────────────────────────────

function CabinModal({
  cabin,
  onClose,
}: {
  cabin?: Cabin;
  onClose: () => void;
}) {
  const create = useCreateCabin();
  const update = useUpdateCabin();
  const isPending = create.isPending || update.isPending;

  const [form, setForm] = useState({
    name: cabin?.name ?? "",
    maxCapacity: cabin?.maxCapacity ?? 2,
    regularPrice: cabin?.regularPrice ?? 0,
    discount: cabin?.discount ?? 0,
    description: cabin?.description ?? "",
    image: cabin?.image ?? "",
  });

  const set =
    (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      maxCapacity: Number(form.maxCapacity),
      regularPrice: Number(form.regularPrice),
      discount: Number(form.discount),
    };
    if (cabin) {
      update.mutate(
        { id: cabin.id, input: payload as UpdateCabinInput },
        {
          onSuccess: () => {
            toast.success("Cabin updated");
            onClose();
          },
          onError: (e) => toast.error(e.message),
        }
      );
    } else {
      create.mutate(payload as CreateCabinInput, {
        onSuccess: () => {
          toast.success("Cabin created");
          onClose();
        },
        onError: (e) => toast.error(e.message),
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
          <h2 className="font-semibold text-stone-900">
            {cabin ? "Edit Cabin" : "New Cabin"}
          </h2>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-600"
          >
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {[
            { label: "Name", key: "name", type: "text" },
            { label: "Image URL", key: "image", type: "text" },
            { label: "Max Capacity", key: "maxCapacity", type: "number" },
            { label: "Regular Price ($)", key: "regularPrice", type: "number" },
            { label: "Discount ($)", key: "discount", type: "number" },
          ].map(({ label, key, type }) => (
            <div key={key}>
              <label className="mb-1 block text-sm font-medium text-stone-700">
                {label}
              </label>
              <input
                type={type}
                required={key !== "discount"}
                value={(form as Record<string, string | number>)[key]}
                onChange={set(key)}
                className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              />
            </div>
          ))}
          <div>
            <label className="mb-1 block text-sm font-medium text-stone-700">
              Description
            </label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={set("description")}
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-stone-200 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
            >
              {isPending ? "Saving…" : cabin ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CabinsPage() {
  const { isManager, isAuthenticated } = useAuth();

  // ✅ All filter UI state lives here so reset() can clear everything visually
  const [searchRaw, setSearchRaw] = useState("");
  const [capacity, setCapacityRaw] = useState(""); // ← controlled select

  const debouncedSearch = useDebounce(searchRaw, 400);
  const { filters, setPage, setCapacity, reset } = useCabinsFilters();

  const handleReset = () => {
    setSearchRaw("");
    setCapacityRaw(""); // ← resets the label back to "Any capacity"
    reset();
  };

  const handleCapacityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setCapacityRaw(val);
    setCapacity(val ? Number(val) : undefined);
  };

  const { data, isLoading } = useCabins({
    ...filters,
    search: debouncedSearch || undefined,
  });

  const deleteCabin = useDeleteCabin();
  const [modal, setModal] = useState<"create" | Cabin | null>(null);
  const [bookingCabinId, setBookingCabinId] = useState<string | null>(null);

  const cabins = data?.data ?? [];
  const meta = data?.meta;

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return;
    deleteCabin.mutate(id, {
      onSuccess: () => toast.success("Cabin deleted"),
      onError: (e) => toast.error(e.message),
    });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">Cabins</h1>
        {isManager && (
          <button
            onClick={() => setModal("create")}
            className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
          >
            <Plus size={16} /> New Cabin
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
          />
          <input
            value={searchRaw}
            onChange={(e) => setSearchRaw(e.target.value)}
            placeholder="Search cabins…"
            className="rounded-lg border border-stone-200 bg-white pl-9 pr-4 py-2 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        {/* ✅ controlled — value={capacity} so reset visually snaps back */}
        <select
          value={capacity}
          onChange={handleCapacityChange}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-500"
        >
          <option value="">Any capacity</option>
          {[2, 4, 6, 8, 10].map((n) => (
            <option key={n} value={n}>
              {n}+ guests
            </option>
          ))}
        </select>

        <button
          onClick={handleReset}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-500 hover:bg-stone-50"
        >
          Reset
        </button>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <div className="h-7 w-7 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />
          </div>
        ) : cabins.length === 0 ? (
          <p className="py-16 text-center text-stone-400">No cabins found</p>
        ) : (
          <table className="w-full">
            <thead className="border-b border-stone-100 bg-stone-50">
              <tr>
                {[
                  "Cabin",
                  "Capacity",
                  "Price",
                  "Discount",
                  "Rating",
                  "Actions",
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
              {cabins.map((cabin) => (
                <tr key={cabin.id} className="group hover:bg-stone-50/60">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={cabin.image}
                        alt={cabin.name}
                        className="h-10 w-14 rounded-md object-cover"
                      />
                      <div>
                        <Link
                          to={`/cabins/${cabin.id}`}
                          className="font-medium text-stone-800 hover:text-teal-600"
                        >
                          {cabin.name}
                        </Link>
                        <p className="text-xs text-stone-400 line-clamp-1 max-w-48">
                          {cabin.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-stone-600">
                    {cabin.maxCapacity} guests
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-stone-800">
                    {formatCurrency(cabin.regularPrice)}
                  </td>
                  <td className="px-5 py-4 text-sm text-green-600">
                    {cabin.discount > 0 ? (
                      `-${formatCurrency(cabin.discount)}`
                    ) : (
                      <span className="text-stone-300">—</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-1 text-sm text-amber-500">
                      <Star size={13} className="fill-amber-400" />
                      {cabin.ratingAvg.toFixed(1)}{" "}
                      <span className="text-stone-400">
                        ({cabin.ratingCount})
                      </span>
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {isAuthenticated && !isManager && (
                        <button
                          onClick={() => setBookingCabinId(cabin.id)}
                          className="flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
                        >
                          <CalendarPlus size={13} /> Book
                        </button>
                      )}
                      {isManager && (
                        <>
                          <button
                            onClick={() => setModal(cabin)}
                            className="rounded p-1.5 text-stone-400 hover:bg-teal-50 hover:text-teal-600"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => handleDelete(cabin.id, cabin.name)}
                            className="rounded p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-500"
                          >
                            <Trash2 size={15} />
                          </button>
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
          <p>{meta.total} cabins total</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(filters.page! - 1)}
              disabled={filters.page === 1}
              className="rounded-lg border border-stone-200 p-2 hover:bg-stone-50 disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            <span>
              Page {meta.page} / {meta.totalPages}
            </span>
            <button
              onClick={() => setPage(filters.page! + 1)}
              disabled={filters.page === meta.totalPages}
              className="rounded-lg border border-stone-200 p-2 hover:bg-stone-50 disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {modal && (
        <CabinModal
          cabin={modal !== "create" ? modal : undefined}
          onClose={() => setModal(null)}
        />
      )}
      {bookingCabinId && (
        <CreateBookingModal
          cabinId={bookingCabinId}
          onClose={() => setBookingCabinId(null)}
        />
      )}
    </div>
  );
}
