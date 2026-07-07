import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Compass, Menu, X, User, LogOut, ChevronDown, LayoutDashboard, Heart, MessageSquare } from "lucide-react";

const LINKS = [
  { to: "/",             label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/tours",        label: "Tours" },
  { to: "/about",        label: "About" },
  { to: "/blog",         label: "Journal" },
  { to: "/contact",      label: "Contact" },
];

export default function Navbar() {
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user,         setUser]         = useState(null);
  const location = useLocation();
  const navigate  = useNavigate();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("meridian_user");
      setUser(stored ? JSON.parse(stored) : null);
    } catch { setUser(null); }
  }, [location.pathname]);

  function isActive(to) {
    return to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);
  }

  function handleSignOut() {
    localStorage.removeItem("meridian_token");
    localStorage.removeItem("meridian_user");
    setUser(null);
    setUserMenuOpen(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <Compass className="w-7 h-7 text-amber-500 transition-transform duration-500 group-hover:rotate-45" />
          <span className="font-serif text-white text-2xl tracking-wide">MERIDIAN</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to}
              className={"text-sm tracking-wide uppercase transition-colors " +
                (isActive(l.to) ? "text-amber-400" : "text-slate-300 hover:text-white")}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop right */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 text-sm text-slate-300 hover:text-white px-3 py-2 rounded-full hover:bg-slate-800 transition-colors">
                <div className="w-7 h-7 rounded-full bg-amber-600 flex items-center justify-center text-white text-xs font-bold">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span>{user.name?.split(" ")[0]}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-slate-200 py-1 z-50">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <div className="text-sm font-semibold text-slate-900">{user.name}</div>
                    <div className="text-xs text-slate-500 truncate">{user.email}</div>
                  </div>

                  {user.role === "admin" && (
                    <Link to="/admin" onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-amber-700 hover:bg-amber-50 font-medium">
                      <LayoutDashboard className="w-4 h-4" /> Admin dashboard
                    </Link>
                  )}

                  <Link to="/bookings" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-stone-50">
                    <User className="w-4 h-4" /> My bookings
                  </Link>
                  <Link to="/wishlist" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-stone-50">
                    <Heart className="w-4 h-4" /> Wishlist
                  </Link>
                  <Link to="/messages" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-stone-50">
                    <MessageSquare className="w-4 h-4" /> Messages
                  </Link>

                  <div className="border-t border-slate-100 mt-1">
                    <button onClick={handleSignOut}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="text-sm text-slate-300 hover:text-white px-3 py-2 transition-colors">
              Sign in
            </Link>
          )}

          <button onClick={() => navigate("/tours")}
            className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors">
            Book a trip
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="lg:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 px-5 py-4 flex flex-col gap-1">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}
              className={"text-left py-3 text-sm uppercase tracking-wide " +
                (isActive(l.to) ? "text-amber-400" : "text-slate-300")}>
              {l.label}
            </Link>
          ))}

          <div className="border-t border-slate-800 mt-2 pt-3 flex flex-col gap-2">
            {user ? (
              <>
                <div className="flex items-center gap-2 py-2">
                  <div className="w-7 h-7 rounded-full bg-amber-600 flex items-center justify-center text-white text-xs font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-slate-300">{user.name}</span>
                </div>
                {user.role === "admin" && (
                  <Link to="/admin" onClick={() => setMenuOpen(false)}
                    className="text-sm text-amber-400 font-medium py-2">Admin dashboard</Link>
                )}
                <Link to="/bookings" onClick={() => setMenuOpen(false)} className="text-sm text-slate-300 py-2">My bookings</Link>
                <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="text-sm text-slate-300 py-2">Wishlist</Link>
                <Link to="/messages" onClick={() => setMenuOpen(false)} className="text-sm text-slate-300 py-2">Messages</Link>
                <button onClick={() => { handleSignOut(); setMenuOpen(false); }}
                  className="text-left text-sm text-red-400 py-2">Sign out</button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-sm text-slate-300 py-2">Sign in</Link>
            )}
            <button onClick={() => { navigate("/tours"); setMenuOpen(false); }}
              className="mt-1 bg-amber-600 text-white text-sm font-semibold px-5 py-3 rounded-full">
              Book a trip
            </button>
          </div>
        </div>
      )}

      {userMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
      )}
    </header>
  );
}