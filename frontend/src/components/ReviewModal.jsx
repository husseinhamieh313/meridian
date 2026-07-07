import { useState } from "react";
import { Star, X, Check, Loader } from "lucide-react";
import { toursApi } from "../services/api";

export default function ReviewModal({ tourId, tourTitle, onClose, onSubmitted }) {
  const [rating,    setRating]    = useState(0);
  const [hover,     setHover]     = useState(0);
  const [body,      setBody]      = useState("");
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit() {
    if (!rating)       { setError("Please select a star rating."); return; }
    if (body.trim().length < 20) { setError("Please write at least 20 characters."); return; }

    setLoading(true);
    setError("");
    try {
      await toursApi.postReview(tourId, { rating, body: body.trim() });
      setSubmitted(true);
      setTimeout(() => {
        onSubmitted?.();
        onClose();
      }, 2000);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to submit review. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">
          <div>
            <h3 className="font-semibold text-slate-900">Write a review</h3>
            <p className="text-xs text-slate-500 mt-0.5">{tourTitle}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-900 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="px-6 py-12 text-center">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7 text-green-600" />
            </div>
            <h4 className="font-semibold text-slate-900">Review submitted!</h4>
            <p className="text-sm text-slate-500 mt-1">
              It'll go live once our team approves it — usually within 24 hours.
            </p>
          </div>
        ) : (
          <div className="px-6 py-6 space-y-5">
            {/* Star picker */}
            <div>
              <label className="text-xs uppercase tracking-wide text-slate-500 font-medium">
                Your rating
              </label>
              <div className="flex items-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={
                        "w-8 h-8 transition-colors " +
                        (star <= (hover || rating)
                          ? "text-amber-500 fill-amber-500"
                          : "text-slate-300")
                      }
                    />
                  </button>
                ))}
                {rating > 0 && (
                  <span className="ml-2 text-sm text-slate-600">
                    {["", "Poor", "Fair", "Good", "Very good", "Excellent"][rating]}
                  </span>
                )}
              </div>
            </div>

            {/* Review body */}
            <div>
              <label className="text-xs uppercase tracking-wide text-slate-500 font-medium">
                Your review
              </label>
              <textarea
                value={body}
                onChange={(e) => { setBody(e.target.value); setError(""); }}
                rows={5}
                placeholder="What made this trip memorable? What should other travelers know before they book?"
                className="w-full border border-slate-300 rounded-xl px-4 py-3 mt-2 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors resize-none"
              />
              <div className="text-xs text-slate-400 mt-1 text-right">
                {body.length} / 20 min characters
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              <button
                onClick={onClose}
                className="flex-1 border border-slate-300 hover:border-slate-500 text-slate-700 text-sm font-medium py-3 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white text-sm font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><Loader className="w-4 h-4 animate-spin" /> Submitting…</>
                ) : (
                  "Submit review"
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}