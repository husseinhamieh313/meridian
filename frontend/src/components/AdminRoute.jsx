import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  try {
    const token = localStorage.getItem("meridian_token");
    const user  = JSON.parse(localStorage.getItem("meridian_user") || "null");
    if (!token || !user || user.role !== "admin") {
      return <Navigate to="/login" replace />;
    }
  } catch {
    return <Navigate to="/login" replace />;
  }
  return children;
}