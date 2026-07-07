import { useState } from "react";
import { Star, Quote, Send, Loader, Check } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import api from "../services/api";

// ─── Star Picker ──────────────────────────────────────────────
function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          onMouseEnter={() => setHover(s)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110"
        >
          <Star
            className={
              "w-8 h-8 transition-colors " +
              (s <= (hover || value)
                ? "text-amber-500 fill-amber-500"
                : "text-slate-300")
            }
          />
        </button>
      ))}
      {value > 0 && (
        <span className="ml-2 text-sm text-slate-600">
          {["", "Poor", "Fair", "Good", "Very good", "Excellent"][value]}
        </span>
      )}
    </div>
  );
}

// ─── Review Card ─────────────────────────────────────────────
function ReviewCard({ r }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <Quote className="w-6 h-6 text-amber-500 mb-3" />
      <p className="text-slate-700 leading-relaxed text-[15px]">{r.body}</p>
      <div className="mt-5 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-slate-900">{r.name}</div>
          {r.location && (
            <div className="text-xs text-slate-500 mt-0.5">{r.location}</div>
          )}
        </div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={"w-3.5 h-3.5 " + (i < r.rating ? "text-amber-500 fill-amber-500" : "text-slate-200")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Submission Form ──────────────────────────────────────────
function ReviewForm({ onSubmitted }) {
  const [form, setForm] = useState({ name: "", location: "", rating: 0, body: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function upd(k, v) { setForm((f) => ({ ...f, [k]: v })); }

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) { setError("Please enter your name."); return; }
    if (!form.rating) { setError("Please select a star rating."); return; }
    if (form.body.trim().length < 10) { setError("Please write at least 10 characters."); return; }
    setLoading(true);
    setError("");
    try {
      await api.post("/site-reviews", form);
      setDone(true);
      onSubmitted?.();
    } catch (err) {
      setError(err?.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <Check className="w-7 h-7 text-green-600" />
        </div>
        <h3 className="font-semibold text-slate-900 text-lg">Thank you!</h3>
        <p className="text-sm text-slate-500 mt-2">
          Your review has been submitted and will appear after our team approves it.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
      <h3 className="font-serif text-xl text-slate-900 mb-1">Share your experience</h3>
      <p className="text-sm text-slate-500 mb-6">
        Traveled with us? We'd love to hear how it went.
      </p>

      <form onSubmit={submit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="text-xs uppercase tracking-wide text-slate-500 font-medium">Your name</label>
            <input
              value={form.name}
              onChange={(e) => upd("name", e.target.value)}
              placeholder="Jordan Avery"
              className="w-full border border-slate-300 rounded-xl px-4 py-3 mt-1.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wide text-slate-500 font-medium">
              Where you're from <span className="normal-case text-slate-400">(optional)</span>
            </label>
            <input
              value={form.location}
              onChange={(e) => upd("location", e.target.value)}
              placeholder="London, UK"
              className="w-full border border-slate-300 rounded-xl px-4 py-3 mt-1.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-wide text-slate-500 font-medium">Your rating</label>
          <div className="mt-2">
            <StarPicker value={form.rating} onChange={(v) => upd("rating", v)} />
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-wide text-slate-500 font-medium">Your review</label>
          <textarea
            value={form.body}
            onChange={(e) => upd("body", e.target.value)}
            rows={5}
            placeholder="What made your trip memorable? What would you tell a friend who was thinking about booking?"
            className="w-full border border-slate-300 rounded-xl px-4 py-3 mt-1.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors resize-none"
          />
          <div className="text-xs text-slate-400 mt-1 text-right">{form.body.length} chars</div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
        >
          {loading ? (
            <><Loader className="w-4 h-4 animate-spin" /> Submitting…</>
          ) : (
            <><Send className="w-4 h-4" /> Submit review</>
          )}
        </button>
      </form>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────
export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const PER_PAGE = 6;

  async function load(p = 0) {
    setLoading(true);
    try {
      const res = await api.get("/site-reviews", { params: { limit: PER_PAGE, offset: p * PER_PAGE } });
      setReviews(res.data.data || []);
      setTotal(res.data.total || 0);
      setPage(p);
    } catch {
      setError("Could not load reviews.");
    } finally {
      setLoading(false);
    }
  }

  // Load on mount
  useState(() => { load(0); }, []);

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero */}
      <div className="bg-slate-900 py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Reviews" }]} />
          <h1 className="font-serif text-3xl sm:text-4xl text-white">Traveler reviews</h1>
          <p className="text-slate-400 mt-2">Real experiences from real travelers — unfiltered.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">
        {/* Reviews list */}
        <div>
          {/* Summary bar */}
          <div className="flex items-center gap-4 mb-6 bg-white rounded-2xl border border-slate-200 p-5">
            <div className="text-center">
              <div className="font-serif text-4xl text-slate-900">
                {reviews.length > 0
                  ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
                  : "—"}
              </div>
              <div className="flex justify-center mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                ))}
              </div>
              <div className="text-xs text-slate-500 mt-1">{total} review{total !== 1 ? "s" : ""}</div>
            </div>
            <div className="flex-1 space-y-1.5 pl-4 border-l border-slate-200">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = reviews.filter((r) => r.rating === star).length;
                const pct = reviews.length ? (count / reviews.length) * 100 : 0;
                return (
                  <div key={star} className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="w-3">{star}</span>
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full transition-all" style={{ width: pct + "%" }} />
                    </div>
                    <span className="w-5 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-4">{error}</div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl border border-slate-200 h-40 animate-pulse" />
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400 text-sm">
              No reviews yet — be the first!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {reviews.map((r) => <ReviewCard key={r.id} r={r} />)}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 mt-8">
              <button
                disabled={page === 0}
                onClick={() => load(page - 1)}
                className="px-4 py-2 border border-slate-300 rounded-full text-sm disabled:opacity-40 hover:border-slate-500 transition-colors"
              >
                Previous
              </button>
              <span className="text-sm text-slate-500">Page {page + 1} of {totalPages}</span>
              <button
                disabled={page >= totalPages - 1}
                onClick={() => load(page + 1)}
                className="px-4 py-2 border border-slate-300 rounded-full text-sm disabled:opacity-40 hover:border-slate-500 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>

        {/* Form */}
        <div className="lg:sticky lg:top-8 h-fit">
          <ReviewForm onSubmitted={() => load(0)} />
        </div>
      </div>
    </div>
  );
}