import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import AdminRoute from "./components/AdminRoute";
import PrivateRoute from "./components/PrivateRoute";

// Public pages
import Home         from "./pages/Home";
import Destinations from "./pages/Destinations";
import Tours        from "./pages/Tours";
import TourDetail   from "./pages/TourDetail";
import Booking      from "./pages/Booking";
import About        from "./pages/About";
import Blog         from "./pages/Blog";
import Contact      from "./pages/Contact";
import Login        from "./pages/Login";
import Register     from "./pages/Register";
import Reviews      from "./pages/Reviews";
import NotFound     from "./pages/NotFound";

// Account pages
import MyBookings from "./pages/MyBookings";
import Wishlist   from "./pages/Wishlist";
import Messages   from "./pages/Messages";

// Legal pages
import PrivacyPolicy  from "./pages/legal/PrivacyPolicy";
import TermsOfService from "./pages/legal/TermsOfService";
import RefundPolicy   from "./pages/legal/RefundPolicy";

// Admin pages
import AdminLayout       from "./pages/admin/AdminLayout";
import AdminOverview     from "./pages/admin/AdminOverview";
import AdminBookings     from "./pages/admin/AdminBookings";
import AdminTours        from "./pages/admin/AdminTours";
import AdminDestinations from "./pages/admin/AdminDestinations";
import AdminReviews      from "./pages/admin/AdminReviews";
import AdminBlog         from "./pages/admin/AdminBlog";
import AdminContacts     from "./pages/admin/AdminContacts";
import AdminUsers        from "./pages/admin/AdminUsers";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* ── Admin (no Navbar/Footer) ─────────────── */}
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index               element={<AdminOverview />} />
          <Route path="bookings"     element={<AdminBookings />} />
          <Route path="tours"        element={<AdminTours />} />
          <Route path="destinations" element={<AdminDestinations />} />
          <Route path="reviews"      element={<AdminReviews />} />
          <Route path="blog"         element={<AdminBlog />} />
          <Route path="contacts"     element={<AdminContacts />} />
          <Route path="users"        element={<AdminUsers />} />
        </Route>

        {/* ── Public (with Navbar/Footer) ──────────── */}
        <Route path="/*" element={
          <div className="flex flex-col min-h-screen font-sans text-slate-800">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/"                element={<Home />} />
                <Route path="/destinations"    element={<Destinations />} />
                <Route path="/tours"           element={<Tours />} />
                <Route path="/tours/:tourId"   element={<TourDetail />} />
                <Route path="/booking/:tourId" element={<Booking />} />
                <Route path="/about"           element={<About />} />
                <Route path="/blog"            element={<Blog />} />
                <Route path="/reviews"         element={<Reviews />} />
                <Route path="/contact"         element={<Contact />} />
                <Route path="/login"           element={<Login />} />
                <Route path="/register"        element={<Register />} />

                {/* Account — requires login */}
                <Route path="/bookings" element={<PrivateRoute><MyBookings /></PrivateRoute>} />
                <Route path="/wishlist" element={<PrivateRoute><Wishlist /></PrivateRoute>} />
                <Route path="/messages" element={<PrivateRoute><Messages /></PrivateRoute>} />

                {/* Legal */}
                <Route path="/privacy"        element={<PrivacyPolicy />} />
                <Route path="/terms"          element={<TermsOfService />} />
                <Route path="/refund-policy"  element={<RefundPolicy />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}