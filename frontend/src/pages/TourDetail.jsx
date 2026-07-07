import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { MapPin, Clock, Users, Star, Sparkles, Check, X, Plane, Minus, Plus, PenLine, LogIn } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import TicketDivider from "../components/TicketDivider";
import Barcode from "../components/Barcode";
import TestimonialCard from "../components/TestimonialCard";
import ReviewModal from "../components/ReviewModal";
import Seo from "../components/Seo";
import { SkeletonText } from "../components/Skeleton";
import ErrorBanner from "../components/ErrorBanner";
import { useFetch } from "../hooks/useFetch";
import { toursApi } from "../services/api";
import { usd } from "../utils/helpers";

export default function TourDetail() {
  const { tourId } = useParams();
  const navigate = useNavigate();
  const [travelers, setTravelers] = useState(2);
  const [scheduleId, setScheduleId] = useState(null);
  const [tab, setTab] = useState("Overview");
  const [showReviewModal, setShowReviewModal] = useState(false);

  const { data, loading, error, refetch } = useFetch(() => toursApi.getOne(tourId), [tourId]);
  const t = data?.data;

  const isLoggedIn = !!localStorage.getItem("meridian_token");

  // Set default scheduleId once data loads
  if (t && t.schedules?.length && scheduleId === null) {
    setScheduleId(t.schedules[0].id);
  }

  const activeSchedule = t?.schedules?.find((s) => s.id === scheduleId) || t?.schedules?.[0];
  const price = activeSchedule?.price_override ?? t?.price ?? 0;
  const tabs = ["Overview", "Itinerary", "Included", "Reviews"];

  if (error) return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <ErrorBanner message={error} onRetry={refetch} />
    </div>
  );

  if (loading || !t) return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
      <div className="h-96 bg-slate-200 rounded-2xl animate-pulse mb-8" />
      <SkeletonText lines={6} />
    </div>
  );

  return (
    <div className="bg-stone-50 min-h-screen">
      <Seo
        title={t.title}
        description={t.highlights?.[0] || `${t.duration_days}-day tour to ${t.destination_name}, ${t.country}.`}
        image={t.cover_image}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Tours", to: "/tours" }, { label: t.title }]} />
      </div>

      {/* GALLERY */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-3 gap-3 h-[420px]">
        <div className="sm:col-span-2 rounded-2xl overflow-hidden">
          <img src={t.cover_image || t.images?.[0]?.url} alt={t.title} className="w-full h-full object-cover" />
        </div>
        <div className="hidden sm:grid grid-rows-2 gap-3">
          {(t.images || []).slice(1, 3).map((img, i) => (
            <div key={i} className="rounded-2xl overflow-hidden">
              <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
        {/* LEFT — main content */}
        <div>
          <p className="text-sm text-slate-500 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" /> {t.destination_name}, {t.country}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-slate-900 mt-1">{t.title}</h1>
          <div className="flex items-center gap-5 text-sm text-slate-600 mt-3 flex-wrap">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {t.duration_days} days</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {t.group_min}–{t.group_max} travelers</span>
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {t.rating} ({t.review_count} reviews)
            </span>
            <span className="bg-sky-100 text-cyan-800 px-2.5 py-1 rounded-full text-xs font-medium">{t.category}</span>
          </div>

          {/* TABS */}
          <div className="flex gap-1 border-b border-slate-200 mt-8">
            {tabs.map((tb) => (
              <button
                key={tb}
                onClick={() => setTab(tb)}
                className={
                  "px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors " +
                  (tab === tb
                    ? "border-amber-600 text-slate-900"
                    : "border-transparent text-slate-500 hover:text-slate-800")
                }
              >
                {tb}
                {tb === "Reviews" && t.review_count > 0 && (
                  <span className="ml-1.5 text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">
                    {t.review_count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* TAB: Overview */}
          {tab === "Overview" && (
            <div className="mt-6">
              <h3 className="font-semibold text-slate-900 mb-2">Highlights</h3>
              <ul className="space-y-2 mb-6">
                {(t.highlights || []).map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <Sparkles className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" /> {h}
                  </li>
                ))}
              </ul>
              <h3 className="font-semibold text-slate-900 mb-2">Hotel &amp; transportation</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Accommodation is hand-picked per destination, ranging from heritage guesthouses to mountain huts.
                Ground transport between every listed stop is included; only international flights are arranged separately.
              </p>
            </div>
          )}

          {/* TAB: Itinerary */}
          {tab === "Itinerary" && (
            <div className="mt-6 space-y-5">
              {(t.itinerary || []).map((it, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-20 shrink-0 text-xs font-semibold text-amber-700 pt-1 font-mono">{it.day}</div>
                  <div className="flex-1 pb-5 border-b border-slate-200 last:border-0">
                    <div className="font-semibold text-slate-900">{it.title}</div>
                    <div className="text-sm text-slate-600 mt-1 leading-relaxed">{it.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: Included / Excluded */}
          {tab === "Included" && (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Included</h3>
                <ul className="space-y-2">
                  {(t.included || []).map((it, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Excluded</h3>
                <ul className="space-y-2">
                  {(t.excluded || []).map((it, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <X className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB: Reviews */}
          {tab === "Reviews" && (
            <div className="mt-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <h3 className="font-semibold text-slate-900">
                  Traveler reviews
                  {(t.reviews || []).length > 0 && (
                    <span className="ml-2 text-sm font-normal text-slate-400">({(t.reviews || []).length})</span>
                  )}
                </h3>

                {isLoggedIn ? (
                  <button
                    onClick={() => setShowReviewModal(true)}
                    className="flex items-center gap-2 bg-slate-900 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-colors"
                  >
                    <PenLine className="w-4 h-4" /> Write a review
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="flex items-center gap-2 border border-slate-300 hover:border-amber-500 text-slate-600 hover:text-amber-700 text-sm font-medium px-4 py-2.5 rounded-full transition-colors"
                  >
                    <LogIn className="w-4 h-4" /> Sign in to review
                  </Link>
                )}
              </div>

              {/* Reviews */}
              {(t.reviews || []).length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {t.reviews.map((rv, i) => (
                    <TestimonialCard
                      key={i}
                      t={{
                        name:   rv.reviewer_name,
                        from:   "",
                        tour:   t.title,
                        quote:  rv.body,
                        rating: rv.rating,
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-stone-50 border border-slate-200 rounded-2xl p-10 text-center">
                  <div className="flex justify-center mb-3">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="w-6 h-6 text-slate-200" />)}
                  </div>
                  <p className="text-sm text-slate-500">No approved reviews yet — be the first.</p>
                  {isLoggedIn && (
                    <button
                      onClick={() => setShowReviewModal(true)}
                      className="mt-4 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
                    >
                      Write the first review
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT — booking card */}
        <div>
          <div className="lg:sticky lg:top-28 bg-white rounded-2xl border-2 border-slate-900 overflow-hidden shadow-xl">
            <div className="bg-slate-900 px-5 py-4 flex items-center justify-between font-mono">
              <span className="text-amber-400 text-xs tracking-widest">BOARDING PASS</span>
              <span className="text-slate-400 text-xs">{t.code}</span>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-mono">
                <span>FROM</span><span>TO</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif text-xl text-slate-900">HOME</span>
                <Plane className="w-4 h-4 text-amber-600" />
                <span className="font-serif text-xl text-slate-900">{t.dest_code}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wide text-slate-500">Departure</label>
                  <select
                    value={scheduleId || ""}
                    onChange={(e) => setScheduleId(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded-lg px-2 py-2 text-sm mt-1"
                  >
                    {(t.schedules || []).map((s) => (
                      <option key={s.id} value={s.id}>
                        {new Date(s.depart_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        {s.seats_total - s.seats_taken <= 3 ? ` (${s.seats_total - s.seats_taken} left)` : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wide text-slate-500">Travelers</label>
                  <div className="flex items-center border border-slate-300 rounded-lg mt-1">
                    <button onClick={() => setTravelers(Math.max(1, travelers - 1))} className="px-2.5 py-2 text-slate-500">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="flex-1 text-center text-sm">{travelers}</span>
                    <button onClick={() => setTravelers(travelers + 1)} className="px-2.5 py-2 text-slate-500">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <TicketDivider />
              <div className="flex items-center justify-between mt-4 mb-5">
                <span className="text-sm text-slate-500">Total ({travelers} × {usd(price)})</span>
                <span className="font-serif text-2xl text-slate-900">{usd(price * travelers)}</span>
              </div>
              <button
                onClick={() => navigate("/booking/" + t.id, { state: { travelers, scheduleId, price } })}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold py-3.5 rounded-xl transition-colors"
              >
                Reserve this trip
              </button>
              <div className="mt-4"><Barcode /></div>
            </div>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <ReviewModal
          tourId={t.id}
          tourTitle={t.title}
          onClose={() => setShowReviewModal(false)}
          onSubmitted={refetch}
        />
      )}
    </div>
  );
}