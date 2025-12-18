// ProtectedRoute.jsx
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ isAuthenticated, children }) => {
  if (!isAuthenticated) {
    // not logged in → redirect to login
    return <Navigate to="/login" replace />;
  }
  // logged in → render the protected component
  return children;
};

export default ProtectedRoute;
