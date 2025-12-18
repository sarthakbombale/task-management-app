import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const location = useLocation();

  // Agar token nahi hai → login page par bhejo
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Token hai → page render hone do
  return children;
};

export default ProtectedRoute;
