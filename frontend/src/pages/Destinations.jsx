import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import FilterPanel from "../components/FilterPanel";
import DestinationCard from "../components/DestinationCard";
import { SkeletonGrid } from "../components/Skeleton";
import ErrorBanner from "../components/ErrorBanner";
import { useFetch } from "../hooks/useFetch";
import { destinationsApi } from "../services/api";
import Seo from "../components/Seo";


const CATEGORIES = ["All", "Beach", "Mountain", "Cultural", "Nature"];

export default function Destinations() {
  const [params] = useSearchParams();
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState(params.get("search") || "");

  const { data, loading, error, refetch } = useFetch(() =>
    destinationsApi.getAll({
      ...(category !== "All" && { category }),
      ...(search && { search }),
      limit: 50,
    }), [category, search]
  );

  const destinations = data?.data || [];

  return (
    <div className="bg-stone-50 min-h-screen">
      <Seo title="Destinations" description="Eight places, four landscapes, one departure board." />
      <div className="bg-slate-900 py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Destinations" }]} />
          <h1 className="font-serif text-3xl sm:text-4xl text-white">Destinations</h1>
          <p className="text-slate-400 mt-2">Eight places, four landscapes, one departure board.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
        <aside>
          <div className="flex items-center gap-2 border border-slate-300 bg-white rounded-xl px-3 py-2.5 mb-6">
            <Search className="w-4 h-4 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations" className="w-full text-sm outline-none" />
          </div>
          <FilterPanel title="Category" options={CATEGORIES} active={category} onChange={setCategory} />
        </aside>

        <div>
          {error ? <ErrorBanner message={error} onRetry={refetch} /> :
           loading ? <SkeletonGrid count={6} className="sm:grid-cols-2 xl:grid-cols-3" /> : (
            <>
              <p className="text-sm text-slate-500 mb-5">{destinations.length} destination{destinations.length !== 1 ? "s" : ""} found</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {destinations.map((d) => (
                  <DestinationCard key={d.id}
                    d={{ ...d, fromPrice: d.from_price, seed: "meridian-" + d.code.toLowerCase(), blurb: d.blurb }}
                    to={"/tours?destination=" + encodeURIComponent(d.name)} />
                ))}
              </div>
              {destinations.length === 0 && <p className="text-slate-500 text-sm">No destinations match those filters.</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}