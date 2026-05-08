import { ChevronLeft, ChevronRight, Inbox } from 'lucide-react';

// ─── Badge ────────────────────────────────────────────────────────────────────
interface BadgeProps {
  className?: string;
  children: React.ReactNode;
}
export function Badge({ className = '', children }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}

// ─── Spinner ──────────────────────────────────────────────────────────────────
export function Spinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const s = { sm: 'h-5 w-5', md: 'h-7 w-7', lg: 'h-10 w-10' }[size];
  return (
    <div className={`${s} animate-spin rounded-full border-4 border-teal-100 border-t-teal-600`} />
  );
}

export function SpinnerPage() {
  return (
    <div className="flex h-64 items-center justify-center">
      <Spinner />
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
export function Empty({ message = 'No results found', action }: { message?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Inbox size={40} className="mb-3 text-stone-200" />
      <p className="text-stone-400">{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────
interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  label?: string;
  onNext: () => void;
  onPrev: () => void;
}
export function Pagination({ page, totalPages, total, label = 'items', onNext, onPrev }: PaginationProps) {
  if (totalPages <= 1) return null;
  return (
    <div className="mt-4 flex items-center justify-between text-sm text-stone-500">
      <p>{total} {label}</p>
      <div className="flex items-center gap-2">
        <button onClick={onPrev} disabled={page <= 1}
          className="rounded-lg border border-stone-200 p-2 transition hover:bg-stone-50 disabled:opacity-40">
          <ChevronLeft size={16} />
        </button>
        <span className="tabular-nums">Page {page} / {totalPages}</span>
        <button onClick={onNext} disabled={page >= totalPages}
          className="rounded-lg border border-stone-200 p-2 transition hover:bg-stone-50 disabled:opacity-40">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

// ─── Table ────────────────────────────────────────────────────────────────────
export function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden overflow-x-auto">
      <table className="w-full text-sm">{children}</table>
    </div>
  );
}

export function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-stone-400 bg-stone-50 border-b border-stone-100">
      {children}
    </th>
  );
}

export function Td({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-5 py-4 ${className}`}>{children}</td>;
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-stone-200 bg-white p-6 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <h2 className="font-semibold text-stone-800">{title}</h2>
      {action}
    </div>
  );
}

// ─── Section Heading ──────────────────────────────────────────────────────────
export function PageHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-stone-900">{title}</h1>
      {action}
    </div>
  );
}
