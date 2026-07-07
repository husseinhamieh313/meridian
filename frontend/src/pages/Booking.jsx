import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import TicketDivider from "../components/TicketDivider";
import Barcode from "../components/Barcode";
import ErrorBanner from "../components/ErrorBanner";
import { useFetch } from "../hooks/useFetch";
import { toursApi, bookingsApi } from "../services/api";
import { usd } from "../utils/helpers";

export default function Booking() {
  const { tourId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prefill = location.state || {};

  const { data, loading } = useFetch(() => toursApi.getOne(tourId), [tourId]);
  const t = data?.data;

  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    travelers: prefill.travelers || 2,
    scheduleId: prefill.scheduleId || null,
    notes: "",
  });
  const [confirmed, setConfirmed] = useState(false);
  const [reference, setReference] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) { setForm((f) => ({ ...f, [field]: value })); }

  const activeSchedule = t?.schedules?.find((s) => s.id === (form.scheduleId || t?.schedules?.[0]?.id)) || t?.schedules?.[0];
  const price = prefill.price || activeSchedule?.price_override || t?.price || 0;
  const total = price * form.travelers;

  async function submit() {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Name, email and phone are required."); return;
    }
    setError("");
    setSubmitting(true);

    const token = localStorage.getItem("meridian_token");
    if (!token) {
      // Not logged in — simulate a guest confirmation
      setReference("MRD-" + Math.random().toString(36).slice(2,8).toUpperCase());
      setConfirmed(true);
      setSubmitting(false);
      return;
    }

    try {
      const res = await bookingsApi.create({
        tour_id: Number(tourId),
        schedule_id: form.scheduleId || activeSchedule?.id,
        travelers: form.travelers,
        special_notes: form.notes,
      });
      setReference(res.data.reference);
      setConfirmed(true);
    } catch (err) {
      setError(err?.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading || !t) {
    return <div className="bg-stone-50 min-h-screen py-20 text-center"><div className="animate-spin w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full mx-auto" /></div>;
  }

  if (confirmed) {
    return (
      <div className="bg-stone-50 min-h-screen py-16">
        <div className="max-w-xl mx-auto px-5">
          <div className="bg-white rounded-2xl border-2 border-slate-900 overflow-hidden shadow-xl">
            <div className="bg-slate-900 px-6 py-5 flex items-center justify-between font-mono">
              <span className="text-amber-400 text-xs tracking-widest">TICKET ISSUED</span>
              <span className="text-slate-400 text-xs">{reference}</span>
            </div>
            <div className="p-6">
              <h2 className="font-serif text-2xl text-slate-900 mb-1">Reservation confirmed</h2>
              <p className="text-sm text-slate-600 mb-6">A confirmation has been sent to {form.email}. Our team will follow up with payment details within 24 hours.</p>
              <div className="flex items-center justify-between text-sm text-slate-500 mb-1 font-mono"><span>PASSENGER</span><span>DESTINATION</span></div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-serif text-lg text-slate-900">{form.name}</span>
                <span className="font-serif text-lg text-slate-900">{t.dest_code}</span>
              </div>
              <TicketDivider />
              <div className="grid grid-cols-2 gap-4 mt-5 text-sm">
                <div><div className="text-slate-500 text-xs">Tour</div><div className="text-slate-900 font-medium">{t.title}</div></div>
                <div><div className="text-slate-500 text-xs">Departure</div>
                  <div className="text-slate-900 font-medium">
                    {activeSchedule ? new Date(activeSchedule.depart_date).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}) : "—"}
                  </div>
                </div>
                <div><div className="text-slate-500 text-xs">Travelers</div><div className="text-slate-900 font-medium">{form.travelers}</div></div>
                <div><div className="text-slate-500 text-xs">Total due</div><div className="text-slate-900 font-medium">{usd(total)}</div></div>
              </div>
              <div className="mt-6"><Barcode /></div>
            </div>
          </div>
          <div className="flex gap-3 mt-6 justify-center flex-wrap">
            <button onClick={() => navigate("/tours")} className="border border-slate-300 hover:border-slate-500 text-slate-800 text-sm font-semibold px-6 py-3 rounded-full transition-colors">Browse more tours</button>
            <button onClick={() => navigate("/")} className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors">Back to home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: t.title, to: "/tours/" + t.id }, { label: "Booking" }]} />
        <h1 className="font-serif text-3xl text-slate-900 mb-8">Complete your reservation</h1>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h3 className="font-semibold text-slate-900 mb-5">Traveler details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[["name","Full name","Jordan Avery"],["email","Email","you@email.com"],["phone","Phone","+1 555 010 1234"]].map(([field,label,ph]) => (
                <div key={field}>
                  <label className="text-xs uppercase tracking-wide text-slate-500">{label}</label>
                  <input value={form[field]} onChange={(e) => update(field, e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 mt-1.5 text-sm" placeholder={ph} />
                </div>
              ))}
              <div>
                <label className="text-xs uppercase tracking-wide text-slate-500">Travelers</label>
                <input type="number" min="1" value={form.travelers} onChange={(e) => update("travelers", Math.max(1, parseInt(e.target.value||"1",10)))}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 mt-1.5 text-sm" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-slate-500">Departure</label>
                <select value={form.scheduleId || activeSchedule?.id || ""} onChange={(e) => update("scheduleId", Number(e.target.value))}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 mt-1.5 text-sm">
                  {(t.schedules||[]).map((s) => (
                    <option key={s.id} value={s.id}>
                      {new Date(s.depart_date).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-5">
              <label className="text-xs uppercase tracking-wide text-slate-500">Special requests</label>
              <textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} rows="3"
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 mt-1.5 text-sm" placeholder="Dietary needs, room preferences, anything else." />
            </div>
            <div className="border border-dashed border-slate-300 rounded-xl p-5 text-sm text-slate-500 bg-stone-50 mt-8">
              Payment integration placeholder — Stripe or PayPal would be wired here. No charge is made in this prototype.
            </div>
            {error && <ErrorBanner message={error} className="mt-4" />}
            <button onClick={submit} disabled={submitting}
              className="mt-6 bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white text-sm font-semibold px-8 py-3.5 rounded-full transition-colors">
              {submitting ? "Confirming…" : "Confirm reservation"}
            </button>
          </div>

          <div>
            <div className="bg-white rounded-2xl border-2 border-slate-900 overflow-hidden shadow-xl">
              <div className="bg-slate-900 px-5 py-4 flex items-center justify-between font-mono">
                <span className="text-amber-400 text-xs tracking-widest">ORDER SUMMARY</span>
                <span className="text-slate-400 text-xs">{t.code}</span>
              </div>
              <div className="p-5">
                <div className="flex gap-3 mb-4">
                  <img src={t.cover_image} className="w-16 h-16 rounded-lg object-cover" alt="" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{t.title}</div>
                    <div className="text-xs text-slate-500">{t.destination_name}, {t.country}</div>
                  </div>
                </div>
                <TicketDivider />
                <div className="space-y-2 text-sm mt-4">
                  <div className="flex justify-between text-slate-600"><span>Per traveler</span><span>{usd(price)}</span></div>
                  <div className="flex justify-between text-slate-600"><span>Travelers</span><span>×{form.travelers}</span></div>
                </div>
                <div className="flex justify-between items-center mt-5 pt-4 border-t border-slate-200">
                  <span className="font-semibold text-slate-900">Total</span>
                  <span className="font-serif text-2xl text-slate-900">{usd(total)}</span>
                </div>
              </div>
            </div>
            <div className="mt-5 bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-800">
              <div className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0" /><span>Free cancellation up to 45 days before departure.</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
