import { useNavigate } from "react-router-dom";
import { Compass } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="bg-stone-50 min-h-[70vh] flex flex-col items-center justify-center text-center px-5">
      <Compass className="w-14 h-14 text-amber-500 mb-5 animate-spin" style={{ animationDuration: "4s" }} />
      <h1 className="font-serif text-5xl text-slate-900 mb-2">404</h1>
      <p className="text-slate-600 mb-8 max-w-sm">
        Looks like this page wandered off the map. Let's get you back on the trail.
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
      >
        Back to home
      </button>
    </div>
  );
}
