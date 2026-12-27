import { useRef } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Wraps routes that only an admin may open.
 * - Visiting while signed out  → login page (and back here afterwards).
 * - Session ends while you're inside the admin area (log out / expiry) → home page.
 */
export default function RequireAdmin({ children }) {
  const { isAdmin } = useAuth();
  const location = useLocation();
  const wasAdmin = useRef(false);
  if (isAdmin) wasAdmin.current = true;

  if (!isAdmin) {
    return wasAdmin.current ? (
      <Navigate to="/" replace />
    ) : (
      <Navigate to="/login" replace state={{ from: location.pathname }} />
    );
  }
  return children;
}
