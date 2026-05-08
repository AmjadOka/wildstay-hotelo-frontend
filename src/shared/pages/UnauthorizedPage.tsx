import { Link } from "react-router-dom";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-6 text-center">
      <p className="mb-2 text-8xl font-black text-stone-200">403</p>
      <h1 className="mb-3 text-2xl font-bold text-stone-800">Access denied</h1>
      <p className="mb-8 text-stone-500">
        You don't have permission to view this page.
      </p>
      <Link
        to="/cabins"
        className="rounded-lg bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
      >
        Back to cabins
      </Link>
    </div>
  );
}
