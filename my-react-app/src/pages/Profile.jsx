import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState({ name: "Loading...", email: "Loading..." });

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) return;

    fetch("http://localhost:8000/api/me/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setUser({
          name: data.full_name || data.username || "HerPath User",
          email: data.email,
          userId: data.id,
        });
      })
      .catch(() => {
        setUser({ name: "HerPath User", email: "Could not load profile" });
      });
  }, []);

  return (
    <section className="profile-page">
      <header className="profile-header">
        <p className="eyebrow">Your account</p>
        <h1>My profile</h1>
        <p>View and manage your HerPath account details.</p>
      </header>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar" aria-hidden="true">
            {user.name ? user.name.substring(0, 2).toUpperCase() : "HP"}
          </div>
          <h2>{user.name}</h2>
          <p className="profile-email">{user.email}</p>
          <p className="profile-status">Logged in as User ID: {user.userId}</p>
          <Link to="/settings" className="profile-link">
            Account settings
          </Link>
        </div>

        <div className="profile-details">
          <h2>Profile information</h2>
          <div className="profile-detail">
            <span>Full name</span>
            <p>{user.name}</p>
          </div>
          <div className="profile-detail">
            <span>Email address</span>
            <p>{user.email}</p>
          </div>
          <div className="profile-detail">
            <span>Career interests</span>
            <p>Add your interests when profile editing is available.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;