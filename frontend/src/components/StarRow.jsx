import { Star } from "lucide-react";

export default function StarRow({ rating, size = "w-4 h-4" }) {
  const full = Math.round(rating);
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={size + (i < full ? " text-amber-500 fill-amber-500" : " text-slate-300")} />
      ))}
    </span>
  );
}
