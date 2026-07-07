import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { adminApi } from "../../services/adminApi";

const STATUS_COLORS = {
  confirmed: "bg-green-100 text-green-700",
  pending:   "bg-amber-100 text-amber-700",
  cancelled: "bg-red-100   text-red-700",
};

export default function AdminBookings() {
  const [filter, setFilter] = useState("all");
  const { data, loading, error, refetch } = useFetch(
    () => adminApi.getBookings({ status: filter === "all" ? undefined : filter, limit: 100 }),
    [filter]
  );
  const bookings = data?.data || [];

  async function updateStatus(id, status) {
    try {
      await adminApi.updateBooking(id, { status });
      refetch();
    } catch (e) {
      alert(e?.response?.data?.message || "Failed to update.");
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Bookings</h1>
        <p className="text-slate-500 text-sm mt-1">View and manage all trip reservations.</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {["all","pending","confirmed","cancelled"].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={"text-sm px-4 py-2 rounded-full border transition-colors capitalize " +
              (filter === s ? "bg-slate-900 text-white border-slate-900" : "border-slate-300 text-slate-600 hover:border-slate-500")}>
            {s}
          </button>
        ))}
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-4">{error}</div>}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                {["Reference","Guest","Tour","Departure","Travelers","Total","Status","Actions"].map((h) => (
                  <th key={h} className="text-left text-xs uppercase tracking-wide text-slate-500 px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    {Array.from({ length: 8 }).map((__, j) => (
                      <td key={j} className="px-4 py-3"><div className="h-3 bg-slate-200 rounded w-20" /></td>
                    ))}
                  </tr>
                ))
              ) : bookings.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-400 text-sm">No bookings found.</td></tr>
              ) : bookings.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">{b.reference}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">{b.user_name}</div>
                    <div className="text-xs text-slate-400">{b.user_email}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-700 max-w-[160px] truncate">{b.tour_title}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {b.depart_date ? new Date(b.depart_date).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}) : "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-center">{b.travelers}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">${Number(b.total_price).toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={"text-xs px-2.5 py-1 rounded-full font-medium capitalize " + (STATUS_COLORS[b.status] || "bg-slate-100 text-slate-600")}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {b.status !== "confirmed" && (
                        <button onClick={() => updateStatus(b.id, "confirmed")}
                          className="text-xs bg-green-100 hover:bg-green-200 text-green-700 px-2.5 py-1 rounded-lg transition-colors">
                          Confirm
                        </button>
                      )}
                      {b.status !== "cancelled" && (
                        <button onClick={() => updateStatus(b.id, "cancelled")}
                          className="text-xs bg-red-100 hover:bg-red-200 text-red-700 px-2.5 py-1 rounded-lg transition-colors">
                          Cancel
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}