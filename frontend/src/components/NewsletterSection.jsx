import { useState } from "react";
import { Check, Loader } from "lucide-react";
import { miscApi } from "../services/api";

export default function NewsletterSection() {
  const [email,       setEmail]       = useState("");
  const [subscribed,  setSubscribed]  = useState(false);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState("");

  async function handleSubscribe() {
    const trimmed = email.trim();
    if (!trimmed) { setError("Please enter your email address."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) { setError("Please enter a valid email address."); return; }

    setLoading(true);
    setError("");
    try {
      await miscApi.subscribe(trimmed);
      setSubscribed(true);
    } catch (err) {
      const msg = err?.response?.data?.message || "";
      // "Duplicate entry" or similar means already subscribed — treat as success
      if (err?.response?.status === 409 || msg.toLowerCase().includes("duplicate") || msg.toLowerCase().includes("already")) {
        setSubscribed(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-amber-600 py-14">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <h3 className="font-serif text-2xl sm:text-3xl text-white">
          Hear about new departures first
        </h3>
        <p className="text-amber-100 mt-2">
          One short email a month. New routes, fare drops, nothing else.
        </p>

        {subscribed ? (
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
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                placeholder="you@email.com"
                className="flex-1 rounded-full px-5 py-3 text-sm outline-none text-slate-900 placeholder-slate-400"
              />
              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><Loader className="w-4 h-4 animate-spin" /> Subscribing…</>
                ) : (
                  "Subscribe"
                )}
              </button>
            </div>
            {error && (
              <p className="mt-3 text-amber-100 text-sm">{error}</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}