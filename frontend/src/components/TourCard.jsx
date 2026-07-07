import { Link } from "react-router-dom";
import { useState } from "react";
import { MapPin, Clock, Users, Star, Heart } from "lucide-react";
import TicketDivider from "./TicketDivider";
import { usd } from "../utils/helpers";
import { miscApi } from "../services/api";

export default function TourCard({ t }) {
  // Supports both API shape (destination_name, country, duration_days)
  // and legacy static shape (destId looked up externally)
  const destName = t.destination_name || "";
  const country  = t.country || "";
  const duration = t.duration_days || t.duration || 0;
  const cover    = t.cover_image || (t.seed ? `https://picsum.photos/seed/${t.seed}/480/320` : "");
  const groupStr = t.group_min && t.group_max ? `${t.group_min}–${t.group_max}` : (t.group || "");

  const [saved, setSaved]   = useState(false);
  const [busy,  setBusy]    = useState(false);
  const isLoggedIn = !!localStorage.getItem("meridian_token");

  async function toggleWishlist(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoggedIn) {
      window.location.href = "/login";
      return;
    }
    setBusy(true);
    try {
      if (saved) {
        await miscApi.removeWish(t.id);
        setSaved(false);
      } else {
        await miscApi.addWish(t.id);
        setSaved(true);
      }
    } catch {
      // silently ignore — most likely already in/out of wishlist
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <Link to={"/tours/" + t.id} className="relative h-44 overflow-hidden block">
        <img src={cover} alt={t.title} className="w-full h-full object-cover" />
        {t.is_new === 1 && (
          <div className="absolute top-3 left-3 bg-amber-600 text-white text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full">New</div>
        )}
        <div className="absolute top-3 right-3 bg-slate-900/80 text-white text-xs px-2.5 py-1 rounded-full">{t.category}</div>
        <button
          onClick={toggleWishlist}
          disabled={busy}
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-colors disabled:opacity-60"
          title={saved ? "Remove from wishlist" : "Save to wishlist"}
        >
          <Heart className={"w-4 h-4 transition-colors " + (saved ? "text-red-500 fill-red-500" : "text-slate-600")} />
        </button>
      </Link>
      <div className="p-5 flex-1 flex flex-col">
        <p className="text-xs text-slate-500 flex items-center gap-1">
          <MapPin className="w-3 h-3" /> {destName}{country ? `, ${country}` : ""}
        </p>
        <Link to={"/tours/" + t.id}>
          <h3 className="font-serif text-lg text-slate-900 mt-1 leading-snug hover:text-cyan-800 transition-colors">{t.title}</h3>
        </Link>
        <div className="flex items-center gap-4 text-xs text-slate-500 mt-3">
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {duration} days</span>
          {groupStr && <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {groupStr}</span>}
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> {t.rating}
            {t.review_count != null ? ` (${t.review_count})` : ""}
          </span>
        </div>
        <div className="mt-5 flex-1" />
        <TicketDivider />
        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-slate-500">From</div>
            <div className="font-serif text-xl text-slate-900">{usd(t.price)}</div>
          </div>
          <Link to={"/tours/" + t.id}
            className="bg-slate-900 hover:bg-amber-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors">
            View tour
          </Link>
        </div>
      </div>
    </div>
  );
}