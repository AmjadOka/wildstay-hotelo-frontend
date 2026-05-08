import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSignUp } from "../api/auth.mutation";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";

function Trees() {
  const pts: number[][] = [
    [60, 20, 28, 92],
    [300, 55, 268, 332],
    [540, 15, 504, 576],
    [780, 35, 748, 812],
    [1020, 18, 984, 1056],
    [1260, 12, 1224, 1296],
  ];
  return (
    <svg
      viewBox="0 0 1400 280"
      className="absolute bottom-0 left-0 h-[42%] w-full opacity-15"
      aria-hidden="true"
    >
      {pts.map(([cx, top, l, r], i) => (
        <g key={i}>
          <polygon points={`${cx},${top} ${l},280 ${r},280`} fill="#2e6345" />
          <polygon
            points={`${cx},${top + 20} ${l + 10},${top + 80} ${r - 10},${
              top + 80
            }`}
            fill="#4e8c64"
          />
          <rect x={cx - 8} y={265} width={16} height={18} fill="#163222" />
        </g>
      ))}
    </svg>
  );
}

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const signUp = useSignUp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    signUp.mutate(
      { name, email, password },
      {
        onSuccess: (data) => {
          if (data.status >= 400) {
            toast.error(data.message);
          } else {
            toast.success("Welcome to WildStay!");
            navigate("/cabins", { replace: true });
          }
        },
        onError: (err) => toast.error(err.message),
      }
    );
  };

  return (
    <div className="flex min-h-screen">
      {/* LEFT visual panel */}
      <div className="relative hidden flex-col justify-end overflow-hidden bg-gradient-to-br from-[#071010] via-[#0f2318] to-[#1a3320] p-[72px] lg:flex lg:flex-1">
        <Trees />
        <Link
          to="/"
          className="absolute left-8 top-8 flex items-center gap-1.5 text-[13px] text-stone-500 no-underline transition hover:text-stone-300"
        >
          <ArrowLeft size={14} /> Back to site
        </Link>
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg,transparent,transparent 24px,rgba(78,140,100,0.5) 24px,rgba(78,140,100,0.5) 25px)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10">
          <h1 className="mb-5 font-serif text-[clamp(40px,5vw,68px)] font-semibold leading-[0.95] text-stone-100">
            Join the
            <br />
            <em className="italic text-amber-400">wilderness.</em>
          </h1>
          <p className="mb-10 max-w-[340px] text-[16px] font-light leading-relaxed text-stone-400">
            48 handpicked cabins. 12,400 guests. Every one of them wished they'd
            come sooner.
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-xs">
            {[
              ["48+", "Cabins"],
              ["4.9★", "Rating"],
              ["12k", "Happy guests"],
              ["0", "Hidden fees"],
            ].map(([n, l]) => (
              <div
                key={l}
                className="border border-white/10 bg-white/5 px-4 py-3"
              >
                <p className="font-serif text-2xl font-semibold text-amber-400">
                  {n}
                </p>
                <p className="text-[11px] uppercase tracking-widest text-stone-500">
                  {l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT form panel */}
      <div className="relative flex w-full flex-col items-center justify-center bg-stone-50 px-8 py-16 lg:w-[480px] lg:flex-none">
        <Link
          to="/"
          className="absolute left-6 top-6 flex items-center gap-1.5 text-[13px] text-stone-400 no-underline transition hover:text-stone-700 lg:hidden"
        >
          <ArrowLeft size={14} /> Back
        </Link>
        <div className="w-full max-w-[340px]">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 2L2 11h3v15h18V11h3L14 2z"
                stroke="#163222"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M10 26V18h8v8"
                stroke="#163222"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-serif text-lg font-semibold text-stone-900">
              Wild<span className="text-amber-600">Stay</span>
            </span>
          </div>

          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-600">
            New here
          </p>
          <h2 className="mb-1.5 font-serif text-[42px] font-semibold leading-none text-stone-900">
            Create account
          </h2>
          <p className="mb-9 text-[14px] font-light text-stone-400">
            Join 12,400+ guests in the wild.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              {
                label: "Full name",
                id: "name",
                type: "text",
                value: name,
                setter: setName,
                placeholder: "Jane Doe",
                autocomplete: "name",
              },
              {
                label: "Email address",
                id: "email",
                type: "email",
                value: email,
                setter: setEmail,
                placeholder: "you@example.com",
                autocomplete: "email",
              },
              {
                label: "Password",
                id: "password",
                type: "password",
                value: password,
                setter: setPassword,
                placeholder: "Min. 8 characters",
                autocomplete: "new-password",
              },
            ].map(
              ({
                label,
                id,
                type,
                value,
                setter,
                placeholder,
                autocomplete,
              }) => (
                <div key={id}>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                    {label}
                  </label>
                  <input
                    id={id}
                    type={type}
                    required
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    placeholder={placeholder}
                    autoComplete={autocomplete}
                    className="w-full bg-stone-200/70 px-4 py-3.5 text-[15px] text-stone-900 placeholder:text-stone-400 outline-none transition focus:bg-white focus:ring-2 focus:ring-amber-500/30 rounded-none border-0"
                  />
                </div>
              )
            )}

            <button
              type="submit"
              disabled={signUp.isPending}
              className="flex w-full items-center justify-center gap-2 bg-stone-900 py-4 text-[14px] font-semibold uppercase tracking-wider text-stone-100 transition hover:-translate-y-px hover:bg-[#163222] hover:shadow-[0_8px_24px_rgba(11,21,18,0.2)] disabled:opacity-60 disabled:translate-y-0 rounded-none mt-2"
            >
              {signUp.isPending ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-stone-500 border-t-stone-100" />
                  Creating account…
                </>
              ) : (
                "Create account →"
              )}
            </button>
          </form>

          <div className="my-7 flex items-center gap-4 text-[12px] tracking-wider text-stone-300">
            <span className="flex-1 border-t border-stone-200" />
            <span>or</span>
            <span className="flex-1 border-t border-stone-200" />
          </div>

          <p className="text-center text-[13px] font-light text-stone-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-stone-900 no-underline transition hover:text-amber-700"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
