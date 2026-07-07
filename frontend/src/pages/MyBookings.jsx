import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck, MapPin, Clock, Users, X, ChevronRight } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import Seo from "../components/Seo";
import { useFetch } from "../hooks/useFetch";
import { bookingsApi } from "../services/api";
import { usd } from "../utils/helpers";

const STATUS_STYLES = {
  confirmed: "bg-green-100 text-green-700",
  pending:   "bg-amber-100 text-amber-700",
  cancelled: "bg-red-100   text-red-700",
};

export default function MyBookings() {
  const { data, loading, error, refetch } = useFetch(() => bookingsApi.getMine(), []);
  const bookings = data?.data || [];
  const [cancellingId, setCancellingId] = useState(null);

  async function handleCancel(id) {
    if (!window.confirm("Cancel this booking? This can't be undone.")) return;
    setCancellingId(id);
    try {
      await bookingsApi.cancel(id);
      refetch();
    } catch (e) {
      alert(e?.response?.data?.message || "Failed to cancel booking.");
    } finally {
      setCancellingId(null);
    }
  }

  return (
    <div className="bg-stone-50 min-h-screen">
      <Seo title="My Bookings" description="View and manage your trip reservations." />

      <div className="bg-slate-900 py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "My Bookings" }]} />
          <h1 className="font-serif text-3xl sm:text-4xl text-white">My bookings</h1>
          <p className="text-slate-400 mt-2">Every trip you've reserved, in one place.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-6">{error}</div>
        )}

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 h-32 animate-pulse" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <CalendarCheck className="w-10 h-10 text-slate-300 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-900 mb-1">No bookings yet</h3>
            <p className="text-sm text-slate-500 mb-6">Once you reserve a trip, it'll show up here.</p>
            <Link to="/tours"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors">
              Browse tours <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-48 h-40 sm:h-auto shrink-0">
                    <img src={b.cover_image} alt={b.tour_title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className={"text-xs px-2.5 py-1 rounded-full font-medium capitalize " + (STATUS_STYLES[b.status] || "bg-slate-100 text-slate-600")}>
                          {b.status}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">{b.reference}</span>
                      </div>
                      <h3 className="font-serif text-lg text-slate-900 mb-1">{b.tour_title}</h3>
                      <p className="text-sm text-slate-500 flex items-center gap-1 mb-3">
                        <MapPin className="w-3.5 h-3.5" /> {b.destination_name}, {b.country}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-slate-600 flex-wrap">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-slate-400" />
                          {b.depart_date ? new Date(b.depart_date).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}) : "—"}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-slate-400" /> {b.travelers} traveler{b.travelers !== 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-end sm:items-end gap-2 sm:gap-3 shrink-0">
                      <div className="text-right">
                        <div className="text-xs text-slate-400">Total</div>
                        <div className="font-serif text-xl text-slate-900">{usd(b.total_price)}</div>
                      </div>
                      {b.status !== "cancelled" && (
                        <button
                          onClick={() => handleCancel(b.id)}
                          disabled={cancellingId === b.id}
                          className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 border border-red-200 hover:border-red-300 px-3 py-1.5 rounded-full transition-colors disabled:opacity-50"
                        >
                          <X className="w-3 h-3" /> {cancellingId === b.id ? "Cancelling…" : "Cancel"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                {b.special_notes && (
                  <div className="px-5 pb-4 -mt-1">
                    <p className="text-xs text-slate-500 bg-stone-50 rounded-lg px-3 py-2">
                      <span className="font-medium text-slate-600">Notes: </span>{b.special_notes}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}