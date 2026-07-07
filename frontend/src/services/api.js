import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const api = axios.create({ baseURL: BASE, timeout: 10000 });

// Attach JWT on every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("meridian_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Auth ────────────────────────────────────────────────────
export const authApi = {
  register : (data)       => api.post("/auth/register", data),
  login    : (data)       => api.post("/auth/login",    data),
  me       : ()           => api.get ("/auth/me"),
  updateMe : (data)       => api.put ("/auth/me",       data),
};

// ─── Destinations ────────────────────────────────────────────
export const destinationsApi = {
  getAll : (params) => api.get("/destinations", { params }),
  getOne : (id)     => api.get(`/destinations/${id}`),
};

// ─── Tours ───────────────────────────────────────────────────
export const toursApi = {
  getAll      : (params) => api.get("/tours",                    { params }),
  getOne      : (id)     => api.get(`/tours/${id}`),
  getSchedules: (id)     => api.get(`/tours/${id}/schedules`),
  getReviews  : (id, p)  => api.get(`/tours/${id}/reviews`,     { params: p }),
  postReview  : (id, d)  => api.post(`/tours/${id}/reviews`,    d),
};

// ─── Bookings ────────────────────────────────────────────────
export const bookingsApi = {
  create : (data) => api.post("/bookings",            data),
  getMine : ()    => api.get ("/bookings"),
  getOne : (id)   => api.get (`/bookings/${id}`),
  cancel : (id)   => api.post(`/bookings/${id}/cancel`),
};

// ─── Blog ────────────────────────────────────────────────────
export const blogApi = {
  getAll : (params) => api.get("/blog",        { params }),
  getOne : (slug)   => api.get(`/blog/${slug}`),
};

// ─── Misc ────────────────────────────────────────────────────
export const miscApi = {
  contact     : (data)    => api.post("/contact",    data),
  subscribe   : (email)   => api.post("/newsletter", { email }),
  unsubscribe : (email)   => api.delete("/newsletter", { data: { email } }),
  getWishlist : ()        => api.get ("/wishlist"),
  addWish     : (tourId)  => api.post(`/wishlist/${tourId}`),
  removeWish  : (tourId)  => api.delete(`/wishlist/${tourId}`),
};

export default api;

// ─── Admin ───────────────────────────────────────────────────
export const adminApi = {
  // Stats
  getStats       : ()           => api.get("/admin/stats"),

  // Bookings
  getBookings    : (params)     => api.get("/admin/bookings",      { params }),
  updateBooking  : (id, data)   => api.put(`/admin/bookings/${id}`, data),

  // Reviews
  getReviews     : (params)     => api.get("/admin/reviews",       { params }),
  updateReview   : (id, data)   => api.put(`/admin/reviews/${id}`,  data),
  deleteReview   : (id)         => api.delete(`/admin/reviews/${id}`),

  // Blog
  createPost     : (data)       => api.post("/admin/blog",          data),
  updatePost     : (id, data)   => api.put(`/admin/blog/${id}`,     data),
  deletePost     : (id)         => api.delete(`/admin/blog/${id}`),

  // Tours (uses main tours endpoints with admin JWT)
  createTour     : (data)       => api.post("/tours",               data),
  updateTour     : (id, data)   => api.put(`/tours/${id}`,          data),
  deleteTour     : (id)         => api.delete(`/tours/${id}`),
  addSchedule    : (id, data)   => api.post(`/tours/${id}/schedules`, data),

  // Destinations
  createDest     : (data)       => api.post("/destinations",        data),
  updateDest     : (id, data)   => api.put(`/destinations/${id}`,   data),
  deleteDest     : (id)         => api.delete(`/destinations/${id}`),

  // Contacts
  getContacts    : (params)     => api.get("/admin/contacts",       { params }),
  updateContact  : (id, data)   => api.put(`/admin/contacts/${id}`,  data),

  // Users (query existing users endpoint)
  getUsers       : ()           => api.get("/auth/users"),
};
