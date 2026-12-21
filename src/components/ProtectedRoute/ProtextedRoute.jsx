import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function ProtectRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Wait until Firebase checks authentication
  if (loading) {
    return <p>Loading...</p>;
  }

  // Redirect guests and unauthenticated users
  if (!user || user.isAnonymous) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Redirect users whose email is not verified
  if (!user.emailVerified) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Allow verified users
  return children;
}

export default ProtectRoute;
