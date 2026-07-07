import { Link } from "react-router-dom";
import { MapPin, Star } from "lucide-react";
import CategoryIcon from "./CategoryIcon";
import { img, usd } from "../utils/helpers";

export default function DestinationCard({ d, to }) {
  return (
    <Link
      to={to}
      className="block text-left bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={img(d.seed, 480, 360)}
          alt={d.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div
          className="absolute top-3 right-3 w-11 h-11 rounded-full bg-white/90 border-2 border-amber-500 flex items-center justify-center font-mono"
          title="Destination code"
        >
          <span className="text-[10px] font-bold text-slate-900">{d.code}</span>
        </div>
        <div className="absolute bottom-3 left-3 bg-slate-900/80 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
          <CategoryIcon category={d.category} className="w-3 h-3" /> {d.category}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-serif text-lg text-slate-900">{d.name}</h3>
            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3" /> {d.country}
            </p>
          </div>
          <div className="flex items-center gap-1 text-sm text-slate-700">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> {d.rating}
          </div>
        </div>
        <p className="text-sm text-slate-600 mt-3 leading-relaxed">{d.blurb}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-slate-500">From</span>
          <span className="font-serif text-lg text-slate-900">{usd(d.fromPrice)}</span>
        </div>
      </div>
    </Link>
  );
}
