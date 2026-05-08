import { useState, useEffect } from 'react';
import { useSettings, useUpdateSettings } from '../api/settings';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const { data: settings, isLoading } = useSettings();
  const update = useUpdateSettings();

  const [form, setForm] = useState({
    minBookingLength: 1,
    maxBookingLength: 30,
    maxGuestsPerBooking: 8,
    breakfastPrice: 15,
  });

  useEffect(() => {
    if (settings) {
      setForm({
        minBookingLength: settings.minBookingLength,
        maxBookingLength: settings.maxBookingLength,
        maxGuestsPerBooking: settings.maxGuestsPerBooking,
        breakfastPrice: settings.breakfastPrice,
      });
    }
  }, [settings]);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: Number(e.target.value) }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    update.mutate(form, {
      onSuccess: () => toast.success('Settings saved'),
      onError: (err) => toast.error(err.message),
    });
  };

  const fields = [
    { label: 'Minimum booking length (nights)', key: 'minBookingLength', min: 1 },
    { label: 'Maximum booking length (nights)', key: 'maxBookingLength', min: 1 },
    { label: 'Maximum guests per booking', key: 'maxGuestsPerBooking', min: 1 },
    { label: 'Breakfast price per person ($)', key: 'breakfastPrice', min: 0 },
  ];

  if (isLoading) return (
    <div className="flex h-48 items-center justify-center">
      <div className="h-7 w-7 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />
    </div>
  );

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-stone-900">Settings</h1>

      <div className="max-w-lg rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
        <h2 className="mb-6 font-semibold text-stone-800">Booking Configuration</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {fields.map(({ label, key, min }) => (
            <div key={key}>
              <label className="mb-1.5 block text-sm font-medium text-stone-700">{label}</label>
              <input
                type="number"
                min={min}
                value={(form as Record<string, number>)[key]}
                onChange={set(key)}
                className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={update.isPending}
            className="mt-2 w-full rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
          >
            {update.isPending ? 'Saving…' : 'Save Settings'}
          </button>
        </form>
      </div>
    </div>
  );
}
