import { useState } from "react";
import { MapPin, Phone, Mail, Check, ChevronDown, ChevronUp } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import { miscApi } from "../services/api";
import Seo from "../components/Seo";
import brand from "../config/brand";

const OFFICES = brand.offices;
const FAQS = [
  { q: "How far in advance should I book?",     a: "Most departures fill 2–4 months ahead. Booking 90 days out gives you the best date and room choice." },
  { q: "What's your cancellation policy?",      a: "Full refund up to 45 days before departure, 50% up to 14 days before, and trip credit after that. See our full Refund Policy for details." },
  { q: "Do I need a visa or vaccinations?",     a: "It varies by destination — your trip confirmation includes a country-specific checklist." },
  { q: "Can I travel solo?",                    a: "Yes. Most departures run with a 2-traveler minimum and we can match solo travelers to a shared room." },
  { q: "What's included in the price?",         a: "Accommodation, listed meals, guided excursions, and ground transfers. Flights and insurance are separate." },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  function update(field, value) { setForm((f) => ({ ...f, [field]: value })); }

  async function handleSubmit() {
    if (!form.name || !form.email || !form.message) {
      setSendError("Name, email and message are required.");
      return;
    }
    setSending(true);
    setSendError("");
    try {
      await miscApi.contact(form);
      setSent(true);
    } catch (err) {
      setSendError(err?.response?.data?.message || "Failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="bg-stone-50 min-h-screen">
      <Seo title="Contact" description="Questions about a booking, or planning something custom, we read every message." />
      <div className="bg-slate-900 py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          <h1 className="font-serif text-3xl sm:text-4xl text-white">Get in touch</h1>
          <p className="text-slate-400 mt-2">Questions about a booking, or planning something custom — we read every message.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
        <div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            {sent ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Message sent</h3>
                <p className="text-sm text-slate-600 mt-2">A member of the team will reply within one business day.</p>
                <button onClick={() => { setSent(false); setForm({ name:"", email:"", subject:"", message:"" }); }}
                  className="mt-6 text-sm text-amber-700 hover:text-amber-900 font-medium">
                  Send another message
                </button>
              </div>
            ) : (
              <div>
                <h3 className="font-semibold text-slate-900 mb-5 text-lg">Send a message</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs uppercase tracking-wide text-slate-500">Name</label>
                    <input value={form.name} onChange={(e) => update("name", e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2.5 mt-1.5 text-sm" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wide text-slate-500">Email</label>
                    <input value={form.email} onChange={(e) => update("email", e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2.5 mt-1.5 text-sm" placeholder="you@email.com" />
                  </div>
                </div>
                <div className="mt-5">
                  <label className="text-xs uppercase tracking-wide text-slate-500">Subject</label>
                  <input value={form.subject} onChange={(e) => update("subject", e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 mt-1.5 text-sm" placeholder="What's this about?" />
                </div>
                <div className="mt-5">
                  <label className="text-xs uppercase tracking-wide text-slate-500">Message</label>
                  <textarea rows="5" value={form.message} onChange={(e) => update("message", e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 mt-1.5 text-sm" placeholder="Tell us what you're planning..." />
                </div>
                {sendError && <p className="text-sm text-red-600 mt-3">{sendError}</p>}
                <button onClick={handleSubmit} disabled={sending}
                  className="mt-6 bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white text-sm font-semibold px-8 py-3.5 rounded-full transition-colors">
                  {sending ? "Sending…" : "Send message"}
                </button>
              </div>
            )}
          </div>

          <div className="mt-10">
            <h3 className="font-semibold text-slate-900 text-lg mb-1">Frequently asked questions</h3>
            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200 mt-4">
              {FAQS.map((f, i) => (
                <div key={i}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left">
                    <span className="text-sm font-medium text-slate-900">{f.q}</span>
                    {openFaq === i ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                  </button>
                  {openFaq === i && <p className="text-sm text-slate-600 pb-4 px-5 leading-relaxed">{f.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-slate-900 rounded-2xl p-5">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-3 font-mono">Find us</div>
            <div className="h-44 rounded-xl bg-slate-800 flex flex-col items-center justify-center gap-2">
              <MapPin className="w-8 h-8 text-amber-500" />
              <span className="text-xs text-slate-400">Map renders once a provider key is connected</span>
            </div>
          </div>
          {OFFICES.map((o, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className="font-semibold text-slate-900 mb-3">{o.city} office</div>
              <p className="text-sm text-slate-600 flex items-start gap-2 mb-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" /> {o.address}</p>
              <p className="text-sm text-slate-600 flex items-center gap-2 mb-2"><Phone className="w-4 h-4 text-slate-400" /> {o.phone}</p>
              <p className="text-sm text-slate-600 flex items-center gap-2"><Mail className="w-4 h-4 text-slate-400" /> {o.email}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}