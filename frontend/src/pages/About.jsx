import { useNavigate } from "react-router-dom";
import Eyebrow from "../components/Eyebrow";
import SectionHeading from "../components/SectionHeading";
import StatCounter from "../components/StatCounter";
import { PrimaryButton } from "../components/Buttons";
import { TEAM } from "../data/team";
import { STATS } from "../data/stats";
import { img } from "../utils/helpers";
import Seo from "../components/Seo";


export default function About() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <Seo title="About" description="Built by people who would rather be on the trail." />
      {/* HERO */}
      <div className="bg-slate-900 py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Eyebrow>Our story</Eyebrow>
          <h1 className="font-serif text-3xl sm:text-5xl text-white leading-tight">
            Built by people who'd rather be on the trail
          </h1>
          <p className="text-slate-400 mt-5 max-w-2xl mx-auto text-lg leading-relaxed">
            Meridian started in 2014 as a notebook of routes one guide kept rewriting. It's now a small team across two
            offices, still rewriting routes.
          </p>
        </div>
      </div>

      {/* STORY IMAGE */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 -mt-12 mb-0">
        <div className="h-72 sm:h-96 rounded-2xl overflow-hidden shadow-2xl">
          <img src={img("meridian-about", 1200, 600)} alt="Team in the field" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* MISSION & VISION */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 grid grid-cols-1 sm:grid-cols-2 gap-12">
        <div className="border-l-4 border-amber-500 pl-6">
          <h3 className="font-serif text-2xl text-slate-900 mb-3">Mission</h3>
          <p className="text-slate-600 leading-relaxed">
            Make exceptional, locally-run travel easy to find and easy to trust — without the markup of a generic booking
            platform sitting between travelers and the guides actually running the trip.
          </p>
        </div>
        <div className="border-l-4 border-cyan-700 pl-6">
          <h3 className="font-serif text-2xl text-slate-900 mb-3">Vision</h3>
          <p className="text-slate-600 leading-relaxed">
            A catalog small enough that every single tour has been personally vetted, and stays that way no matter how
            large the company gets.
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          <StatCounter value={STATS.customers} label="Happy travelers" />
          <StatCounter value={STATS.countries} label="Countries" />
          <StatCounter value={STATS.tours} label="Tour packages" />
          <StatCounter value={STATS.years} label="Years running" />
        </div>
      </div>

      {/* TEAM */}
      <div className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="The crew"
            title="Meet the team"
            sub="The guides and planners behind every itinerary."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((m, i) => (
              <div key={i} className="text-center">
                <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-4 ring-4 ring-amber-500/20">
                  <img src={img(m.seed, 240, 240)} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <div className="font-semibold text-slate-900">{m.name}</div>
                <div className="text-xs text-amber-700 mb-2 mt-0.5">{m.role}</div>
                <p className="text-sm text-slate-600 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WHY US */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20">
        <SectionHeading
          eyebrow="How we work"
          title="What sets a Meridian trip apart"
          sub="Every decision traces back to the same question: would we book this ourselves?"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { num: "01", title: "We research in person", desc: "A desk-based itinerary is an untested theory. Every route gets walked before it gets sold." },
            { num: "02", title: "Guides over agencies", desc: "We partner directly with licensed local guides, not wholesale operators who subcontract the work." },
            { num: "03", title: "Groups stay small", desc: "Fourteen travelers is a cap, not a target. Some of our best departures run with six." },
          ].map((item, i) => (
            <div key={i} className="relative pl-8 border-t-2 border-slate-200 pt-6">
              <span className="absolute top-4 left-0 font-mono text-xs text-amber-700 font-bold">{item.num}</span>
              <h4 className="font-semibold text-slate-900 mb-2">{item.title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-amber-600 py-14 text-center">
        <h3 className="font-serif text-2xl sm:text-3xl text-white mb-2">Ready to find your next departure?</h3>
        <p className="text-amber-100 mb-6">Every trip on the catalog has a seat with your name on it.</p>
        <PrimaryButton onClick={() => navigate("/tours")} className="mx-auto">
          Browse tours
        </PrimaryButton>
      </div>
    </div>
  );
}