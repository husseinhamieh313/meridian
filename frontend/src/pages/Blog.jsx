import { useState } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import BlogCard from "../components/BlogCard";
import { SkeletonGrid } from "../components/Skeleton";
import ErrorBanner from "../components/ErrorBanner";
import { useFetch } from "../hooks/useFetch";
import { blogApi } from "../services/api";
import Seo from "../components/Seo";


const CATEGORIES = ["All", "Trip prep", "Guides", "News"];
const PER_PAGE = 6;

export default function Blog() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);

  const { data, loading, error, refetch } = useFetch(() =>
    blogApi.getAll({
      ...(category !== "All" && { category }),
      ...(search && { search }),
      limit: PER_PAGE,
      offset: page * PER_PAGE,
    }), [category, search, page]
  );

  const posts = data?.data  || [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  function changeCategory(cat) { setCategory(cat); setPage(0); }
  function changeSearch(val)   { setSearch(val);   setPage(0); }

  return (
    <div className="bg-stone-50 min-h-screen">
      <Seo title="Journal" description="Trip prep, destination guides, and the occasional bit of travel news." />
      <div className="bg-slate-900 py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Journal" }]} />
          <h1 className="font-serif text-3xl sm:text-4xl text-white">The journal</h1>
          <p className="text-slate-400 mt-2">Trip prep, destination guides, and the occasional bit of travel news.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-wrap items-center gap-3 justify-between mb-8">
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => changeCategory(c)}
                className={"text-sm px-4 py-2 rounded-full border transition-colors " +
                  (category === c ? "bg-slate-900 text-white border-slate-900" : "border-slate-300 text-slate-600 hover:border-slate-500")}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 border border-slate-300 bg-white rounded-full px-4 py-2">
            <Search className="w-4 h-4 text-slate-400" />
            <input value={search} onChange={(e) => changeSearch(e.target.value)}
              placeholder="Search the journal" className="text-sm outline-none w-44" />
          </div>
        </div>

        {error ? <ErrorBanner message={error} onRetry={refetch} /> :
         loading ? <SkeletonGrid count={6} className="sm:grid-cols-3 lg:grid-cols-3" /> : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {posts.map((b) => (
                <BlogCard key={b.id} b={{ ...b, seed: "meridian-blog-" + b.id }} />
              ))}
            </div>
            {posts.length === 0 && <p className="text-slate-500 text-sm mt-4">No entries match that search.</p>}
          </>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-10">
            <button disabled={page === 0} onClick={() => setPage(page - 1)}
              className="p-2 rounded-full border border-slate-300 disabled:opacity-40 hover:border-slate-500 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm text-slate-600">Page {page + 1} of {totalPages}</span>
            <button disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)}
              className="p-2 rounded-full border border-slate-300 disabled:opacity-40 hover:border-slate-500 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}