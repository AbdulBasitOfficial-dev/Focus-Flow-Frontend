import { Navigate } from "react-router-dom";
import { useAuth } from "../store";

/**
 * Public Route wrapper - redirects to dashboard if already authenticated
 * Use for login/register pages
 */
export function PublicRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="public-route-loading">
        <div className="loading-spinner" />
        <p>Loading...</p>
      </div>
    );
  }

  // Redirect to dashboard if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default PublicRoute;
