import { Link, useNavigate } from "react-router-dom";
import NotificationBell from "./NotificationBell";

import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const isLoggedIn = !!localStorage.getItem("access");
  const accountType = localStorage.getItem("account_type");

  const dashboardLink =
    accountType === "mentor"
      ? "/mentor-dashboard"
      : "/dashboard";

  function handleLogout() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("account_type");

    navigate("/login");
    window.location.reload();
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <img src="/assets/herpath.png" alt="" className="navbar-logo-img" />
        HerPath
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/opportunities">Opportunities</Link>
        <Link to="/mentorship">Mentorship</Link>
        <Link to="/career-guidance">Career Guidance</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/about">About Us</Link>
        <Link to="/help">Help & FAQ</Link>
      </div>

      <div className="navbar-actions">
        {isLoggedIn && <NotificationBell />}

        {isLoggedIn ? (
          <>
            <Link to={dashboardLink} className="login-btn">
              Dashboard
            </Link>

            {accountType !== "mentor" && (
              <Link to="/profile" className="login-btn">
                Profile
              </Link>
            )}

            <button onClick={handleLogout} className="signup-btn">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/signup" className="signup-btn">
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;