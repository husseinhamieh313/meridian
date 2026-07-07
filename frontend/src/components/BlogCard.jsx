import { ArrowUpRight } from "lucide-react";
import { img } from "../utils/helpers";

export default function BlogCard({ b }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-lg transition-shadow">
      <div className="h-40 overflow-hidden">
        <img src={img(b.seed, 480, 280)} alt={b.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">{b.category}</span>
          <span>{b.readTime} read</span>
        </div>
        <h3 className="font-serif text-base text-slate-900 mt-3 leading-snug">{b.title}</h3>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">{b.excerpt}</p>
        <span className="inline-flex items-center gap-1 text-sm text-cyan-800 mt-4 font-medium">
          Read entry <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
}
