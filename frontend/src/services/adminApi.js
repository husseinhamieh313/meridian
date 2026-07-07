import api from "./api";

export const adminApi = {
  // Dashboard stats
  getStats: () => api.get("/admin/stats"),

  // Bookings
  getBookings: (params) => api.get("/admin/bookings", { params }),
  updateBooking: (id, data) => api.put(`/admin/bookings/${id}`, data),

  // Reviews
  getReviews: (params) => api.get("/admin/reviews", { params }),
  updateReview: (id, data) => api.put(`/admin/reviews/${id}`, data),
  deleteReview: (id) => api.delete(`/admin/reviews/${id}`),

  // Blog
  createPost: (data) => api.post("/admin/blog", data),
  updatePost: (id, data) => api.put(`/admin/blog/${id}`, data),
  deletePost: (id) => api.delete(`/admin/blog/${id}`),

  // Contacts
  getContacts: (params) => api.get("/admin/contacts", { params }),
  updateContact: (id, data) => api.put(`/admin/contacts/${id}`, data),

  // Destinations (reuse main API with admin token)
  createDestination: (data) => api.post("/destinations", data),
  updateDestination: (id, data) => api.put(`/destinations/${id}`, data),
  deleteDestination: (id) => api.delete(`/destinations/${id}`),

  // Tours (reuse main API with admin token)
  createTour: (data) => api.post("/tours", data),
  updateTour: (id, data) => api.put(`/tours/${id}`, data),
  deleteTour: (id) => api.delete(`/tours/${id}`),

  // Users (query users table via bookings aggregation)
  getUsers: () => api.get("/admin/bookings", { params: { limit: 200 } }),
};