import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Compass, Eye, EyeOff, Mail, Lock } from "lucide-react";
import { authApi } from "../services/api";
import Seo from "../components/Seo";


export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Email and password are required.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await authApi.login(form);
      localStorage.setItem("meridian_token", res.data.token);
      localStorage.setItem("meridian_user",  JSON.stringify(res.data.user));
      navigate(res.data.user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err?.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-5 py-16">
      <Seo title="Sign In" description="Sign in to manage your bookings and wishlist." />
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 group">
            <Compass className="w-8 h-8 text-amber-500 transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-serif text-slate-900 text-2xl tracking-wide">MERIDIAN</span>
          </Link>
          <h1 className="mt-6 font-serif text-3xl text-slate-900">Welcome back</h1>
          <p className="text-slate-500 text-sm mt-2">Sign in to manage your bookings and wishlist.</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="text-xs uppercase tracking-wide text-slate-500 font-medium">Email</label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@email.com"
                  className="w-full border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wide text-slate-500 font-medium">Password</label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPw ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-slate-300 rounded-xl pl-10 pr-11 py-3 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 border-t border-slate-200" />
            <span className="text-xs text-slate-400">or</span>
            <div className="flex-1 border-t border-slate-200" />
          </div>

          <p className="text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <Link to="/register" className="text-amber-700 font-semibold hover:text-amber-900">
              Create one
            </Link>
          </p>
        </div>

        {/* Demo hint */}
        <div className="mt-5 bg-slate-100 rounded-xl px-4 py-3 text-xs text-slate-500 text-center">
          Demo: <span className="font-mono">admin@meridian.travel</span> / <span className="font-mono">Admin@1234</span>
        </div>

        <p className="text-center mt-5 text-sm text-slate-500">
          <Link to="/" className="hover:text-slate-800 transition-colors">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}