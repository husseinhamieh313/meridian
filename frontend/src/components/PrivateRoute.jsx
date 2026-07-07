import { Navigate, useLocation } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const location = useLocation();
  try {
    const token = localStorage.getItem("meridian_token");
    const user  = JSON.parse(localStorage.getItem("meridian_user") || "null");
    if (!token || !user) {
      return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }
  } catch {
    return <Navigate to="/login" replace />;
  }
  return children;
}