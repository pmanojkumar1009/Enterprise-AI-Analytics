import { Navigate } from "react-router-dom";
import AccessRestricted from "../../pages/AccessRestricted/AccessRestricted";

export default function RoleProtectedRoute({ children, allowedRoles }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <AccessRestricted />;
  }

  return children;
}
