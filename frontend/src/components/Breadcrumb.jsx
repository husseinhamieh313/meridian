import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({ items }) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-500 mb-6 flex-wrap">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <ChevronRight className="w-3.5 h-3.5" />}
          {it.to ? (
            <Link to={it.to} className="hover:text-cyan-800 transition-colors">
              {it.label}
            </Link>
          ) : (
            <span className="text-slate-900 font-medium">{it.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}
