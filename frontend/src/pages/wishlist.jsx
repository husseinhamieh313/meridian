import { Link } from "react-router-dom";
import { Heart, Star, Clock, MapPin, ChevronRight, X } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import Seo from "../components/Seo";
import { useFetch } from "../hooks/useFetch";
import { miscApi } from "../services/api";
import { usd } from "../utils/helpers";

export default function Wishlist() {
  const { data, loading, error, refetch } = useFetch(() => miscApi.getWishlist(), []);
  const items = data?.data || [];

  async function remove(tourId) {
    try {
      await miscApi.removeWish(tourId);
      refetch();
    } catch (e) {
      alert(e?.response?.data?.message || "Failed to remove.");
    }
  }

  return (
    <div className="bg-stone-50 min-h-screen">
      <Seo title="Wishlist" description="Tours you've saved for later." />

      <div className="bg-slate-900 py-14">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Wishlist" }]} />
          <h1 className="font-serif text-3xl sm:text-4xl text-white">My wishlist</h1>
          <p className="text-slate-400 mt-2">Tours you've saved to think over.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-6">{error}</div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 h-72 animate-pulse" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Heart className="w-10 h-10 text-slate-300 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-900 mb-1">Your wishlist is empty</h3>
            <p className="text-sm text-slate-500 mb-6">Tap the heart on any tour to save it here.</p>
            <Link to="/tours"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors">
              Browse tours <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-lg transition-shadow group">
                <div className="relative h-44 overflow-hidden">
                  <Link to={"/tours/" + t.id}>
                    <img src={t.cover_image} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </Link>
                  <button
                    onClick={() => remove(t.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-red-500 transition-colors"
                    title="Remove from wishlist"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {t.destination_name}, {t.country}
                  </p>
                  <Link to={"/tours/" + t.id}>
                    <h3 className="font-serif text-lg text-slate-900 mt-1 leading-snug hover:text-cyan-800 transition-colors">{t.title}</h3>
                  </Link>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mt-3">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {t.duration_days} days</span>
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> {t.rating}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-serif text-lg text-slate-900">{usd(t.price)}</span>
                    <Link to={"/tours/" + t.id}
                      className="bg-slate-900 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors">
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}