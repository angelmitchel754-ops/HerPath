import { Navigate, Outlet, useLocation } from "react-router-dom";

function ProtectedRoute({ allowedRole }) {
  const accessToken = localStorage.getItem("access");
  const accountType = localStorage.getItem("account_type");
  const location = useLocation();

  // Check whether the user is logged in
  if (!accessToken) {
    return (
      <Navigate to="/login" state={{ from: location }} replace />
    );
  }

  // Check account permissions when a role is required
  if (allowedRole && accountType !== allowedRole) {
    const destination = accountType === "mentor" ? "/mentor-dashboard" : "/dashboard";

    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;