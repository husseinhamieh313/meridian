import { Plane } from "lucide-react";

export default function Eyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3 py-1.5 mb-5 font-mono">
      <Plane className="w-3.5 h-3.5" />
      {children}
    </div>
  );
}
