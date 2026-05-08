import { useState } from "react";
import { useCreateBooking } from "../api/bookings.mutation";
import { useSettings } from "@/features/settings/api/settings";
import { useCabin } from "@/features/cabins/api/cabins.query";
import { formatCurrency, daysBetween } from "@/shared/utils/format";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { FormField, Input, Select, Textarea } from "@/shared/components/Form";
import toast from "react-hot-toast";
import { Coffee } from "lucide-react";

interface CreateBookingModalProps {
  cabinId: string;
  onClose: () => void;
  onSuccess?: () => void;
}

export function CreateBookingModal({
  cabinId,
  onClose,
  onSuccess,
}: CreateBookingModalProps) {
  const { data: cabin } = useCabin(cabinId);
  const { data: settings } = useSettings();
  const create = useCreateBooking();

  const today = new Date().toISOString().split("T")[0];
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState("");
  const [numGuests, setNumGuests] = useState(1);
  const [hasBreakfast, setHasBreakfast] = useState(false);
  const [observations, setObservations] = useState("");

  const nights = startDate && endDate ? daysBetween(startDate, endDate) : 0;
  const cabinPrice = cabin
    ? (cabin.regularPrice - (cabin.discount ?? 0)) * nights
    : 0;
  const extrasPrice =
    hasBreakfast && settings ? settings.breakfastPrice * numGuests * nights : 0;
  const totalPrice = cabinPrice + extrasPrice;

  const maxGuests = Math.min(
    cabin?.maxCapacity ?? 10,
    settings?.maxGuestsPerBooking ?? 10
  );

  const validate = (): string | null => {
    if (!endDate) return "Please select a check-out date";
    if (nights <= 0) return "Check-out must be after check-in";
    if (settings) {
      if (nights < settings.minBookingLength)
        return `Minimum stay is ${settings.minBookingLength} nights`;
      if (nights > settings.maxBookingLength)
        return `Maximum stay is ${settings.maxBookingLength} nights`;
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }

    create.mutate(
      {
        cabinId,
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString(),
        numGuests,
        hasBreakfast,
        observations: observations || undefined,
      },
      {
        onSuccess: () => {
          toast.success("Booking created!");
          onSuccess?.();
          onClose();
        },
        onError: (err) => toast.error(err.message),
      }
    );
  };

  return (
    <Modal title={`Book "${cabin?.name ?? "…"}"`} onClose={onClose} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Dates */}
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Check-in" required>
            <Input
              type="date"
              value={startDate}
              min={today}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </FormField>
          <FormField label="Check-out" required>
            <Input
              type="date"
              value={endDate}
              min={startDate || today}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </FormField>
        </div>

        {/* Guests */}
        <FormField label={`Guests (max ${maxGuests})`} required>
          <Select
            value={numGuests}
            onChange={(e) => setNumGuests(Number(e.target.value))}
          >
            {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </Select>
        </FormField>

        {/* Breakfast */}
        {settings && (
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-stone-200 p-3.5 transition hover:bg-stone-50">
            <input
              type="checkbox"
              checked={hasBreakfast}
              onChange={(e) => setHasBreakfast(e.target.checked)}
              className="h-4 w-4 rounded text-teal-600"
            />
            <Coffee size={16} className="text-stone-400" />
            <div>
              <p className="text-sm font-medium text-stone-800">
                Add Breakfast
              </p>
              <p className="text-xs text-stone-400">
                {formatCurrency(settings.breakfastPrice)} per person / night
              </p>
            </div>
          </label>
        )}

        {/* Observations */}
        <FormField label="Special requests">
          <Textarea
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
            placeholder="Allergies, accessibility needs, arrival time…"
            rows={3}
          />
        </FormField>

        {/* Price summary */}
        {nights > 0 && (
          <div className="rounded-xl bg-teal-50 px-4 py-3 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>Cabin ({nights} nights)</span>
              <span>{formatCurrency(cabinPrice)}</span>
            </div>
            {extrasPrice > 0 && (
              <div className="flex justify-between text-stone-600">
                <span>Breakfast</span>
                <span>{formatCurrency(extrasPrice)}</span>
              </div>
            )}
            <div className="mt-2 flex justify-between border-t border-teal-200 pt-2 font-semibold text-teal-800">
              <span>Total</span>
              <span>{formatCurrency(totalPrice)}</span>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-1">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button type="submit" loading={create.isPending} className="flex-1">
            Confirm Booking
          </Button>
        </div>
      </form>
    </Modal>
  );
}
