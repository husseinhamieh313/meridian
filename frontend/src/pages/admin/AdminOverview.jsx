import { useMemo } from "react";
import { useFetch } from "../../hooks/useFetch";
import { adminApi } from "../../services/adminApi";
import { DollarSign, CalendarCheck, Users, Plane, Star, Mail, TrendingUp } from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip,
} from "recharts";

function StatCard({ icon: Icon, label, value, sub, color = "amber" }) {
  const colors = {
    amber:  "bg-amber-50  text-amber-600  border-amber-100",
    blue:   "bg-blue-50   text-blue-600   border-blue-100",
    green:  "bg-green-50  text-green-600  border-green-100",
    purple: "bg-purple-50 text-purple-600 border-purple-100",
    red:    "bg-red-50    text-red-600    border-red-100",
    cyan:   "bg-cyan-50   text-cyan-600   border-cyan-100",
  };
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <div className={"w-11 h-11 rounded-xl flex items-center justify-center border mb-4 " + colors[color]}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="text-2xl font-bold text-slate-900">{value ?? "—"}</div>
      <div className="text-sm text-slate-500 mt-0.5">{label}</div>
      {sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg">
      <div className="font-medium mb-0.5">{label}</div>
      <div className="text-amber-400">${payload[0].value.toLocaleString()} revenue</div>
      <div className="text-slate-300">{payload[0].payload.bookings} booking{payload[0].payload.bookings !== 1 ? "s" : ""}</div>
    </div>
  );
}

function buildMonthlySeries(bookings) {
  // Build the last 6 calendar months, oldest first, fill gaps with 0
  const now = new Date();
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      key: d.getFullYear() + "-" + d.getMonth(),
      label: d.toLocaleDateString("en-US", { month: "short" }),
      revenue: 0,
      bookings: 0,
    });
  }
  const byKey = Object.fromEntries(months.map((m) => [m.key, m]));

  bookings.forEach((b) => {
    if (b.status === "cancelled") return;
    const d = new Date(b.created_at);
    const key = d.getFullYear() + "-" + d.getMonth();
    if (byKey[key]) {
      byKey[key].revenue += Number(b.total_price) || 0;
      byKey[key].bookings += 1;
    }
  });

  return months;
}

export default function AdminOverview() {
  const { data, loading, error } = useFetch(() => adminApi.getStats(), []);
  const { data: bookingsData, loading: bookingsLoading } = useFetch(() => adminApi.getBookings({ limit: 200 }), []);
  const s = data?.data;

  const chartData = useMemo(
    () => buildMonthlySeries(bookingsData?.data || []),
    [bookingsData]
  );

  if (loading) return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 animate-pulse h-36" />
        ))}
      </div>
    </div>
  );

  if (error) return (
    <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-5 text-sm">{error}</div>
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Overview</h1>
        <p className="text-slate-500 text-sm mt-1">All the numbers at a glance.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard icon={DollarSign}   label="Total revenue"       value={"$" + Number(s?.revenue || 0).toLocaleString()} color="green"  />
        <StatCard icon={CalendarCheck} label="Total bookings"     value={s?.bookings?.total}     sub={s?.bookings?.confirmed + " confirmed"} color="blue"   />
        <StatCard icon={Users}         label="Registered users"   value={s?.users}               color="purple" />
        <StatCard icon={Plane}         label="Active tours"       value={s?.tours}               color="amber"  />
        <StatCard icon={Star}          label="Pending reviews"    value={s?.pendingReviews}       color="red"    />
        <StatCard icon={Mail}          label="New contacts"       value={s?.newContacts}          color="cyan"   />
        <StatCard icon={TrendingUp}    label="Top tour"           value={s?.topTour?.tour_title || "—"} sub={s?.topTour ? s.topTour.booking_count + " bookings" : ""} color="amber" />
      </div>

      {/* Revenue chart */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-semibold text-slate-900">Revenue, last 6 months</h2>
            <p className="text-xs text-slate-400 mt-0.5">Excludes cancelled bookings</p>
          </div>
        </div>
        {bookingsLoading ? (
          <div className="h-64 bg-slate-100 rounded-xl animate-pulse" />
        ) : (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D97706" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#D97706" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 12, fill: "#94A3B8" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => "$" + (v >= 1000 ? (v / 1000).toFixed(0) + "k" : v)}
                  width={50}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#D97706"
                  strokeWidth={2.5}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-semibold text-slate-900 mb-4">Quick actions</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { label: "View pending reviews", to: "/admin/reviews" },
            { label: "Manage bookings",      to: "/admin/bookings" },
            { label: "Write a blog post",    to: "/admin/blog" },
            { label: "Add a new tour",       to: "/admin/tours" },
          ].map((a) => (
            <a key={a.to} href={a.to}
              className="text-sm border border-slate-200 hover:border-amber-500 hover:text-amber-700 text-slate-600 px-4 py-2 rounded-full transition-colors">
              {a.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}