import { useState } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import {
  Compass, LayoutDashboard, Map, Plane, CalendarCheck,
  Star, BookOpen, Mail, Users, LogOut, Menu, ChevronRight,
} from "lucide-react";

const NAV = [
  { to: "/admin",              icon: LayoutDashboard, label: "Overview"     },
  { to: "/admin/bookings",     icon: CalendarCheck,   label: "Bookings"     },
  { to: "/admin/tours",        icon: Plane,           label: "Tours"        },
  { to: "/admin/destinations", icon: Map,             label: "Destinations" },
  { to: "/admin/reviews",      icon: Star,            label: "Reviews"      },
  { to: "/admin/blog",         icon: BookOpen,        label: "Blog"         },
  { to: "/admin/contacts",     icon: Mail,            label: "Contacts"     },
  { to: "/admin/users",        icon: Users,           label: "Users"        },
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate  = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  let user = null;
  try { user = JSON.parse(localStorage.getItem("meridian_user")); } catch {}

  function signOut() {
    localStorage.removeItem("meridian_token");
    localStorage.removeItem("meridian_user");
    navigate("/login");
  }

  function isActive(to) {
    return to === "/admin"
      ? location.pathname === "/admin"
      : location.pathname.startsWith(to);
  }

  const SidebarContent = () => (
    <aside className="flex flex-col h-full bg-slate-900 text-white w-64 shrink-0">
      <div className="flex items-center gap-2.5 px-6 py-5 border-b border-slate-800">
        <Compass className="w-7 h-7 text-amber-500" />
        <div>
          <div className="font-serif text-lg leading-none">MERIDIAN</div>
          <div className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Admin Panel</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV.map(({ to, icon: Icon, label }) => (
          <Link key={to} to={to} onClick={() => setSidebarOpen(false)}
            className={"flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors " +
              (isActive(to) ? "bg-amber-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800")}>
            <Icon className="w-4 h-4 shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2 mb-1">
          <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium text-white truncate">{user?.name}</div>
            <div className="text-xs text-slate-400 truncate">{user?.email}</div>
          </div>
        </div>
        <button onClick={signOut}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
          <LogOut className="w-4 h-4" /> Sign out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <div className="hidden lg:flex flex-col h-full">
        <SidebarContent />
      </div>

      {sidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
          <div className="fixed left-0 top-0 h-full z-50 lg:hidden flex flex-col">
            <SidebarContent />
          </div>
        </>
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white border-b border-slate-200 px-5 py-4 flex items-center gap-4 shrink-0">
          <button className="lg:hidden text-slate-500" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Link to="/" className="hover:text-slate-800">Site</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 font-medium">
              {NAV.find((n) => isActive(n.to))?.label || "Admin"}
            </span>
          </div>
          <div className="ml-auto">
            <Link to="/" target="_blank"
              className="text-xs text-slate-500 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-full transition-colors">
              View site ↗
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}