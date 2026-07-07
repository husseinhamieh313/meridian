import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { adminApi } from "../../services/adminApi";
import { Check, X, Trash2, Star } from "lucide-react";
import api from "../../services/api";

// ─── Shared review card ───────────────────────────────────────
function ReviewCard({ r, onApprove, onReject, onDelete }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1 flex-wrap">
            <span className="font-semibold text-slate-900 text-sm">{r.reviewer_name || r.name}</span>
            {(r.reviewer_email || r.location) && (
              <span className="text-xs text-slate-400">{r.reviewer_email || r.location}</span>
            )}
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={"w-3 h-3 " + (i < r.rating ? "text-amber-500 fill-amber-500" : "text-slate-200")} />
              ))}
            </div>
          </div>
          {r.tour_title && (
            <div className="text-xs text-amber-700 bg-amber-50 inline px-2 py-0.5 rounded-full mb-2">
              {r.tour_title}
            </div>
          )}
          <p className="text-sm text-slate-700 mt-2 leading-relaxed">{r.body}</p>
          <div className="text-xs text-slate-400 mt-2">
            {new Date(r.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </div>
        </div>
        <div className="flex gap-1 shrink-0">
          {r.status !== "approved" && (
            <button onClick={() => onApprove(r.id)}
              className="p-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-xl transition-colors" title="Approve">
              <Check className="w-4 h-4" />
            </button>
          )}
          {r.status !== "rejected" && (
            <button onClick={() => onReject(r.id)}
              className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors" title="Reject">
              <X className="w-4 h-4" />
            </button>
          )}
          <button onClick={() => onDelete(r.id)}
            className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-colors" title="Delete">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Tour Reviews tab ─────────────────────────────────────────
function TourReviewsTab() {
  const [filter, setFilter] = useState("pending");
  const { data, loading, error, refetch } = useFetch(
    () => adminApi.getReviews({ status: filter, limit: 100 }), [filter]
  );
  const reviews = data?.data || [];

  async function approve(id) {
    try { await adminApi.updateReview(id, { status: "approved" }); refetch(); }
    catch (e) { alert(e?.response?.data?.message || "Failed."); }
  }
  async function reject(id) {
    try { await adminApi.updateReview(id, { status: "rejected" }); refetch(); }
    catch (e) { alert(e?.response?.data?.message || "Failed."); }
  }
  async function remove(id) {
    if (!window.confirm("Delete this review?")) return;
    try { await adminApi.deleteReview(id); refetch(); }
    catch (e) { alert(e?.response?.data?.message || "Failed."); }
  }

  return (
    <div>
      <div className="flex gap-2 mb-5">
        {["pending", "approved", "rejected"].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={"text-sm px-4 py-2 rounded-full border transition-colors capitalize " +
              (filter === s ? "bg-slate-900 text-white border-slate-900" : "border-slate-300 text-slate-600 hover:border-slate-500")}>
            {s}
          </button>
        ))}
      </div>
      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-4">{error}</div>}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="bg-white rounded-2xl border border-slate-200 h-28 animate-pulse" />)}
        </div>
      ) : reviews.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400 text-sm">No {filter} tour reviews.</div>
      ) : (
        <div className="space-y-3">
          {reviews.map((r) => (
            <ReviewCard key={r.id} r={r} onApprove={approve} onReject={reject} onDelete={remove} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Site Reviews tab ─────────────────────────────────────────
function SiteReviewsTab() {
  const [filter, setFilter] = useState("pending");
  const { data, loading, error, refetch } = useFetch(
    () => api.get("/admin/site-reviews", { params: { status: filter, limit: 100 } }), [filter]
  );
  const reviews = data?.data?.data || [];

  async function approve(id) {
    try { await api.put(`/admin/site-reviews/${id}`, { status: "approved" }); refetch(); }
    catch (e) { alert(e?.response?.data?.message || "Failed."); }
  }
  async function reject(id) {
    try { await api.put(`/admin/site-reviews/${id}`, { status: "rejected" }); refetch(); }
    catch (e) { alert(e?.response?.data?.message || "Failed."); }
  }
  async function remove(id) {
    if (!window.confirm("Delete this review?")) return;
    try { await api.delete(`/admin/site-reviews/${id}`); refetch(); }
    catch (e) { alert(e?.response?.data?.message || "Failed."); }
  }

  return (
    <div>
      <div className="flex gap-2 mb-5">
        {["pending", "approved", "rejected"].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={"text-sm px-4 py-2 rounded-full border transition-colors capitalize " +
              (filter === s ? "bg-slate-900 text-white border-slate-900" : "border-slate-300 text-slate-600 hover:border-slate-500")}>
            {s}
          </button>
        ))}
      </div>
      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-4">{error}</div>}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="bg-white rounded-2xl border border-slate-200 h-28 animate-pulse" />)}
        </div>
      ) : reviews.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400 text-sm">No {filter} site reviews.</div>
      ) : (
        <div className="space-y-3">
          {reviews.map((r) => (
            <ReviewCard key={r.id} r={r} onApprove={approve} onReject={reject} onDelete={remove} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────
export default function AdminReviews() {
  const [tab, setTab] = useState("site");

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Reviews</h1>
        <p className="text-slate-500 text-sm mt-1">Moderate website and tour reviews before they go live.</p>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-1 border-b border-slate-200 mb-6">
        {[
          { id: "site",  label: "Website reviews" },
          { id: "tours", label: "Tour reviews" },
        ].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={"px-5 py-3 text-sm font-medium border-b-2 -mb-px transition-colors " +
              (tab === t.id ? "border-amber-600 text-slate-900" : "border-transparent text-slate-500 hover:text-slate-800")}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "site"  && <SiteReviewsTab />}
      {tab === "tours" && <TourReviewsTab />}
    </div>
  );
}