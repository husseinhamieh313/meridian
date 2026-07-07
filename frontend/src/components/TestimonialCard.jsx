import { Quote } from "lucide-react";
import StarRow from "./StarRow";

export default function TestimonialCard({ t }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <Quote className="w-6 h-6 text-amber-500 mb-3" />
      <p className="text-slate-700 leading-relaxed text-[15px]">{t.quote}</p>
      <div className="mt-5 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-slate-900">{t.name}</div>
          <div className="text-xs text-slate-500">
            {t.from} &middot; {t.tour}
          </div>
        </div>
        <StarRow rating={t.rating} size="w-3.5 h-3.5" />
      </div>
    </div>
  );
}
