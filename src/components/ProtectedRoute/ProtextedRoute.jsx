import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function ProtectRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // firebase authentication check hone tak wait
  if (loading) {
    return <p>Loading...</p>;
  }

  // agar user login nahi hai to Login page par bhej dein
  if (!user || user.isAnonymous) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Logged-in user ko requested page dikha dein
  return children;
}
export default ProtectRoute;
