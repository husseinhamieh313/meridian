import { ArrowRight } from "lucide-react";

export function PrimaryButton({ children, onClick, className = "", icon: Icon = ArrowRight }) {
  return (
    <button
      onClick={onClick}
      className={
        "inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors " +
        className
      }
    >
      {children}
      <Icon className="w-4 h-4" />
    </button>
  );
}

export function GhostButton({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={
        "inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-slate-500 text-slate-800 text-sm font-semibold px-6 py-3 rounded-full transition-colors " +
        className
      }
    >
      {children}
    </button>
  );
}
