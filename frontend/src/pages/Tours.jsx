import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";
import FilterPanel from "../components/FilterPanel";
import TourCard from "../components/TourCard";
import { SkeletonGrid } from "../components/Skeleton";
import ErrorBanner from "../components/ErrorBanner";
import { useFetch } from "../hooks/useFetch";
import { toursApi } from "../services/api";
import Seo from "../components/Seo";


const CATEGORIES = ["All", "Adventure", "Luxury", "Family", "Honeymoon", "Cultural", "Budget"];
const SORT_OPTIONS = [
  { label: "Popularity",        value: "popular"   },
  { label: "Price (low to high)", value: "price_asc" },
  { label: "Rating",            value: "rating"    },
  { label: "Newest",            value: "newest"    },
];

export default function Tours() {
  const [params] = useSearchParams();
  const [category, setCategory] = useState("All");
  const [destination, setDestination] = useState(params.get("destination") || "");
  const [sort, setSort] = useState("popular");

  const { data, loading, error, refetch } = useFetch(() =>
    toursApi.getAll({
      ...(category !== "All" && { category }),
      ...(destination && { destination }),
      sort,
      limit: 24,
    }), [category, destination, sort]
  );

  const tours = data?.data || [];
  const total = data?.total ?? 0;

  return (
    <div className="bg-stone-50 min-h-screen">
      <Seo title="Tour Packages" description="Fixed-departure trips, every detail already arranged." />
      <div className="bg-slate-900 py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Tours" }]} />
          <h1 className="font-serif text-3xl sm:text-4xl text-white">Tour packages</h1>
          <p className="text-slate-400 mt-2">Fixed-departure trips, every detail already arranged.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
        <aside>
          <FilterPanel title="Trip style" options={CATEGORIES} active={category} onChange={(v) => setCategory(v)} />
          <div className="mb-6">
            <div className="text-xs uppercase tracking-wide text-slate-500 mb-3">Destination</div>
            <input value={destination} onChange={(e) => setDestination(e.target.value)}
              placeholder="Filter by destination..." className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white" />
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
            <p className="text-sm text-slate-500">{total} tour{total !== 1 ? "s" : ""} found</p>
            <select value={sort} onChange={(e) => setSort(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          {error ? <ErrorBanner message={error} onRetry={refetch} /> :
           loading ? <SkeletonGrid count={6} className="sm:grid-cols-2 xl:grid-cols-3" /> : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {tours.map((t) => <TourCard key={t.id} t={t} />)}
              </div>
              {tours.length === 0 && <p className="text-slate-500 text-sm">No tours match those filters.</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}