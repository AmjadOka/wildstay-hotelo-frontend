import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-stone-200">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="font-serif text-lg font-medium text-stone-900 leading-snug">
          {q}
        </span>
        <span
          className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-stone-300 text-lg leading-none text-stone-700 transition-transform duration-300 ${
            open ? "rotate-45 border-amber-600 bg-amber-600 text-white" : ""
          }`}
        >
          +
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-48 pb-6" : "max-h-0"
        }`}
      >
        <p className="text-sm font-light leading-relaxed text-stone-500">{a}</p>
      </div>
    </div>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="border border-white/10 bg-white/5 p-10 text-left transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
      <div className="mb-7 flex h-12 w-12 items-center justify-center border border-amber-400/30 bg-amber-400/10 text-xl">
        {icon}
      </div>
      <h3 className="mb-3 font-serif text-xl font-semibold text-stone-100">
        {title}
      </h3>
      <p className="text-sm font-light leading-relaxed text-stone-400">
        {desc}
      </p>
    </div>
  );
}

// ─── Trees SVG ────────────────────────────────────────────────────────────────
function Trees() {
  const trees = [
    [60, 20, 28, 92],
    [140, 40, 104, 176],
    [220, 10, 182, 258],
    [300, 55, 268, 332],
    [380, 25, 344, 416],
    [460, 45, 428, 492],
    [540, 15, 504, 576],
    [620, 50, 588, 652],
    [700, 20, 664, 736],
    [780, 35, 748, 812],
    [860, 8, 820, 900],
    [940, 42, 908, 972],
    [1020, 18, 984, 1056],
    [1100, 48, 1068, 1132],
    [1180, 28, 1144, 1216],
    [1260, 12, 1224, 1296],
    [1340, 40, 1308, 1372],
  ];
  return (
    <svg
      viewBox="0 0 1400 280"
      className="absolute bottom-0 left-0 h-[44%] w-full opacity-20"
      aria-hidden="true"
    >
      {trees.map(([cx, top, l, r], i) => (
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

const FAQS = [
  {
    q: "How far in advance can I book a cabin?",
    a: "You can book up to 12 months in advance. We recommend booking 2–3 months ahead for peak summer and holiday seasons. Last-minute availability is sometimes possible — check the live calendar on any cabin listing.",
  },
  {
    q: "What is included in the cabin price?",
    a: "Full private access, firewood, bed linens, towels, a fully equipped kitchen, high-speed WiFi, and a welcome basket of local goods. Optional breakfast add-ons are available at checkout.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Bookings cancelled 30+ days before check-in receive a full refund. Cancellations 7–29 days before check-in receive a 50% refund. Within 7 days, no refund is issued, but we may offer a credit at our discretion.",
  },
  {
    q: "Are pets allowed in the cabins?",
    a: "Several of our cabins are pet-friendly — each listing clearly indicates pet policy. A small cleaning fee of $35 per stay applies. Please let us know ahead of time so we can prepare.",
  },
  {
    q: "Can I request an early check-in or late check-out?",
    a: "Standard check-in is 3pm and checkout is 11am. Requests can be made 48 hours in advance, subject to availability. We accommodate these whenever possible, often at no extra charge.",
  },
  {
    q: "Is there a minimum stay requirement?",
    a: "Most cabins have a 2-night minimum, and 3 nights on long weekends and holidays. Some premium properties have a 4-night minimum during peak season.",
  },
];

const FEATURES = [
  {
    icon: "🏔️",
    title: "Remote & Private",
    desc: "Our cabins sit on private land — no shared walls, no neighbour noise. Just wilderness at the door.",
  },
  {
    icon: "🔥",
    title: "Real Fireplaces",
    desc: "Every cabin has a working wood fireplace or cast-iron stove. Firewood is always stocked and ready.",
  },
  {
    icon: "🌲",
    title: "Old-Growth Forests",
    desc: "We partner with conservation trusts to ensure our locations remain pristine for decades to come.",
  },
  {
    icon: "📡",
    title: "Reliable WiFi",
    desc: "Fast, private satellite internet in every cabin — for those who work remotely, or want to stream.",
  },
  {
    icon: "🧺",
    title: "Curated Welcome Kits",
    desc: "Local honey, artisan coffee, maps, and handwritten notes. Every arrival feels like coming home.",
  },
  {
    icon: "⭐",
    title: "Guaranteed Quality",
    desc: "Our 4.9 average is no accident. We personally re-inspect every cabin annually and act on every review.",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  return (
    <div className="bg-black-100 font-sans">
      {/* ── NAV ──────────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 flex h-[72px] bg-[#1A3D2A]/100 items-center justify-between border-b border-white/5 bg-[#0b1512]/93 px-12 backdrop-blur-sm">
        <a
          href="#top"
          className="flex items-center gap-2.5 no-underline"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M14 2L2 11h3v15h18V11h3L14 2z"
              stroke="#e5a43e"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M10 26V18h8v8"
              stroke="#e5a43e"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-serif text-[20px] font-semibold tracking-wide text-stone-100">
            Wild<span className="text-amber-400">Stay</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {["About", "Cabins", "FAQ", "Contact"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="text-[13px] uppercase tracking-widest text-stone-400 no-underline transition-colors hover:text-stone-100"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="rounded-sm border border-stone-500/40 bg-transparent px-5 py-2 text-[13px] uppercase tracking-wider text-stone-100 transition hover:border-stone-300/70 hover:bg-white/5"
          >
            Sign in
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="rounded-sm bg-amber-600 px-5 py-2 text-[13px] font-semibold uppercase tracking-wider text-white transition hover:-translate-y-px hover:bg-amber-500"
          >
            Book Now
          </button>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="top"
        className="relative flex min-h-[92vh] items-center overflow-hidden bg-gradient-to-br from-[#0b1512] via-[#163222] to-[#1a3d2a] px-12 py-20"
      >
        <Trees />
        {/* vertical gold rule */}
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-amber-400/20 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-2xl animate-[fadeUp_0.9s_ease_both]">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-[12px] uppercase tracking-widest text-amber-400">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Nestled in the wilderness since 2012
          </div>

          <h1 className="mb-7 font-serif text-[clamp(52px,7vw,88px)] font-semibold leading-[0.95] tracking-tight text-stone-100">
            Where stillness
            <em
              className="block italic text-amber-400 not-italic"
              style={{ fontStyle: "italic" }}
            >
              finds you.
            </em>
          </h1>

          <p className="mb-11 max-w-[420px] text-[17px] font-light leading-[1.75] text-stone-400">
            Handpicked cabins in old-growth forests. No crowds, no compromise —
            just the sound of pines and the warmth of a real fire.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => navigate("/signup")}
              className="flex items-center gap-2 rounded-sm bg-amber-600 px-9 py-4 text-[14px] font-semibold uppercase tracking-wider text-white shadow-[0_0_0_0_rgba(200,121,58,0)] transition-all hover:-translate-y-0.5 hover:bg-amber-500 hover:shadow-[0_12px_40px_rgba(200,121,58,0.4)]"
            >
              Explore cabins →
            </button>
            <a
              href="#about"
              className="rounded-sm border border-stone-500/30 px-9 py-4 text-[14px] uppercase tracking-wider text-stone-200 no-underline transition hover:border-stone-400/60 hover:bg-white/5"
            >
              Our story
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="absolute bottom-12 right-12 z-10 hidden gap-10 lg:flex">
          {[
            ["48+", "Cabins"],
            ["4.9★", "Avg. rating"],
            ["12k", "Stays booked"],
          ].map(([num, label]) => (
            <div key={label}>
              <div className="font-serif text-[40px] font-semibold leading-none text-stone-100">
                {num
                  .replace(
                    /[★+k]/g,
                    (m) => `<span class="text-amber-400">${m}</span>`
                  )
                  .split("<span").length > 1 ? (
                  <>
                    {num.slice(0, -1)}
                    <span className="text-amber-400">{num.slice(-1)}</span>
                  </>
                ) : (
                  num
                )}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-widest text-stone-500">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" className="grid lg:grid-cols-2">
        {/* Left — dark panel */}
        <div className="relative flex min-h-[400px] flex-col justify-end overflow-hidden bg-gradient-to-br from-[#163222] to-[#0f2318] p-14 lg:min-h-0">
          <div
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg,transparent,transparent 24px,rgba(78,140,100,0.5) 24px,rgba(78,140,100,0.5) 25px)",
            }}
            aria-hidden="true"
          />
          <div className="relative z-10">
            <div className="mb-4 font-serif text-[120px] leading-[0.5] text-amber-400/30">
              "
            </div>
            <p className="font-serif text-[28px] italic leading-snug text-stone-100">
              The forest is not a place you visit. It's a place you become.
            </p>
            <p className="mt-5 text-[12px] uppercase tracking-widest text-stone-500">
              — Elara Voss, Founder
            </p>
          </div>
        </div>

        {/* Right — cream panel */}
        <div className="flex flex-col justify-center bg-stone-200 px-16 py-20">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-600">
            Our story
          </p>
          <h2 className="mb-6 font-serif text-[clamp(32px,4vw,48px)] font-semibold leading-tight text-stone-900">
            Built for those who need to disappear
          </h2>
          <p className="mb-4 text-[16px] font-light leading-relaxed text-stone-500">
            We started WildStay after realising that true rest had become rare.
            Every trip felt rushed, crowded, or performative. In 2012, we found
            our first cabin — a forgotten woodsman's lodge near the Cascades —
            and knew we'd found something worth sharing.
          </p>
          <p className="mb-8 text-[16px] font-light leading-relaxed text-stone-500">
            Today we're a collective of 48 hand-selected properties across six
            wilderness regions. Every cabin is personally inspected. Every host
            is known by name.
          </p>
          <div className="grid grid-cols-2 gap-5">
            {[
              ["Hand-selected", "Every property passes a 40-point inspection"],
              ["Human support", "A real person answers within 2 hours"],
              ["Leave no trace", "Certified low-impact stays since 2016"],
              ["Local first", "Every host is community-rooted"],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="border-l-2 border-amber-600 bg-amber-600/5 px-4 py-4"
              >
                <p className="mb-1.5 text-[12px] font-semibold uppercase tracking-wide text-stone-800">
                  {title}
                </p>
                <p className="text-[13px] font-light leading-relaxed text-stone-500">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <section id="cabins" className="bg-[#163222] px-12 py-24 text-center">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-400">
          Why guests return
        </p>
        <h2 className="mb-16 font-serif text-[clamp(36px,4vw,52px)] font-semibold leading-tight text-stone-100">
          Every detail, considered.
        </h2>
        <div className="mx-auto grid max-w-5xl gap-px sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section id="faq" className="bg-stone-100 px-6 py-24">
        <div className="mx-auto max-w-2xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-600">
            Common questions
          </p>
          <h2 className="mb-14 font-serif text-[clamp(32px,4vw,48px)] font-semibold leading-tight text-stone-900">
            Everything you need to know
          </h2>
          {FAQS.map((faq) => (
            <FaqItem key={faq.q} {...faq} />
          ))}
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer
        id="contact"
        className="border-t border-white/5 bg-[#0b1512] px-12 pb-10 pt-20"
      >
        <div className="grid gap-14 lg:grid-cols-[1.8fr_1fr_1fr_1.4fr]">
          {/* Brand */}
          <div>
            <p className="mb-4 font-serif text-2xl font-semibold text-stone-100">
              Wild<span className="text-amber-400">Stay</span>
            </p>
            <p className="mb-7 max-w-[240px] text-[14px] font-light leading-relaxed text-stone-500">
              Handpicked wilderness cabins for those who believe the best things
              happen far from everywhere else.
            </p>
            <div className="flex gap-3">
              {["IG", "TW", "FB", "YT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center border border-white/10 text-[11px] font-mono text-stone-500 no-underline transition hover:border-amber-400/50 hover:text-amber-400"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-600">
              Explore
            </p>
            <div className="flex flex-col gap-3">
              {[
                "Browse Cabins",
                "New Listings",
                "Last-Minute Deals",
                "Gift Cards",
                "Seasonal Guides",
              ].map((l) => (
                <button
                  key={l}
                  onClick={() => navigate("/signup")}
                  className="text-left text-[14px] font-light text-stone-500 transition hover:text-stone-100"
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-600">
              Company
            </p>
            <div className="flex flex-col gap-3">
              {[
                "About Us",
                "Host a Cabin",
                "Sustainability",
                "Press",
                "Careers",
              ].map((l) => (
                <a
                  key={l}
                  href="#about"
                  className="text-[14px] font-light text-stone-500 no-underline transition hover:text-stone-100"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-600">
              Stay in the loop
            </p>
            <p className="mb-5 text-[14px] font-light leading-relaxed text-stone-500">
              New cabins, seasonal offers, and quiet dispatches from the forest.
            </p>
            {newsletterDone ? (
              <p className="text-[14px] text-amber-400">You're subscribed 🌲</p>
            ) : (
              <div className="flex">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 border border-white/10 bg-white/5 px-4 py-3 text-[13px] text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-400/40"
                />
                <button
                  onClick={() => {
                    if (!newsletterEmail.includes("@")) return;
                    setNewsletterDone(true);
                  }}
                  className="bg-amber-600 px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-amber-500"
                >
                  Subscribe
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-8">
          <p className="text-[12px] text-stone-600">
            © {new Date().getFullYear()} WildStay. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (l) => (
                <a
                  key={l}
                  href="#"
                  className="text-[12px] text-stone-600 no-underline transition hover:text-stone-400"
                >
                  {l}
                </a>
              )
            )}
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
