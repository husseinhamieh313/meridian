import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Search, Calendar, Users, ArrowRight, Compass,
  Percent, ShieldCheck, Headphones, Check, Loader, Star, Quote
} from "lucide-react";
import Eyebrow from "../components/Eyebrow";
import SectionHeading from "../components/SectionHeading";
import { PrimaryButton, GhostButton } from "../components/Buttons";
import DestinationCard from "../components/DestinationCard";
import TourCard from "../components/TourCard";
import BlogCard from "../components/BlogCard";
import { SkeletonGrid } from "../components/Skeleton";
import ErrorBanner from "../components/ErrorBanner";
import { useFetch } from "../hooks/useFetch";
import { destinationsApi, toursApi, blogApi, miscApi } from "../services/api";
import api from "../services/api";
import { img } from "../utils/helpers";

function TestimonialCard({ r }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <Quote className="w-6 h-6 text-amber-500 mb-3" />
      <p className="text-slate-700 leading-relaxed text-[15px]">{r.body || r.quote}</p>
      <div className="mt-5 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-slate-900">{r.name}</div>
          {(r.location || r.from) && (
            <div className="text-xs text-slate-500 mt-0.5">{r.location || r.from}</div>
          )}
        </div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={"w-3.5 h-3.5 " + (i < r.rating ? "text-amber-500 fill-amber-500" : "text-slate-200")} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [destSearch, setDestSearch] = useState("");
  const [email,    setEmail]    = useState("");
  const [subState, setSubState] = useState("idle");
  const [subError, setSubError] = useState("");

  const { data: destsRes,  loading: destsLoading,  error: destsError,  refetch: refetchDests  } = useFetch(() => destinationsApi.getAll({ featured: true, limit: 4 }), []);
  const { data: toursRes,  loading: toursLoading,  error: toursError,  refetch: refetchTours  } = useFetch(() => toursApi.getAll({ sort: "popular", limit: 3 }), []);
  const { data: blogRes,   loading: blogLoading,   error: blogError,   refetch: refetchBlog   } = useFetch(() => blogApi.getAll({ limit: 3 }), []);
  const { data: reviewsRes } = useFetch(() => api.get("/site-reviews?limit=4"), []);

  const destinations = destsRes?.data || [];
  const tours        = toursRes?.data || [];
  const posts        = blogRes?.data  || [];
  const reviews      = reviewsRes?.data?.data || [
    { name: "Renata Souza",     location: "São Paulo, Brazil", rating: 5, body: "Our guide knew every switchback by name. By the Sun Gate I had forgotten my legs were tired." },
    { name: "Daniel Osei",      location: "Accra, Ghana",      rating: 5, body: "I had never roped up before. The guide made the exposure feel manageable, never reckless." },
    { name: "Priya Nandakumar", location: "Bengaluru, India",  rating: 5, body: "The tea ceremony alone justified the trip. Everything after it felt like a bonus." },
    { name: "Marco Ferretti",   location: "Bologna, Italy",    rating: 4, body: "Booked it for an anniversary, returned already planning the next one." },
  ];

  async function handleSubscribe() {
    const trimmed = email.trim();
    if (!trimmed) { setSubError("Please enter your email address."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) { setSubError("Please enter a valid email address."); return; }
    setSubState("loading");
    setSubError("");
    try {
      await miscApi.subscribe(trimmed);
      setSubState("done");
    } catch (err) {
      const status = err?.response?.status;
      const msg    = err?.response?.data?.message || "";
      if (status === 409 || msg.toLowerCase().includes("duplicate")) {
        setSubState("done");
      } else {
        setSubState("error");
        setSubError("Something went wrong. Please try again.");
      }
    }
  }

  function runHeroSearch() {
    navigate("/destinations" + (destSearch ? "?search=" + encodeURIComponent(destSearch) : ""));
  }

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0">
          <img src={img("meridian-hero", 1600, 900)} alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-slate-900/20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32 sm:pt-28 sm:pb-40">
          <div className="fade-up">
            <Eyebrow>Now boarding · 24 departures · 6 continents</Eyebrow>
          </div>
          <h1 className="fade-up font-serif text-4xl sm:text-6xl text-white leading-[1.1] max-w-2xl">
            Your next departure is closer than you think.
          </h1>
          <p className="fade-up text-slate-300 text-lg max-w-xl mt-5 leading-relaxed">
            Small-group tours, expert local guides, and itineraries built around the places you'd circle twice on a map.
          </p>
          <div className="fade-up flex flex-wrap gap-3 mt-8">
            <PrimaryButton onClick={() => navigate("/tours")}>Browse tours</PrimaryButton>
            <GhostButton onClick={() => navigate("/destinations")} className="text-white border-white/40 hover:border-white">
              Explore destinations
            </GhostButton>
          </div>
        </div>

        {/* Search widget */}
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8 -mt-16 sm:-mt-20 pb-10">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto] gap-4 items-end">
            <div>
              <label className="text-[11px] uppercase tracking-wide text-slate-500">Destination</label>
              <div className="flex items-center gap-2 border-b border-slate-300 pb-2 mt-1.5">
                <Search className="w-4 h-4 text-slate-400" />
                <input value={destSearch} onChange={(e) => setDestSearch(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && runHeroSearch()}
                  placeholder="Where to?" className="w-full outline-none text-sm text-slate-800 placeholder-slate-400" />
              </div>
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-wide text-slate-500">Travel dates</label>
              <div className="flex items-center gap-2 border-b border-slate-300 pb-2 mt-1.5">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-400">Any month</span>
              </div>
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-wide text-slate-500">Travelers</label>
              <div className="flex items-center gap-2 border-b border-slate-300 pb-2 mt-1.5">
                <Users className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-400">2 adults</span>
              </div>
            </div>
            <button onClick={runHeroSearch}
              className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <SectionHeading eyebrow="Departure board" title="Featured destinations" sub="A short list of places that earned a permanent spot in the catalog." />
            <button onClick={() => navigate("/destinations")}
              className="text-sm font-semibold text-cyan-800 hover:text-cyan-900 flex items-center gap-1 mb-10">
              View all <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {destsError ? <ErrorBanner message={destsError} onRetry={refetchDests} /> :
           destsLoading ? <SkeletonGrid count={4} /> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {destinations.map((d) => (
                <DestinationCard key={d.id}
                  d={{ ...d, fromPrice: d.from_price, seed: "meridian-" + d.code.toLowerCase() }}
                  to={"/tours?destination=" + encodeURIComponent(d.name)} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* POPULAR TOURS */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading eyebrow="Frequent fliers" title="Popular tour packages" sub="The itineraries travelers rebook for a second and third trip." />
          {toursError ? <ErrorBanner message={toursError} onRetry={refetchTours} /> :
           toursLoading ? <SkeletonGrid count={3} className="lg:grid-cols-3" /> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tours.map((t) => <TourCard key={t.id} t={t} />)}
            </div>
          )}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading light eyebrow="Why travel with us" title="The detail is the itinerary" sub="Every trip is run by the same small team that designed it." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Percent,     title: "Fair pricing",        desc: "No markup games — the price you see is the price you pay." },
              { icon: ShieldCheck, title: "Vetted local guides", desc: "Every guide is licensed, insured, and personally interviewed." },
              { icon: Compass,     title: "Small groups",        desc: "Most departures cap at fourteen travelers, some far fewer." },
              { icon: Headphones,  title: "24/7 support",        desc: "A real person answers, on the trail or at 3am at home." },
            ].map((f, i) => (
              <div key={i} className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6">
                <f.icon className="w-7 h-7 text-amber-500 mb-4" />
                <div className="text-white font-semibold mb-1">{f.title}</div>
                <div className="text-sm text-slate-400 leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <SectionHeading eyebrow="Trip reports" title="What travelers say after landing home" />
            <Link to="/reviews"
              className="text-sm font-semibold text-cyan-800 hover:text-cyan-900 flex items-center gap-1 mb-10">
              All reviews & leave yours <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.slice(0, 4).map((r, i) => <TestimonialCard key={r.id || i} r={r} />)}
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <SectionHeading eyebrow="From the journal" title="Notes from the road" />
            <button onClick={() => navigate("/blog")}
              className="text-sm font-semibold text-cyan-800 hover:text-cyan-900 flex items-center gap-1 mb-10">
              Read the journal <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {blogError ? <ErrorBanner message={blogError} onRetry={refetchBlog} /> :
           blogLoading ? <SkeletonGrid count={3} className="sm:grid-cols-3" /> : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {posts.map((b) => <BlogCard key={b.id} b={{ ...b, seed: "meridian-blog-" + b.id }} />)}
            </div>
          )}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-amber-600 py-14">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h3 className="font-serif text-2xl sm:text-3xl text-white">
            Hear about new departures first
          </h3>
          <p className="text-amber-100 mt-2">
            One short email a month. New routes, fare drops, nothing else.
          </p>

          {subState === "done" ? (
            <div className="mt-6 inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-6 py-3 rounded-full">
              <Check className="w-4 h-4" />
              You're subscribed — watch for new departures.
            </div>
          ) : (
            <>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setSubError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                  placeholder="you@email.com"
                  className="flex-1 rounded-full px-5 py-3 text-sm outline-none text-slate-900 placeholder-slate-400"
                />
                <button
                  onClick={handleSubscribe}
                  disabled={subState === "loading"}
                  className="bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors flex items-center justify-center gap-2"
                >
                  {subState === "loading" ? (
                    <><Loader className="w-4 h-4 animate-spin" /> Subscribing…</>
                  ) : "Subscribe"}
                </button>
              </div>
              {subError && <p className="mt-3 text-amber-100 text-sm">{subError}</p>}
            </>
          )}
        </div>
      </section>
    </div>
  );
}