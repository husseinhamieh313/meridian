import { useFetch } from "../../hooks/useFetch";
import { adminApi } from "../../services/adminApi";

export default function AdminUsers() {
  // We get user info via the bookings endpoint which joins users
  const { data, loading, error } = useFetch(() => adminApi.getBookings({ limit: 200 }), []);
  const bookings = data?.data || [];

  // Deduplicate users from bookings
  const usersMap = {};
  bookings.forEach((b) => {
    if (!usersMap[b.user_email]) {
      usersMap[b.user_email] = {
        name:        b.user_name,
        email:       b.user_email,
        bookings:    0,
        totalSpent:  0,
        lastBooking: b.created_at,
      };
    }
    usersMap[b.user_email].bookings++;
    usersMap[b.user_email].totalSpent += Number(b.total_price);
    if (new Date(b.created_at) > new Date(usersMap[b.user_email].lastBooking)) {
      usersMap[b.user_email].lastBooking = b.created_at;
    }
  });
  const users = Object.values(usersMap).sort((a, b) => b.totalSpent - a.totalSpent);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Users</h1>
        <p className="text-slate-500 text-sm mt-1">Registered travelers with at least one booking.</p>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-4">{error}</div>}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                {["User","Email","Bookings","Total spent","Last booking"].map((h) => (
                  <th key={h} className="text-left text-xs uppercase tracking-wide text-slate-500 px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? Array.from({length:5}).map((_,i) => (
                <tr key={i} className="animate-pulse">
                  {Array.from({length:5}).map((__,j) => <td key={j} className="px-4 py-3"><div className="h-3 bg-slate-200 rounded w-24"/></td>)}
                </tr>
              )) : users.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No users with bookings yet.</td></tr>
              ) : users.map((u) => (
                <tr key={u.email} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 font-bold text-sm flex items-center justify-center shrink-0">
                        {u.name?.charAt(0).toUpperCase()}
                      </div>
                      <div className="font-medium text-slate-900">{u.name}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{u.email}</td>
                  <td className="px-4 py-3 text-slate-600 text-center">{u.bookings}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">${u.totalSpent.toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-500 text-sm">
                    {new Date(u.lastBooking).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}